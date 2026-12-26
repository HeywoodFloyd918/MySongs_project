import type { FC } from "react";
import { motion } from "motion/react";
import AuthForm from "../../features/auth/components/AuthForm/AuthForm";
import style from "../UniversalPagesStyle.module.css";

const RegisterPage: FC = () => {
  return (
    <motion.div
      className={style.page_universal}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <AuthForm mode="register" />
    </motion.div>
  );
};

export default RegisterPage;
