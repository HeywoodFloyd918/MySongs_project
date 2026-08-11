import type { FC } from "react";
import { motion } from "framer-motion";
import SongsList from "../../features/songs/components/SongsList/SongsList";
import FilterSongsForm from "../../features/songs/components/FilterSongsForm/FilterSongsForm";
import style from "../UniversalPagesStyle.module.css";

type Props = {};

const SongsPage: FC<Props> = () => {
  return (
    <motion.div
      className={style.page_universal}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", staggerChildren: 0.15 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <FilterSongsForm />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <SongsList />
      </motion.div>
    </motion.div>
  );
};

export default SongsPage;