import type { FC } from "react"
import { useAppSelector } from "../../../../app/";
import { playlistsSelector } from "../../playlistsSlice";
import PlaylistItem from "../PlaylistItem/PlaylistItem";
import { motion, AnimatePresence } from 'framer-motion';
type Props = {}

const PlaylistsList: FC<Props> = () => {
    const playlists = useAppSelector(playlistsSelector);
    return (
        <div>
            {/* {playlists.map((item) => <PlaylistItem key={item.id} element={item}></PlaylistItem>)} */}
            <motion.div layout style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <AnimatePresence mode="popLayout">
                    {playlists.map((item) => (
                        <motion.div
                            key={item.id}
                            layout // плавное смещение при удалении/добавлении соседей
                            initial={{ opacity: 0, scale: 0.95 }} // начальное состояние (при монтировании)
                            animate={{ opacity: 1, scale: 1 }}    // конечное
                            exit={{ opacity: 0, scale: 0.9 }}    // при удалении
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                        >
                            <PlaylistItem element={item}></PlaylistItem>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

        </div>
    )
}

export default PlaylistsList