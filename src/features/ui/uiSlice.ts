import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Playlist } from '../../models/playlist';

interface IUiState {
  choosePlaylistPopup: { isOpen: boolean, songId: number },
  listenSongPopup: { isOpen: boolean, songId: number },

}

const uiState: IUiState = {
  choosePlaylistPopup: { isOpen: false, songId: -1 },
  listenSongPopup: { isOpen: false, songId: -1 },
};


const uiSlice = createSlice({
  name: 'ui',
  initialState: uiState,
  reducers: {
    openChoosePlaylistPopup: (state, action: PayloadAction<number>) => {
      state.choosePlaylistPopup.isOpen = true
      state.choosePlaylistPopup.songId = action.payload;
    },
    closeChoosePlaylistPopup: (state, action: PayloadAction<null>) => {
      state.choosePlaylistPopup.isOpen = false
      state.choosePlaylistPopup.songId = -1;
    },
    openListenSongPopupPopup: (state, action: PayloadAction<number>) => {
      state.listenSongPopup.isOpen = true
      state.listenSongPopup.songId = action.payload;
    },
    closeListenSongPopupPopup: (state, action: PayloadAction<null>) => {
      state.listenSongPopup.isOpen = false
      state.listenSongPopup.songId = -1;
    },
  },
  selectors: {
    choosePlaylistPopupSelector: (state) => state.choosePlaylistPopup,
    listenSongPopupSelector: (state) => state.listenSongPopup,
  }
});

export default uiSlice.reducer;
export const { openChoosePlaylistPopup, closeChoosePlaylistPopup, openListenSongPopupPopup, closeListenSongPopupPopup} =
  uiSlice.actions;
export const {
  choosePlaylistPopupSelector,
  listenSongPopupSelector
} = uiSlice.selectors;
