import type { FC } from "react"
import type { Song } from "../../../../models/song";

type Props = {
    song: Song
}

const ListenSongPopup: FC<Props> = ({ song }) => {
    return (
        <ul>
            <li><a href={song.refs.youtube}>Слушать на YouTube</a></li>
            <li><a href={song.refs.spotify}>Слушать на Spotify</a></li>
        </ul>
    )
}

export default ListenSongPopup