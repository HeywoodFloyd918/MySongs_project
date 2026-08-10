import type { FC } from "react"
import type { Song } from "../../../../models/song";
import style from "./ListenSongPopup.module.css";
import { useAppDispatch } from "../../../../app/";
import { openListenSpotifySongWidget, openListenYouTubeSongWidget } from "../../uiSlice";

type Props = {
    song: Song
}

const ListenSongPopup: FC<Props> = ({ song }) => {
    const dispatch = useAppDispatch();
    const youTubeHandler = ()=>{
        dispatch(openListenYouTubeSongWidget(song.refs.youtube))
    }
    const spotifyHandler = ()=>{
        dispatch(openListenSpotifySongWidget(song.refs.spotify))
    }
    return (
        <ul className={style.popup_songlisten}>
            <li onClick={youTubeHandler}> Слушать на YouTube</li>
            <li onClick={spotifyHandler}> Слушать на Spotify</li>
        </ul>
    )
}


export default ListenSongPopup