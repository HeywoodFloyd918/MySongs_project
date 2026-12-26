// Базовый адрес API. В dev-режиме запросы на /api проксирует Vite (см. vite.config.ts),
// поэтому фронт и бэк живут на одном origin и httpOnly refresh-cookie работает без CORS-плясок
const API_URL = import.meta.env.VITE_API_URL ?? "/api";

export class ApiError extends Error {
    status: number;
    code: string;
    details?: unknown;

    constructor(message: string, status: number, code: string, details?: unknown) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.code = code;
        this.details = details;
    }
}

type ApiErrorBody = {
    success: false;
    error: { code: string; message: string; details?: unknown };
};

type RequestOptions = {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    // false — для эндпоинтов, где 401 означает "неверный логин/пароль", а не "протух токен"
    auth?: boolean;
};

// Access-токен храним только в памяти (не в localStorage), чтобы его нельзя было украсть через XSS.
// После перезагрузки страницы новый access-токен выдаётся по httpOnly refresh-cookie
let accessToken: string | null = null;
let refreshPromise: Promise<string | null> | null = null;
let onSessionExpired: (() => void) | null = null;

export const setAccessToken = (token: string | null) => {
    accessToken = token;
};

export const setOnSessionExpired = (callback: () => void) => {
    onSessionExpired = callback;
};

/**
 * Обновляет access-токен по refresh-cookie.
 * Одновременные вызовы получают один и тот же промис: бэкенд ротирует refresh-токен
 * и считает повторное использование старого токена кражей (отзывает все сессии),
 * поэтому параллельных запросов на /auth/refresh быть не должно.
 */
export const refreshAccessToken = (): Promise<string | null> => {
    if (!refreshPromise) {
        refreshPromise = fetch(`${API_URL}/auth/refresh`, {
            method: "POST",
            credentials: "include",
        })
            .then(async (response) => {
                if (!response.ok) return null;
                const data: { accessToken: string } = await response.json();
                return data.accessToken;
            })
            .catch(() => null)
            .then((token) => {
                setAccessToken(token);
                return token;
            })
            .finally(() => {
                refreshPromise = null;
            });
    }
    return refreshPromise;
};

const parseError = async (response: Response): Promise<ApiError> => {
    const data: ApiErrorBody | null = await response.json().catch(() => null);
    if (data?.error) {
        return new ApiError(data.error.message, response.status, data.error.code, data.error.details);
    }
    // Ответ без JSON-ошибки от нашего API — например, прокси Vite не достучался до выключенного бэкенда
    if (response.status >= 500) {
        return new ApiError("Server is unavailable. Please try again later", response.status, "SERVER_ERROR");
    }
    return new ApiError(`Request failed with status ${response.status}`, response.status, "UNKNOWN");
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { method = "GET", body, auth = true } = options;

    const send = () => {
        const headers: Record<string, string> = {};
        if (body !== undefined) headers["Content-Type"] = "application/json";
        if (auth && accessToken) headers["Authorization"] = `Bearer ${accessToken}`;

        return fetch(`${API_URL}${path}`, {
            method,
            headers,
            credentials: "include",
            body: body !== undefined ? JSON.stringify(body) : undefined,
        });
    };

    let response: Response;
    let isSessionExpired = false;
    try {
        response = await send();
        if (response.status === 401 && auth) {
            const newToken = await refreshAccessToken();
            if (newToken) {
                response = await send();
            } else {
                isSessionExpired = true;
            }
        }
    } catch {
        throw new ApiError("Server is unavailable. Please try again later", 0, "NETWORK_ERROR");
    }

    if (isSessionExpired) {
        onSessionExpired?.();
        throw new ApiError("Your session has expired, please log in again", 401, "SESSION_EXPIRED");
    }

    if (!response.ok) throw await parseError(response);
    if (response.status === 204) return undefined as T;
    return response.json() as Promise<T>;
}

// Достаёт человекочитаемое сообщение из ошибки для rejectWithValue
export const getErrorMessage = (error: unknown): string => {
    if (error instanceof ApiError) {
        if (error.code === "VALIDATION_ERROR" && error.details && typeof error.details === "object") {
            const firstFieldErrors = Object.values(error.details as Record<string, string[]>)[0];
            if (firstFieldErrors?.[0]) return firstFieldErrors[0];
        }
        return error.message;
    }
    if (error instanceof Error) return error.message;
    return "Something went wrong";
};
