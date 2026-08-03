import type { FC } from "react"
import type { Playlist } from "../../../../models/playlist"

type Props = {
    element: Playlist
}

const PlaylistItem: FC<Props> = ({element}) => {
   
    return (
        <div style={{backgroundColor: `rgb(${element.color})`}}>
            <p>{element.name}</p>
            {element.songs.map((item)=><p>{item.name}</p>)}
        </div>
    )
}

export default PlaylistItem