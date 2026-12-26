
import { Route, Routes } from 'react-router-dom'
import SongsPage from './pages/SongsPage/SongsPage'
import PlaylistsPage from './pages/PlaylistsPage/PlaylistsPage'
import LoginPage from './pages/LoginPage/LoginPage';
import RegisterPage from './pages/RegisterPage/RegisterPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import Header from './features/ui/components/Header/Header';
import SpotifyView from './features/ui/components/SpotifyView/SpotifyView';
import YouTubeView from './features/ui/components/YouTubeView/YouTubeView';
import Notification from './features/ui/components/Notification/Notification';
import RequireAuth from './features/auth/components/RequireAuth/RequireAuth';
import GuestOnly from './features/auth/components/GuestOnly/GuestOnly';
import { useAppSelector } from './app/';
import { listenSpotifySongWidgetSelector, listenYouTubeSongWidgetSelector } from './features/ui/uiSlice';
function App() {
  const youTubeSongWidget = useAppSelector(listenYouTubeSongWidgetSelector);
  const spotifySongWidget = useAppSelector(listenSpotifySongWidgetSelector);
  return (
    <>
      <Header></Header>
      <Routes>
        <Route element={<SongsPage />} path='/'></Route>
        <Route element={<RequireAuth><PlaylistsPage /></RequireAuth>} path='/playlists'></Route>
        <Route element={<GuestOnly><LoginPage /></GuestOnly>} path='/login'></Route>
        <Route element={<GuestOnly><RegisterPage /></GuestOnly>} path='/register'></Route>
        <Route element={<NotFoundPage />} path='*'></Route>
      </Routes>
      {/* Отступ под плеером, чтобы он не перекрывал последние карточки */}
      {(spotifySongWidget.isOpen || youTubeSongWidget.isOpen) && <div className="player_spacer"></div>}
      {spotifySongWidget.isOpen && <SpotifyView videoId={spotifySongWidget.songRef}></SpotifyView>}
      {youTubeSongWidget.isOpen &&  <YouTubeView videoId={youTubeSongWidget.songRef}></YouTubeView>}
      <Notification></Notification>
    </>
  )
}

export default App
