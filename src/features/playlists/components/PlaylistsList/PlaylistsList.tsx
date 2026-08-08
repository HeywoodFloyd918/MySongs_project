import type { FC } from "react"
import { useAppSelector } from "../../../../app/";
import { playlistsSelector } from "../../playlistsSlice";
import PlaylistItem from "../PlaylistItem/PlaylistItem";

type Props = {}

const PlaylistsList: FC<Props> = () => {
    const playlists = useAppSelector(playlistsSelector);
    return (
        <div>
            {playlists.map((item) => <PlaylistItem key={item.id} element={item}></PlaylistItem>)}
        </div>
    )
}

export default PlaylistsList