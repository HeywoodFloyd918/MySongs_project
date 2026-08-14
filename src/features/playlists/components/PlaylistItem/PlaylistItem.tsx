import { useState, type FC } from "react"
import type { Playlist } from "../../../../models/playlist"
import SongItem from "../../../songs/components/SongItem/SongItem"
import style from './PlaylistItem.module.css'
import { BsThreeDots } from "react-icons/bs"

type Props = {
    element: Playlist
}

const PlaylistItem: FC<Props> = ({ element }) => {
    const [isOpenPlaylist, setIsOpenPlaylist] = useState(false)

    const dotsClickHandler = () => {
        setIsOpenPlaylist(true)
    }

    if (element.songs.length === 0) {
        return (
            <div
                className={style.playlists_container}
                style={{ backgroundColor: `rgba(${element.color},0.1)` }}
            >
                <p>{element.name}</p>
                <p>There are no songs in this playlist yet</p>
            </div>
        )
    }

    return (
        <div
            className={`${style.playlists_container} ${
                isOpenPlaylist ? style.open : ''
            }`}
            style={{ backgroundColor: `rgba(${element.color},0.1)` }}
        >
            <p>{element.name}</p>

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
                />
            )}
        </div>
    )
}

export default PlaylistItem