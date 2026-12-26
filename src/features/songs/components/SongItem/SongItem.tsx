import { useEffect, useRef, type FC } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import type { Song } from "../../../../models/song"
import { useAppDispatch, useAppSelector } from "../../../../app/"
import { choosePlaylistPopupSelector, closeSongPopups, listenSongPopupSelector, openChoosePlaylistPopup, openListenSongPopupPopup } from "../../../ui/uiSlice"
import ChoosePlaylistPopup from "../../../ui/components/ChoosePlaylistPopup/ChoosePlaylistPopup"
import style from "./SongItem.module.css"
import { removeSongFromPlaylist } from "../../../playlists/playlistsSlice"
import { isAuthenticatedSelector } from "../../../auth/authSlice"
import ListenSongPopup from "../../../ui/components/ListenSongPopup/ListenSongPopup"
import { motion, AnimatePresence } from 'motion/react';
import { RiGroupFill } from "react-icons/ri";
import { FaItunesNote, FaSave, FaPlay } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
type Props = {
    element: Song,
    playlistId: number;
    fromPlaylistsPage: boolean
}

const SongItem: FC<Props> = ({ element, playlistId, fromPlaylistsPage }) => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const location = useLocation()
    const containerRef = useRef<HTMLDivElement>(null)
    const choosePlaylistPopup = useAppSelector(choosePlaylistPopupSelector);
    const listenSongPopup = useAppSelector(listenSongPopupSelector)
    const isAuthenticated = useAppSelector(isAuthenticatedSelector)

    const isThisSong = (popup: { songId: number, playlistId: number }) =>
        popup.songId === element.id && popup.playlistId === playlistId
    const isChoosePlaylistOpen = choosePlaylistPopup.isOpen && isThisSong(choosePlaylistPopup)
    const isListenOpen = listenSongPopup.isOpen && isThisSong(listenSongPopup)
    const isAnyPopupOpen = isChoosePlaylistOpen || isListenOpen

    // Закрываем попапы по клику вне карточки и по Escape
    useEffect(() => {
        if (!isAnyPopupOpen) return

        const clickOutsideHandler = (e: MouseEvent) => {
            if (!containerRef.current?.contains(e.target as Node)) dispatch(closeSongPopups())
        }
        const escapeHandler = (e: KeyboardEvent) => {
            if (e.key === "Escape") dispatch(closeSongPopups())
        }

        document.addEventListener("mousedown", clickOutsideHandler)
        document.addEventListener("keydown", escapeHandler)
        return () => {
            document.removeEventListener("mousedown", clickOutsideHandler)
            document.removeEventListener("keydown", escapeHandler)
        }
    }, [isAnyPopupOpen, dispatch])

    const addToPlaylistHandler = () => {
        // Плейлисты есть только у авторизованных пользователей
        if (!isAuthenticated) {
            navigate("/login", { state: { from: location.pathname + location.search } })
            return
        }
        if (isChoosePlaylistOpen) dispatch(closeSongPopups())
        else dispatch(openChoosePlaylistPopup({ songId: element.id, playlistId }))
    }

    const listenHandler = () => {
        if (isListenOpen) dispatch(closeSongPopups())
        else dispatch(openListenSongPopupPopup({ songId: element.id, playlistId }))
    }

    // Клик по исполнителю — показываем все его песни на главной
    const artistClickHandler = () => {
        navigate({ pathname: "/", search: `?${new URLSearchParams({ find_artist: element.artist })}` })
    }

    return (
        <div className={style.song_container} ref={containerRef}>
            <div className={style.song_row}>
                <div className={style.song_info}>
                    <div className={style.song_name}>
                        <FaItunesNote />
                        <span>{element.name}</span>
                    </div>
                    <div className={style.artist} onClick={artistClickHandler} title={`All songs by ${element.artist}`}>
                        <RiGroupFill />
                        <span>{element.artist}</span>
                    </div>
                </div>

                <div className={style.song_actions}>
                    <button className={isListenOpen ? style.active : ""} onClick={listenHandler}><FaPlay />Listen</button>
                    {fromPlaylistsPage &&
                        <button className={style.remove} onClick={() => dispatch(removeSongFromPlaylist({ songId: element.id, playlistId: playlistId }))}>
                            <IoClose />Remove
                        </button>
                    }
                    {!fromPlaylistsPage &&
                        <button className={isChoosePlaylistOpen ? style.active : ""} onClick={addToPlaylistHandler}>
                            <FaSave />Add to playlist
                        </button>
                    }
                </div>
            </div>

            {/* Попапы раскрываются панелью внутри карточки, поэтому не перекрывают соседний контент */}
            <AnimatePresence initial={false}>
                {isChoosePlaylistOpen &&
                    <motion.div
                        key="playlists"
                        className={style.song_panel}
                        initial={{ height: 0, opacity: 0 }}       // начальное состояние (свёрнута)
                        animate={{ height: "auto", opacity: 1 }}  // конечное (по высоте контента)
                        exit={{ height: 0, opacity: 0 }}          // при удалении
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        <ChoosePlaylistPopup songId={element.id}></ChoosePlaylistPopup>
                    </motion.div>
                }
                {isListenOpen &&
                    <motion.div
                        key="listen"
                        className={style.song_panel}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        <ListenSongPopup song={element}></ListenSongPopup>
                    </motion.div>
                }
            </AnimatePresence>
        </div>
    )
}

export default SongItem
