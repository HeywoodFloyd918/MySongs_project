import { configureStore } from "@reduxjs/toolkit";

import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import songsSlice from "../features/songs/songsSlice"
import playlistsSlice, { clearPlaylists } from "../features/playlists/playlistsSlice"
import uiSlice, { closeSongPopups } from "../features/ui/uiSlice"
import authSlice, { sessionExpired } from "../features/auth/authSlice"
import { setOnSessionExpired } from "../api/apiClient";
const store = configureStore({
    reducer: {
        songs: songsSlice,
        playlists: playlistsSlice,
        ui: uiSlice,
        auth: authSlice
    },
})

// apiClient ничего не знает про Redux — сообщаем стору, что сессия закончилась
setOnSessionExpired(() => {
    store.dispatch(sessionExpired())
    store.dispatch(clearPlaylists())
    store.dispatch(closeSongPopups())
})

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
