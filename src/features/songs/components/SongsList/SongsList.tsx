import type { FC } from "react"
import { songsLoadingSelector, songsSelector } from "../../songsSlice"
import { useAppSelector } from "../../../../app/index";
import SongItem from "../SongItem/SongItem";
import Loader from "../../../ui/components/Loader/Loader";
import style from "./SongsList.module.css";

const SongsList: FC = () => {
    const songs = useAppSelector(songsSelector);
    const isLoading = useAppSelector(songsLoadingSelector);

    // Лоадер показываем только при первой загрузке, чтобы список не "моргал" при каждом поиске
    if (isLoading && songs.length === 0) {
        return <Loader />
    }

    if (songs.length === 0) {
        return <p className={style.empty}>No songs found</p>
    }

    return (
        <div className={style.songslist}>
            {songs.map((item)=><SongItem playlistId={-1} key={item.id} fromPlaylistsPage={false} element={item}/>)}
        </div>
    )
}

export default SongsList
