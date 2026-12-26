import { IoClose } from "react-icons/io5"
import { useAppDispatch } from "../../../../app/"
import { closeListenSongWidgets } from "../../uiSlice"
import style from "./YouTubeView.module.css"

interface Props {
  videoId: string; // ID видео, например, 'dQw4w9WgXcQ'
}

const YouTubeView: React.FC<Props> = ({ videoId }) => {
  const dispatch = useAppDispatch()

  return (
    <div className={style.youTubeWidget}>
      <button className={style.closeButton} onClick={() => dispatch(closeListenSongWidgets())} aria-label="Close player">
        <IoClose />
      </button>
      <iframe
        height={250}
        className={style.youTubeIFrame}
        // autoplay=1 — пользователь уже нажал "Listen on YouTube", второй клик по Play не нужен
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

export default YouTubeView;
