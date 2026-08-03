import type { FC } from "react"
import { songsSelector } from "../../songsSlice"
import { useAppSelector } from "../../../../app/index";
import SongItem from "../SongItem/SongItem";
import { useSearchParams } from "react-router-dom";

type Props = {}

const SongsList: FC<Props> = () => {
    const songs = useAppSelector(songsSelector);

    console.log(songs);
    
    return (
        <div>
            {songs.map((item)=><SongItem element={item}/>)}
        </div>
    )
}

export default SongsList