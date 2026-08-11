import type { FC } from "react";
import { useAppSelector } from "../../../../app/";
import { playlistsSelector } from "../../playlistsSlice";
import PlaylistItem from "../PlaylistItem/PlaylistItem";
import { motion, AnimatePresence, type MotionProps } from "framer-motion";

type Props = {};

// Явно типизируем как MotionProps
const itemAnimation: MotionProps = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
  transition: { duration: 0.25, ease: "easeOut" },
};

const PlaylistsList: FC<Props> = () => {
  const playlists = useAppSelector(playlistsSelector);

  return (
    <motion.div layout>
      <AnimatePresence mode="popLayout">
        {playlists.map((item) => (
          <motion.div
            key={item.id}
            layout
            {...itemAnimation} // теперь TypeScript не ругается
          >
            <PlaylistItem element={item} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default PlaylistsList;