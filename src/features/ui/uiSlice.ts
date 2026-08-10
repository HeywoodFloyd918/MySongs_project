import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface IUiState {
  choosePlaylistPopup: { isOpen: boolean, songId: number },
  listenSongPopup: { isOpen: boolean, songId: number },
  listenYouTubeSongWidget: { isOpen: boolean, songRef: string },
  listenSpotifySongWidget: { isOpen: boolean, songRef: string }
}

const uiState: IUiState = {
  choosePlaylistPopup: { isOpen: false, songId: -1 },
  listenSongPopup: { isOpen: false, songId: -1 },
  listenYouTubeSongWidget: { isOpen: false, songRef: "-1" },
  listenSpotifySongWidget: { isOpen: false, songRef: "-1" }
};


const uiSlice = createSlice({
  name: 'ui',
  initialState: uiState,
  reducers: {
    openChoosePlaylistPopup: (state, action: PayloadAction<number>) => {
      state.choosePlaylistPopup = { isOpen: true, songId: action.payload }
      state.listenSongPopup = { isOpen: false, songId: -1 }
    },
    closeChoosePlaylistPopup: (state ) => {
      state.choosePlaylistPopup = { isOpen: true, songId: -1 }
    },
    openListenSongPopupPopup: (state, action: PayloadAction<number>) => {
      state.listenSongPopup = { isOpen: true, songId: action.payload }
      state.choosePlaylistPopup = { isOpen: false, songId: -1 }
    },
    closeListenSongPopupPopup: (state) => {
      state.listenSongPopup = { isOpen: true, songId: -1 }
    },
    openListenSpotifySongWidget: (state, action: PayloadAction<string>) => {
      state.listenSpotifySongWidget = { isOpen: true, songRef: action.payload }
      state.listenYouTubeSongWidget = { isOpen: false, songRef: "-1" }
    },
    openListenYouTubeSongWidget: (state, action: PayloadAction<string>) => {
      state.listenYouTubeSongWidget = { isOpen: true, songRef: action.payload }
      state.listenSpotifySongWidget = { isOpen: false, songRef: "-1" }
    },
  },
  selectors: {
    choosePlaylistPopupSelector: (state) => state.choosePlaylistPopup,
    listenSongPopupSelector: (state) => state.listenSongPopup,
    listenYouTubeSongWidgetSelector: (state) => state.listenYouTubeSongWidget,
    listenSpotifySongWidgetSelector: (state) => state.listenSpotifySongWidget
  }
});

export default uiSlice.reducer;
export const { openChoosePlaylistPopup, closeChoosePlaylistPopup, openListenSongPopupPopup, closeListenSongPopupPopup, openListenSpotifySongWidget, openListenYouTubeSongWidget } =
  uiSlice.actions;
export const {
  choosePlaylistPopupSelector,
  listenSongPopupSelector,
  listenYouTubeSongWidgetSelector,
  listenSpotifySongWidgetSelector
} = uiSlice.selectors;
