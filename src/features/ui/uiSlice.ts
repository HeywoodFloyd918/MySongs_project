import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Попап привязан к паре "песня + плейлист": одна и та же песня может лежать в нескольких
// плейлистах, и попап должен открыться только у той карточки, по которой кликнули.
// На главной странице playlistId = -1
type SongPopupState = { isOpen: boolean, songId: number, playlistId: number }

export type NotificationType = "error" | "success"

interface IUiState {
  choosePlaylistPopup: SongPopupState,
  listenSongPopup: SongPopupState,
  listenYouTubeSongWidget: { isOpen: boolean, songRef: string },
  listenSpotifySongWidget: { isOpen: boolean, songRef: string },
  notification: { id: number, message: string, type: NotificationType } | null
}

const closedPopup: SongPopupState = { isOpen: false, songId: -1, playlistId: -1 }

const uiState: IUiState = {
  choosePlaylistPopup: closedPopup,
  listenSongPopup: closedPopup,
  listenYouTubeSongWidget: { isOpen: false, songRef: "-1" },
  listenSpotifySongWidget: { isOpen: false, songRef: "-1" },
  notification: null
};

type SongPopupPayload = { songId: number, playlistId: number }

const uiSlice = createSlice({
  name: 'ui',
  initialState: uiState,
  reducers: {
    openChoosePlaylistPopup: (state, action: PayloadAction<SongPopupPayload>) => {
      state.choosePlaylistPopup = { isOpen: true, ...action.payload }
      state.listenSongPopup = closedPopup
    },
    closeChoosePlaylistPopup: (state) => {
      state.choosePlaylistPopup = closedPopup
    },
    openListenSongPopupPopup: (state, action: PayloadAction<SongPopupPayload>) => {
      state.listenSongPopup = { isOpen: true, ...action.payload }
      state.choosePlaylistPopup = closedPopup
    },
    closeListenSongPopupPopup: (state) => {
      state.listenSongPopup = closedPopup
    },
    closeSongPopups: (state) => {
      state.choosePlaylistPopup = closedPopup
      state.listenSongPopup = closedPopup
    },
    openListenSpotifySongWidget: (state, action: PayloadAction<string>) => {
      state.listenSpotifySongWidget = { isOpen: true, songRef: action.payload }
      state.listenYouTubeSongWidget = { isOpen: false, songRef: "-1" }
      state.listenSongPopup = closedPopup
    },
    openListenYouTubeSongWidget: (state, action: PayloadAction<string>) => {
      state.listenYouTubeSongWidget = { isOpen: true, songRef: action.payload }
      state.listenSpotifySongWidget = { isOpen: false, songRef: "-1" }
      state.listenSongPopup = closedPopup
    },
    closeListenSongWidgets: (state) => {
      state.listenYouTubeSongWidget = { isOpen: false, songRef: "-1" }
      state.listenSpotifySongWidget = { isOpen: false, songRef: "-1" }
    },
    showNotification: (state, action: PayloadAction<{ message: string, type?: NotificationType }>) => {
      state.notification = {
        id: Date.now(),
        message: action.payload.message,
        type: action.payload.type ?? "error"
      }
    },
    hideNotification: (state) => {
      state.notification = null
    },
  },
  selectors: {
    choosePlaylistPopupSelector: (state) => state.choosePlaylistPopup,
    listenSongPopupSelector: (state) => state.listenSongPopup,
    listenYouTubeSongWidgetSelector: (state) => state.listenYouTubeSongWidget,
    listenSpotifySongWidgetSelector: (state) => state.listenSpotifySongWidget,
    notificationSelector: (state) => state.notification
  }
});

export default uiSlice.reducer;
export const {
  openChoosePlaylistPopup,
  closeChoosePlaylistPopup,
  openListenSongPopupPopup,
  closeListenSongPopupPopup,
  closeSongPopups,
  openListenSpotifySongWidget,
  openListenYouTubeSongWidget,
  closeListenSongWidgets,
  showNotification,
  hideNotification
} = uiSlice.actions;
export const {
  choosePlaylistPopupSelector,
  listenSongPopupSelector,
  listenYouTubeSongWidgetSelector,
  listenSpotifySongWidgetSelector,
  notificationSelector
} = uiSlice.selectors;
