import type { FC } from "react"
import { motion } from "motion/react"
import style from "./Loader.module.css"

type Props = {
    text?: string
}

const Loader: FC<Props> = ({ text = "Loading..." }) => {
    return (
        <motion.p
            className={style.loader}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
        >
            {text}
        </motion.p>
    )
}

export default Loader
