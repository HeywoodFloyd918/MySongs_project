import type { FC } from "react"
import type { Song } from "../../../../models/song"
import { useAppDispatch, useAppSelector } from "../../../../app/"
import { choosePlaylistPopupSelector, listenSongPopupSelector, openChoosePlaylistPopup, openListenSongPopupPopup } from "../../../ui/uiSlice"
import ChoosePlaylistPopup from "../../../ui/components/ChoosePlaylistPopup/ChoosePlaylistPopup"
import style from "./SongItem.module.css"
import { removeSongFromPlaylist } from "../../../playlists/playlistsSlice"
import ListenSongPopup from "../../../ui/components/ListenSongPopup/ListenSongPopup"
import { motion, AnimatePresence } from 'framer-motion';
import { RiGroupFill } from "react-icons/ri";
import { FaItunesNote, FaSave, FaPlay } from "react-icons/fa";
type Props = {
    element: Song,
    playlistId: number;
    fromPlaylistsPage: boolean
}

const SongItem: FC<Props> = ({ element, playlistId, fromPlaylistsPage }) => {
    const dispatch = useAppDispatch()
    const choosePlaylistPopup = useAppSelector(choosePlaylistPopupSelector);
    const listenSongPopup = useAppSelector(listenSongPopupSelector)
    console.log(element);

    return (
        <div className={style.song_container}>

            <div className={style.col1}>
                <div>
                    <RiGroupFill />
                    <span>{element.artist}</span>
                </div>
                {fromPlaylistsPage &&
                    <button onClick={() => dispatch(removeSongFromPlaylist({ songId: element.id, playlistId: playlistId }))}>Удалить из плейлиста</button>
                }
                {!fromPlaylistsPage && <button onClick={() => { dispatch(openChoosePlaylistPopup(element.id,)) }}><FaSave />Добавить в плейлист</button>}
            </div>
            <div className={"verticalLine"}> </div>
            <div className={style.col2}>
                <div>
                    <FaItunesNote />
                    <span>{element.name}</span>
                </div>

                <button onClick={() => { dispatch(openListenSongPopupPopup(element.id)) }}><FaPlay />Слушать</button>
            </div>


            <AnimatePresence>
                {(choosePlaylistPopup.isOpen && choosePlaylistPopup.songId === element.id) &&
                    <motion.div
                        className={style.motionDivPlaylists}
                        initial={{ opacity: 0 }}   // начальное состояние
                        animate={{ opacity: 1 }}    // конечное
                        exit={{ opacity: 0 }}      // при удалении
                        transition={{ duration: 0.9 }}
                    >
                        <ChoosePlaylistPopup songId={element.id}></ChoosePlaylistPopup>
                    </motion.div>
                }
            </AnimatePresence>
            <AnimatePresence>
                {(listenSongPopup.isOpen && listenSongPopup.songId === element.id) &&
                    <motion.div
                        className={style.motionDivListen}
                        initial={{ opacity: 0 }}   // начальное состояние
                        animate={{ opacity: 1 }}    // конечное
                        exit={{ opacity: 0 }}      // при удалении
                        transition={{ duration: 0.9 }}
                    >
                        <ListenSongPopup song={element}></ListenSongPopup>
                    </motion.div>
                }
            </AnimatePresence>
        </div>
    )
}

export default SongItem