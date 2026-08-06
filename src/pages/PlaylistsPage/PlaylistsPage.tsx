import type { FC } from "react"
import PlaylistsList from "../../features/playlists/components/PlaylistsList/PlaylistsList"
import CreatePlaylistForm from "../../features/playlists/components/CreatePlaylistForm/CreatePlaylistForm"

type Props = {}

const PlaylistsPage: FC<Props> = () => {


    return (
        <div>
            <CreatePlaylistForm></CreatePlaylistForm>
            <PlaylistsList></PlaylistsList>
        </div>
    )
}

export default PlaylistsPage