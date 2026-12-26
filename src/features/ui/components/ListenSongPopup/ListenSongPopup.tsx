import type { FC } from "react";
import type { Song } from "../../../../models/song";
import style from "./ListenSongPopup.module.css";
import { useAppDispatch } from "../../../../app/";
import { openListenSpotifySongWidget, openListenYouTubeSongWidget } from "../../uiSlice";
import { FaYoutube, FaSpotify } from "react-icons/fa";

type Props = {
    song: Song;
};

const ListenSongPopup: FC<Props> = ({ song }) => {
    const dispatch = useAppDispatch();

    const youTubeHandler = () => {
        dispatch(openListenYouTubeSongWidget(song.refs.youtube));
    };

    const spotifyHandler = () => {
        dispatch(openListenSpotifySongWidget(song.refs.spotify));
    };

    return (
        <ul className={style.popup_songlisten}>
            <li className={style.title}>Listen on:</li>
            {/* Ссылки на площадки в БД необязательные — показываем только существующие */}
            {song.refs.youtube &&
                <li className={`${style.listen_item} ${style.youtube}`} onClick={youTubeHandler}>
                    <FaYoutube />YouTube
                </li>
            }
            {song.refs.spotify &&
                <li className={`${style.listen_item} ${style.spotify}`} onClick={spotifyHandler}>
                    <FaSpotify />Spotify
                </li>
            }
            {!song.refs.youtube && !song.refs.spotify &&
                <li className={style.empty}>No links for this song yet</li>
            }
        </ul>
    );
};

export default ListenSongPopup;