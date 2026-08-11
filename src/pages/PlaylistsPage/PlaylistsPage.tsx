import type { FC } from "react";
import { motion } from "framer-motion";
import PlaylistsList from "../../features/playlists/components/PlaylistsList/PlaylistsList";
import CreatePlaylistForm from "../../features/playlists/components/CreatePlaylistForm/CreatePlaylistForm";
import style from "../UniversalPagesStyle.module.css";

type Props = {};

const PlaylistsPage: FC<Props> = () => {
  return (
    <motion.div
      className={style.page_playlists}
      initial={{ opacity: 0, y: 20 }}   // начальное состояние (чуть ниже и прозрачно)
      animate={{ opacity: 1, y: 0 }}    // конечное – нормальное положение
      exit={{ opacity: 0, y: -20 }}    // если страница удаляется (при роутинге)
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <CreatePlaylistForm />
      <PlaylistsList />
    </motion.div>
  );
};

export default PlaylistsPage;