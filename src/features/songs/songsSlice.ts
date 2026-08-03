import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Song } from '../../models/song';

interface ISongsState {
  songsList: Song[];
}

const songsState: ISongsState = {
  songsList: [],
};

export const fetchSongs = createAsyncThunk<Song[], void>(
  'songs/fetchSongs',
  async (params, thunkObject) => {
    console.log(1);
    const request = await fetch("http://localhost:3222/songs");
    const response = await request.json()
    console.log(response);
    const dispatch = thunkObject.dispatch;
    dispatch(saveSongs(response));
    return response;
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
  selectors: {
    songsSelector: (state) => state.songsList,
  }
});

export default songsSlice.reducer;
export const { saveSongs } =
  songsSlice.actions;
export const {
  songsSelector
} = songsSlice.selectors;
