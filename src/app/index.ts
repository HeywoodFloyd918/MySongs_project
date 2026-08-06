import { configureStore } from "@reduxjs/toolkit";

import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import songsSlice from "../features/songs/songsSlice"
import playlistsSlice from "../features/playlists/playlistsSlice"
import uiSlice from "../features/ui/uiSlice"
const store = configureStore({
    reducer: {
        songs: songsSlice,
        playlists: playlistsSlice,
        ui: uiSlice
    },
})

export default store;
export type RootState = ReturnType<typeof store.getState>;
export const useAppDispatch: () => typeof store.dispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector