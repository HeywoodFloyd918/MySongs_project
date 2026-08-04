import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Playlist } from '../../models/playlist';
import { color } from 'motion';

interface IPlaylistsState {
  playlists: Playlist[];
}

const playlistsState: IPlaylistsState = {
  playlists: [],
};

export const fetchPlaylists = createAsyncThunk<Playlist[], void>(
  'playlists/fetchPlaylists',
  async (_, thunkObject) => {
    console.log(2);
    const request = await fetch("http://localhost:3222/playlists");
    const response = await request.json()
    console.log(response);
    const dispatch = thunkObject.dispatch;
    dispatch(savePlaylists(response));
    return response;
  }
);
interface CreatePlaylistParams {
  inputName: string;
  inputColor: string;
}

export const createPlaylist = createAsyncThunk<void, CreatePlaylistParams>(
  'playlists/fetchPlaylists',
  async (params, thunkObject) => {
    console.log(2);
    const request = await fetch("http://localhost:3222/playlists", {
      method: "POST",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: params.inputName,
        color: params.inputColor
      })
    });
    const response = await request.json()
    console.log(response);
    const dispatch = thunkObject.dispatch;
    dispatch(fetchPlaylists());
  }
);

const playlistsSlice = createSlice({
  name: 'playlists',
  initialState: playlistsState,
  reducers: {
    savePlaylists: (state, action: PayloadAction<Playlist[]>) => {
      state.playlists = action.payload;
    },
  },
  selectors: {
    playlistsSelector: (state) => state.playlists,
  }
});

export default playlistsSlice.reducer;
export const { savePlaylists } =
  playlistsSlice.actions;
export const {
  playlistsSelector
} = playlistsSlice.selectors;
