
import { Route, Routes } from 'react-router-dom'
import './App.css'
import SongsPage from './pages/SongsPage/SongsPage'
import PlaylistsPage from './pages/PlaylistsPage/PlaylistsPage'
import Header from './features/ui/components/Header/Header';
import SpotifyView from './features/ui/components/SpotifyView/SpotifyView';
import YouTubeView from './features/ui/components/YouTubeView/YouTubeView';
import { useAppSelector } from './app/';
import { listenSpotifySongWidgetSelector, listenYouTubeSongWidgetSelector } from './features/ui/uiSlice';
function App() {
  const youTubeSongWidget = useAppSelector(listenYouTubeSongWidgetSelector);
  const spotifySongWidget = useAppSelector(listenSpotifySongWidgetSelector);
  return (
    <>
      <Header></Header>
      {/* <SpotifyView videoId="3BQHpFgAp4l80e1XslIjNI"></SpotifyView>
      <YouTubeView videoId='SxXywApgCaI'></YouTubeView> */}
      <Routes>
        <Route element={<SongsPage />} path='/'></Route>
        <Route element={<PlaylistsPage />} path='/playlists'></Route>
      </Routes>
      {spotifySongWidget.isOpen && <SpotifyView videoId={spotifySongWidget.songRef}></SpotifyView>}
      {youTubeSongWidget.isOpen &&  <YouTubeView videoId={youTubeSongWidget.songRef}></YouTubeView>}
    </>
  )
}

export default App
