import React from 'react';
import style from "./SpotifyView.module.css"
interface SpotifyEmbedProps {
  /** ID трека, альбома или плейлиста (например, '70LcF31zb1H0PyJoS1Sx1r') */
  videoId: string;
}

const SpotifyView: React.FC<SpotifyEmbedProps> = ({
  videoId,
}) => {
  // Базовый URL для встраивания
  const src = `https://open.spotify.com/embed/track/${videoId}`;

  return (
    <iframe
      data-testid="embed-iframe"
      src={src}
      // width={"30%"}
      height={250}
      frameBorder="0"
      allowFullScreen
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      className={style.spotifyIFrame}
    />
  );
};

export default SpotifyView;