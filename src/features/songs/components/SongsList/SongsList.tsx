import type { FC } from "react"
import { songsSelector } from "../../songsSlice"
import { useAppSelector } from "../../../../app/index";
import SongItem from "../SongItem/SongItem";
import { useSearchParams } from "react-router-dom";

type Props = {}

const SongsList: FC<Props> = () => {
    const songs = useAppSelector(songsSelector);;
    return (
        <div>
            {songs.map((item)=><SongItem playlistId={-1} fromPlaylistsPage={false} element={item}/>)}
        </div>
    )
}

export default SongsList