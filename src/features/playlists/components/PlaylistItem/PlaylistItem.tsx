import type { FC } from "react"
import type { Playlist } from "../../../../models/playlist"
import SongItem from "../../../songs/components/SongItem/SongItem"
import style from './PlaylistItem.module.css'
type Props = {
    element: Playlist
}

const PlaylistItem: FC<Props> = ({element}) => {
   
    return (
        <div className={style.playlists_container} style={{ backgroundColor: `rgba(${element.color},0.1)` }}>
            <p>{element.name}</p>
            {element.songs.length===0 && <p>There are no songs in this playlist yet</p>}
            {element.songs.map((item)=><SongItem key={item.id} fromPlaylistsPage={true} playlistId={element.id} element={item} ></SongItem>)}
        </div>
    )
}

export default PlaylistItem