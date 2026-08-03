import type { FC } from "react"
import PlaylistsList from "../../features/playlists/components/PlaylistsList/PlaylistsList"

type Props = {}

const PlaylistsPage: FC<Props> = () => {


    return (
        <div>
            <PlaylistsList></PlaylistsList>
        </div>
    )
}

export default PlaylistsPage