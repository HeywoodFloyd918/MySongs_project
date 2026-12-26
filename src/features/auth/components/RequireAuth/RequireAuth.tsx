import type { FC, ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { useAppSelector } from "../../../../app/"
import { authStatusSelector } from "../../authSlice"
import Loader from "../../../ui/components/Loader/Loader"

type Props = {
    children: ReactNode
}

// Пускает на страницу только авторизованного пользователя,
// гостя отправляет на /login и запоминает, куда он хотел попасть
const RequireAuth: FC<Props> = ({ children }) => {
    const status = useAppSelector(authStatusSelector)
    const location = useLocation()

    if (status === "checking") {
        return <Loader text="Checking your session..." />
    }

    if (status === "guest") {
        return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
    }

    return <>{children}</>
}

export default RequireAuth
