import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Song } from '../../models/song';

interface ISongsState {
  songsList: Song[];
}

const songsState: ISongsState = {
  songsList: [],
};

export const fetchSongs = createAsyncThunk<Song[], string|null>(
  'songs/fetchSongs',
  async (param: string|null, thunkObject) => {
    let url = "http://localhost:3222/songs"
    if (param)
      url+="/?"+param.toString();
    const request = await fetch(url);
    const response = await request.json()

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
