import type { FC } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import style from "../UniversalPagesStyle.module.css";

const NotFoundPage: FC = () => {
  return (
    <motion.div
      className={style.page_universal}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <h2>Page not found</h2>
      <Link to="/">Back to songs</Link>
    </motion.div>
  );
};

export default NotFoundPage;
