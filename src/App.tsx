
import { Route, Routes } from 'react-router-dom'
import './App.css'
import SongsPage from './pages/SongsPage/SongsPage'
import PlaylistsPage from './pages/PlaylistsPage/PlaylistsPage'
import { motion } from 'framer-motion';
import { StaggeredList } from './features/test/components/StaggeredList';
import Header from './features/ui/components/Header/Header';
function App() {
  return (
    <>
      {/* <motion.button
        whileHover={{ scale: 1.1, backgroundColor: '#0056b3' }} // При наведении
        whileTap={{ scale: 0.9 }}                               // При клике
        transition={{ type: 'spring', stiffness: 400 }}        // Пружинная анимация
        style={{ padding: '12px 24px', background: '#007bff', color: '#fff', border: 'none', borderRadius: 4 }}
      >
        Наведи и нажми
      </motion.button>
      <StaggeredList></StaggeredList> */}
      <Header></Header>
      <Routes>
        <Route element={<SongsPage />} path='/'></Route>
        <Route element={<PlaylistsPage />} path='/playlists'></Route>
      </Routes>
    </>
  )
}

export default App
