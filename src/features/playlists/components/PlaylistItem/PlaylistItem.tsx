import type { FC } from "react"
import type { Playlist } from "../../../../models/playlist"
import SongItem from "../../../songs/components/SongItem/SongItem"

type Props = {
    element: Playlist
}

const PlaylistItem: FC<Props> = ({element}) => {
   
    return (
        <div style={{backgroundColor: `rgb(${element.color})`}}>
            <p>{element.name}</p>
            {element.songs.map((item)=><SongItem key={item.id} fromPlaylistsPage={true} playlistId={element.id} element={item} ></SongItem>)}
        </div>
    )
}

export default PlaylistItem