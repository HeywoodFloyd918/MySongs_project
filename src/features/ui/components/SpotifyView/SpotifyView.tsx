import React from 'react';
import { IoClose } from 'react-icons/io5';
import { useAppDispatch } from '../../../../app/';
import { closeListenSongWidgets } from '../../uiSlice';
import style from "./SpotifyView.module.css"
interface SpotifyEmbedProps {
  /** ID трека, альбома или плейлиста (например, '70LcF31zb1H0PyJoS1Sx1r') */
  videoId: string;
}

const SpotifyView: React.FC<SpotifyEmbedProps> = ({
  videoId,
}) => {
  const dispatch = useAppDispatch();
  // Базовый URL для встраивания
  const src = `https://open.spotify.com/embed/track/${videoId}`;

  return (
    <div className={style.spotifyWidget}>
      <button className={style.closeButton} onClick={() => dispatch(closeListenSongWidgets())} aria-label="Close player">
        <IoClose />
      </button>
      <iframe
        data-testid="embed-iframe"
        src={src}
        height={250}
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className={style.spotifyIFrame}
      />
    </div>
  );
};

export default SpotifyView;
