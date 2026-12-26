import { useState, type FC } from "react"
import type { Playlist } from "../../../../models/playlist"
import SongItem from "../../../songs/components/SongItem/SongItem"
import style from './PlaylistItem.module.css'
import { BsThreeDots, BsChevronUp } from "react-icons/bs"
import { MdEdit, MdDelete } from "react-icons/md"
import { useAppDispatch, useAppSelector } from "../../../../app/"
import { deletePlaylist, updatePlaylist } from "../../playlistsSlice"
import { userSelector } from "../../../auth/authSlice"
import { hexToRgbString, rgbStringToHex } from "../../../../utils/color"

type Props = {
    element: Playlist
}

const PlaylistItem: FC<Props> = ({ element }) => {
    const dispatch = useAppDispatch()
    const user = useAppSelector(userSelector)
    const [isOpenPlaylist, setIsOpenPlaylist] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [editState, setEditState] = useState({ name: element.name, color: rgbStringToHex(element.color) })
    const [editError, setEditError] = useState<string | null>(null)

    // Цвет плейлиста: полоса слева и лёгкая подложка
    const playlistColorStyle = {
        borderLeftColor: `rgb(${element.color})`,
        backgroundColor: `rgba(${element.color}, 0.06)`
    }

    // Админ видит плейлисты всех пользователей — подписываем чужие
    const isForeign = user !== null && element.ownerId !== user.id

    const dotsClickHandler = () => {
        setIsOpenPlaylist(true)
    }

    const collapseClickHandler = () => {
        setIsOpenPlaylist(false)
    }

    const startEditHandler = () => {
        setEditState({ name: element.name, color: rgbStringToHex(element.color) })
        setEditError(null)
        setIsEditing(true)
    }

    const deleteHandler = () => {
        if (window.confirm(`Delete playlist "${element.name}"?`)) {
            dispatch(deletePlaylist(element.id))
        }
    }

    const saveEditHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const name = editState.name.trim()
        const color = hexToRgbString(editState.color)
        if (!name) {
            setEditError("Name can't be empty")
            return
        }

        // Отправляем только изменившиеся поля
        const changes: { name?: string, color?: string } = {}
        if (name !== element.name) changes.name = name
        if (color !== element.color) changes.color = color
        if (Object.keys(changes).length === 0) {
            setIsEditing(false)
            return
        }

        try {
            await dispatch(updatePlaylist({ playlistId: element.id, ...changes })).unwrap()
            setIsEditing(false)
        } catch (message) {
            setEditError(message as string)
        }
    }

    const header = isEditing
        ? (
            <form className={style.edit_form} onSubmit={saveEditHandler}>
                <input
                    value={editState.name}
                    maxLength={100}
                    autoFocus
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditState({ ...editState, name: e.currentTarget.value })}
                />
                <input
                    type="color"
                    value={editState.color}
                    title="Playlist color"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditState({ ...editState, color: e.currentTarget.value })}
                />
                <button>Save</button>
                <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
                {editError && <p className={style.error}>{editError}</p>}
            </form>
        )
        : (
            <div className={style.playlist_header}>
                <div className={style.playlist_title}>
                    <p className={style.playlist_name}>{element.name}</p>
                    <span className={style.songs_count}>
                        {element.songs.length} {element.songs.length === 1 ? "song" : "songs"}
                    </span>
                    {isForeign && <span className={style.owner}>owner #{element.ownerId}</span>}
                </div>
                <div className={style.playlist_actions}>
                    <MdEdit className={style.actionSvg} onClick={startEditHandler} title="Edit playlist" />
                    <MdDelete className={`${style.actionSvg} ${style.delete}`} onClick={deleteHandler} title="Delete playlist" />
                </div>
            </div>
        )

    if (element.songs.length === 0) {
        return (
            <div
                className={style.playlists_container}
                style={playlistColorStyle}
            >
                {header}
                <p className={style.empty}>There are no songs in this playlist yet</p>
            </div>
        )
    }

    return (
        <div
            className={style.playlists_container}
            style={playlistColorStyle}
        >
            {header}

            <div className={style.songs_container}>
                {isOpenPlaylist
                    ? element.songs.map((item) => (
                        <SongItem
                            key={item.id}
                            fromPlaylistsPage={true}
                            playlistId={element.id}
                            element={item}
                        />
                    ))
                    : (
                        <SongItem
                            key={element.songs[0].id}
                            fromPlaylistsPage={true}
                            playlistId={element.id}
                            element={element.songs[0]}
                        />
                    )
                }
            </div>

            {element.songs.length > 1 && !isOpenPlaylist && (
                <BsThreeDots
                    className={style.threeDotsSvg}
                    onClick={dotsClickHandler}
                    title={`Show all ${element.songs.length} songs`}
                />
            )}
            {isOpenPlaylist && (
                <BsChevronUp
                    className={style.threeDotsSvg}
                    onClick={collapseClickHandler}
                    title="Collapse"
                />
            )}
        </div>
    )
}

export default PlaylistItem
