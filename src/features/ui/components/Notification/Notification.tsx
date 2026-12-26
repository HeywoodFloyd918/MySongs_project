import { useEffect, type FC } from "react"
import { motion, AnimatePresence } from "motion/react"
import { useAppDispatch, useAppSelector } from "../../../../app/"
import { hideNotification, notificationSelector } from "../../uiSlice"
import style from "./Notification.module.css"

const HIDE_AFTER_MS = 3500

const Notification: FC = () => {
    const dispatch = useAppDispatch()
    const notification = useAppSelector(notificationSelector)

    useEffect(() => {
        if (!notification) return
        const timer = setTimeout(() => dispatch(hideNotification()), HIDE_AFTER_MS)
        return () => clearTimeout(timer)
    }, [notification, dispatch])

    return (
        <AnimatePresence>
            {notification &&
                <motion.div
                    key={notification.id}
                    role="status"
                    className={`${style.notification} ${style[notification.type]}`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => dispatch(hideNotification())}
                >
                    {notification.message}
                </motion.div>
            }
        </AnimatePresence>
    )
}

export default Notification
