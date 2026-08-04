import type { FC } from "react"
import type { Song } from "../../../../models/song"

type Props = {
    element: Song
}

const SongItem: FC<Props> = ({element}) => {
   
    return (
        <div>
            <p>Название : {element.name}</p>
            <p>Исполнитель: {element.artist}</p>
        </div>
    )
}

export default SongItem