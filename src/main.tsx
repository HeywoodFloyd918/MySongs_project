import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from 'react-router-dom'
import { Provider } from 'react-redux'
import store from "./app/"
import { initAuth } from './features/auth/authSlice.ts'
import './app/variables.css'

// Песни загружает FilterSongsForm (с учётом query-параметров из URL),
// плейлисты — authSlice после успешного входа / восстановления сессии
store.dispatch(initAuth())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
