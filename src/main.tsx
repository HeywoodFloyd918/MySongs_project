import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from 'react-router-dom'
import { Provider } from 'react-redux'
import store from "./app/"
import { fetchSongs } from './features/songs/songsSlice.ts'
import { fetchPlaylists } from './features/playlists/playlistsSlice.ts'

store.dispatch(fetchSongs())
store.dispatch(fetchPlaylists())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
