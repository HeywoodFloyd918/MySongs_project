import type { FC, ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { useAppSelector } from "../../../../app/"
import { isAuthenticatedSelector } from "../../authSlice"

type Props = {
    children: ReactNode
}

// Страницы входа / регистрации не нужны уже вошедшему пользователю —
// после логина возвращаем его туда, откуда он пришёл
const GuestOnly: FC<Props> = ({ children }) => {
    const isAuthenticated = useAppSelector(isAuthenticatedSelector)
    const location = useLocation()
    const from = (location.state as { from?: string } | null)?.from ?? "/"

    if (isAuthenticated) {
        return <Navigate to={from} replace />
    }

    return <>{children}</>
}

export default GuestOnly
