import type { FC } from "react"
import PlaylistsList from "../../features/playlists/components/PlaylistsList/PlaylistsList"
import CreatePlaylistForm from "../../features/playlists/components/CreatePlaylistForm/CreatePlaylistForm"
import style from '../UniversalPagesStyle.module.css'
type Props = {}

const PlaylistsPage: FC<Props> = () => {


    return (
        <div className={style.page_universal}>
            <CreatePlaylistForm></CreatePlaylistForm>
            <PlaylistsList></PlaylistsList>
        </div>
    )
}

export default PlaylistsPage