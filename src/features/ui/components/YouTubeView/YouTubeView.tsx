import style from "./YouTubeView.module.css"

interface Props {
  videoId: string; // ID видео, например, 'dQw4w9WgXcQ'
}

const YouTubeView: React.FC<Props> = ({ videoId }) => {
  return (
    <iframe
      height={250}
      className={style.youTubeIFrame}
      src={`https://www.youtube.com/embed/${videoId}`}
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
};

export default YouTubeView;