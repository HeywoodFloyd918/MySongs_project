import type { FC } from "react";
import { useAppSelector } from "../../../../app/";
import { playlistsLoadingSelector, playlistsSelector } from "../../playlistsSlice";
import PlaylistItem from "../PlaylistItem/PlaylistItem";
import Loader from "../../../ui/components/Loader/Loader";
import { motion, AnimatePresence, type MotionProps } from "motion/react";

// Явно типизируем как MotionProps
const itemAnimation: MotionProps = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
  transition: { duration: 0.25, ease: "easeOut" },
};

const PlaylistsList: FC = () => {
  const playlists = useAppSelector(playlistsSelector);
  const isLoading = useAppSelector(playlistsLoadingSelector);

  if (isLoading && playlists.length === 0) {
    return <Loader />;
  }

  if (playlists.length === 0) {
    return <p>You have no playlists yet. Create the first one above!</p>;
  }

  return (
    <motion.div layout>
      <AnimatePresence mode="popLayout">
        {playlists.map((item) => (
          <motion.div
            key={item.id}
            layout
            {...itemAnimation}
          >
            <PlaylistItem element={item} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default PlaylistsList;
