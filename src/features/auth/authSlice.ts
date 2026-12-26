import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { User } from '../../models/user';
import { apiRequest, getErrorMessage, refreshAccessToken, setAccessToken } from '../../api/apiClient';
import { clearPlaylists, fetchPlaylists } from '../playlists/playlistsSlice';
import { closeSongPopups } from '../ui/uiSlice';

// checking — при загрузке приложения ещё не знаем, есть ли живая сессия (refresh-cookie)
export type AuthStatus = "checking" | "authenticated" | "guest";

interface IAuthState {
  user: User | null;
  status: AuthStatus;
}

const authState: IAuthState = {
  user: null,
  status: "checking",
};

type ThunkConfig = { rejectValue: string };

type AuthResponse = {
  accessToken: string;
  user: User;
};

export interface Credentials {
  email: string;
  password: string;
}

// Восстанавливаем сессию после перезагрузки страницы: refresh-cookie -> access-токен -> /auth/me
export const initAuth = createAsyncThunk<User | null, void, ThunkConfig>(
  'auth/initAuth',
  async (_, thunkObject) => {
    const token = await refreshAccessToken();
    if (!token) return null;
    try {
      const response = await apiRequest<{ user: User }>("/auth/me");
      thunkObject.dispatch(fetchPlaylists());
      return response.user;
    } catch (error) {
      setAccessToken(null);
      return thunkObject.rejectWithValue(getErrorMessage(error));
    }
  }
);

export const login = createAsyncThunk<User, Credentials, ThunkConfig>(
  'auth/login',
  async (credentials, thunkObject) => {
    try {
      const response = await apiRequest<AuthResponse>("/auth/login", {
        method: "POST",
        body: credentials,
        auth: false,
      });
      setAccessToken(response.accessToken);
      thunkObject.dispatch(fetchPlaylists());
      return response.user;
    } catch (error) {
      return thunkObject.rejectWithValue(getErrorMessage(error));
    }
  }
);

export const register = createAsyncThunk<User, Credentials, ThunkConfig>(
  'auth/register',
  async (credentials, thunkObject) => {
    try {
      const response = await apiRequest<AuthResponse>("/auth/register", {
        method: "POST",
        body: credentials,
        auth: false,
      });
      setAccessToken(response.accessToken);
      thunkObject.dispatch(fetchPlaylists());
      return response.user;
    } catch (error) {
      return thunkObject.rejectWithValue(getErrorMessage(error));
    }
  }
);

export const logout = createAsyncThunk<void, void>(
  'auth/logout',
  async (_, thunkObject) => {
    try {
      await apiRequest("/auth/logout", { method: "POST", auth: false });
    } catch {
      // Даже если сервер недоступен — локально выходим из аккаунта
    }
    setAccessToken(null);
    thunkObject.dispatch(clearPlaylists());
    thunkObject.dispatch(closeSongPopups());
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: authState,
  reducers: {
    // Вызывается из apiClient, когда refresh-токен протух или был отозван
    sessionExpired: (state) => {
      state.user = null;
      state.status = "guest";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = action.payload ? "authenticated" : "guest";
      })
      .addCase(initAuth.rejected, (state) => {
        state.user = null;
        state.status = "guest";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
      })
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "authenticated";
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.status = "guest";
      });
  },
  selectors: {
    userSelector: (state) => state.user,
    authStatusSelector: (state) => state.status,
    isAuthenticatedSelector: (state) => state.status === "authenticated",
    isAdminSelector: (state) => state.user?.role === "ADMIN",
  }
});

export default authSlice.reducer;
export const { sessionExpired } =
  authSlice.actions;
export const {
  userSelector,
  authStatusSelector,
  isAuthenticatedSelector,
  isAdminSelector
} = authSlice.selectors;
