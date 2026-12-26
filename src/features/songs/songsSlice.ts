import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Song } from '../../models/song';
import { apiRequest, getErrorMessage } from '../../api/apiClient';
import { showNotification } from '../ui/uiSlice';

interface ISongsState {
  songsList: Song[];
  isLoading: boolean;
}

const songsState: ISongsState = {
  songsList: [],
  isLoading: false,
};

// param — строка query-параметров без "?", например "find_name=creep" или "find_artist=Muse"
export const fetchSongs = createAsyncThunk<Song[], string | null, { rejectValue: string }>(
  'songs/fetchSongs',
  async (param: string | null, thunkObject) => {
    const dispatch = thunkObject.dispatch;
    try {
      let url = "/songs"
      if (param)
        url += "?" + param;
      const response = await apiRequest<Song[]>(url, { auth: false });
      dispatch(saveSongs(response));
      return response;
    } catch (error) {
      const message = getErrorMessage(error);
      dispatch(showNotification({ message }));
      return thunkObject.rejectWithValue(message);
    }
  }
);

const songsSlice = createSlice({
  name: 'songs',
  initialState: songsState,
  reducers: {
    saveSongs: (state, action: PayloadAction<Song[]>) => {
      state.songsList = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchSongs.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(fetchSongs.rejected, (state) => {
        state.isLoading = false;
      });
  },
  selectors: {
    songsSelector: (state) => state.songsList,
    songsLoadingSelector: (state) => state.isLoading,
  }
});

export default songsSlice.reducer;
export const { saveSongs } =
  songsSlice.actions;
export const {
  songsSelector,
  songsLoadingSelector
} = songsSlice.selectors;
