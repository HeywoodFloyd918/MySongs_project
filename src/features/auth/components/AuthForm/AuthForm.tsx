import { useState, type FC } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import { useAppDispatch } from "../../../../app/"
import { login, register } from "../../authSlice"
import style from "./AuthForm.module.css"

type Props = {
    mode: "login" | "register"
}

// Те же ограничения, что и в zod-схемах бэкенда (auth.schemas.ts)
const PASSWORD_MIN_LENGTH = 8
const PASSWORD_MAX_LENGTH = 72

const AuthForm: FC<Props> = ({ mode }) => {
    const dispatch = useAppDispatch()
    const location = useLocation()
    const [state, setState] = useState({ email: "", password: "", confirmPassword: "" })
    const [error, setError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const isRegister = mode === "register"

    const validate = (): string | null => {
        if (!isRegister) return null
        if (state.password.length < PASSWORD_MIN_LENGTH)
            return `Password must be at least ${PASSWORD_MIN_LENGTH} characters`
        if (state.password.length > PASSWORD_MAX_LENGTH)
            return `Password must be at most ${PASSWORD_MAX_LENGTH} characters`
        if (state.password !== state.confirmPassword)
            return "Passwords do not match"
        return null
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const validationError = validate()
        if (validationError) {
            setError(validationError)
            return
        }

        setError(null)
        setIsSubmitting(true)
        const credentials = { email: state.email.trim(), password: state.password }
        try {
            // После успеха GuestOnly сам перенаправит пользователя туда, откуда он пришёл
            await dispatch(isRegister ? register(credentials) : login(credentials)).unwrap()
        } catch (message) {
            setError(message as string)
            setIsSubmitting(false)
        }
    }

    const inputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setState({ ...state, [e.currentTarget.name]: e.currentTarget.value })
    }

    return (
        <div className={style.auth}>
            <form onSubmit={handleSubmit} className={style.auth_form} noValidate={isRegister}>
                <h2>{isRegister ? "Create account" : "Welcome back"}</h2>

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                    required
                    value={state.email}
                    onChange={inputHandler}
                />
                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    required
                    value={state.password}
                    onChange={inputHandler}
                />
                {isRegister &&
                    <input
                        name="confirmPassword"
                        type="password"
                        placeholder="Repeat password"
                        autoComplete="new-password"
                        required
                        value={state.confirmPassword}
                        onChange={inputHandler}
                    />
                }

                <AnimatePresence>
                    {error &&
                        <motion.p
                            className={style.error}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                        >
                            {error}
                        </motion.p>
                    }
                </AnimatePresence>

                <button disabled={isSubmitting}>
                    {isSubmitting ? "Please wait..." : isRegister ? "Sign up" : "Log in"}
                </button>

                <p className={style.switch_mode}>
                    {isRegister ? "Already have an account? " : "Don't have an account? "}
                    {/* state пробрасываем дальше, чтобы не потерять страницу, куда хотел попасть пользователь */}
                    <Link to={isRegister ? "/login" : "/register"} state={location.state}>
                        {isRegister ? "Log in" : "Sign up"}
                    </Link>
                </p>

                {!isRegister &&
                    <p className={style.demo}>
                        Demo account: <b>user@example.com</b> / <b>user12345</b>
                    </p>
                }
            </form>
        </div>
    )
}

export default AuthForm
