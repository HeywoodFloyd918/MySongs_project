import type { FC } from "react"
import { useAppSelector } from "../../../../app/";
import { playlistsSelector } from "../../playlistsSlice";
import PlaylistItem from "../PlaylistItem/PlaylistItem";

type Props = {}

const PlaylistsList: FC<Props> = () => {
    const playlists = useAppSelector(playlistsSelector);
    console.log(playlists);

    return (
        <div>
            {playlists.map((item) => <PlaylistItem element={item}></PlaylistItem>)}
        </div>
    )
}

export default PlaylistsList