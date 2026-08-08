import type { FC } from "react"
import type { Song } from "../../../../models/song"
import { useAppDispatch, useAppSelector } from "../../../../app/"
import { choosePlaylistPopupSelector, listenSongPopupSelector, openChoosePlaylistPopup, openListenSongPopupPopup } from "../../../ui/uiSlice"
import ChoosePlaylistPopup from "../../../ui/components/ChoosePlaylistPopup/ChoosePlaylistPopup"
import styles from "./SongItem.module.css"
import { removeSongFromPlaylist } from "../../../playlists/playlistsSlice"
import ListenSongPopup from "../../../ui/components/ListenSongPopup/ListenSongPopup"
import { motion, AnimatePresence } from 'framer-motion';

type Props = {
    element: Song,
    playlistId: number;
    fromPlaylistsPage: boolean
}

const SongItem: FC<Props> = ({ element, playlistId, fromPlaylistsPage }) => {
    const dispatch = useAppDispatch()
    const choosePlaylistPopup = useAppSelector(choosePlaylistPopupSelector);
    const listenSongPopup = useAppSelector(listenSongPopupSelector)
    return (
        <div className={styles.song_container}>
            <p>Название : {element.name}</p>
            <p>Исполнитель: {element.artist}</p>
            <button onClick={() => { dispatch(openChoosePlaylistPopup(element.id,)) }}>Добавить в плейлист</button>
            <button onClick={() => { dispatch(openListenSongPopupPopup(element.id)) }}>Слушать</button>
            <AnimatePresence>
                {(choosePlaylistPopup.isOpen && choosePlaylistPopup.songId === element.id) &&
                    <motion.div
                        initial={{ opacity: 0}}   // начальное состояние
                        animate={{ opacity: 1 }}    // конечное
                        exit={{ opacity: 0 }}      // при удалении
                        transition={{ duration: 0.9 }}
                    >
                        <ChoosePlaylistPopup songId={element.id}></ChoosePlaylistPopup>
                    </motion.div>
                }
            </AnimatePresence>

            {(listenSongPopup.isOpen && listenSongPopup.songId === element.id) && <ListenSongPopup song={element}></ListenSongPopup>}

            {fromPlaylistsPage &&
                <button onClick={() => dispatch(removeSongFromPlaylist({ songId: element.id, playlistId: playlistId }))}>Удалить из плейлиста</button>
            }

        </div>
    )
}

export default SongItem