import type { FC } from "react"
import type { Song } from "../../../../models/song"
import { useAppDispatch, useAppSelector } from "../../../../app/"
import { choosePlaylistPopupSelector, openChoosePlaylistPopup } from "../../../ui/uiSlice"
import ChoosePlaylistPopup from "../../../ui/components/ChoosePlaylistPopup/ChoosePlaylistPopup"
import styles from "./SongItem.module.css"
import { removeSongFromPlaylist } from "../../../playlists/playlistsSlice"

type Props = {
    element: Song,
    playlistId: number;
    fromPlaylistsPage: boolean
}

const SongItem: FC<Props> = ({ element, playlistId, fromPlaylistsPage }) => {
    const dispatch = useAppDispatch()
    const choosePlaylistPopup = useAppSelector(choosePlaylistPopupSelector);
    return (
        <div className={styles.song_container}>
            <p>Название : {element.name}</p>
            <p>Исполнитель: {element.artist}</p>
            <button>Слушать</button>
            <button onClick={() => { dispatch(openChoosePlaylistPopup(element.id,)) }}>Добавить в плейлист</button>
            {(choosePlaylistPopup.isOpen && choosePlaylistPopup.songId === element.id) && <ChoosePlaylistPopup songId={element.id}></ChoosePlaylistPopup>}
            {fromPlaylistsPage &&
                <button onClick={() => dispatch(removeSongFromPlaylist({ songId: element.id, playlistId: playlistId }))}>Удалить из плейлиста</button>
            }
        </div>
    )
}

export default SongItem