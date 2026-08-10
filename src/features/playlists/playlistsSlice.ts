import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Playlist } from '../../models/playlist';
import { color } from 'motion';
import { closeChoosePlaylistPopup } from '../ui/uiSlice';

interface IPlaylistsState {
  playlists: Playlist[];
}

const playlistsState: IPlaylistsState = {
  playlists: [],
};

export const fetchPlaylists = createAsyncThunk<Playlist[], void>(
  'playlists/fetchPlaylists',
  async (_, thunkObject) => {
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
}

export const createPlaylist = createAsyncThunk<void, CreatePlaylistParams>(
  'playlists/fetchPlaylists',
  async (params, thunkObject) => {
    const request = await fetch("http://localhost:3222/playlists", {
      method: "POST",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: params.inputName,
      })
    });
    const response = await request.json()
    const dispatch = thunkObject.dispatch;
    dispatch(fetchPlaylists());
  }
);

interface SongToPlaylistParams {
  songId: number;
  playlistId: number;
}

export const addSongToPlaylist = createAsyncThunk<void, SongToPlaylistParams>(
  'playlists/fetchPlaylists',
  async (params, thunkObject) => {
    const request = await fetch("http://localhost:3222/add_song_to_playlist", {
      method: "PATCH",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        playlistId: params.playlistId,
        songId: params.songId
      })
    });
    const response = await request.json()
    const dispatch = thunkObject.dispatch;
    dispatch(fetchPlaylists());
    dispatch(closeChoosePlaylistPopup());
  }
);


export const removeSongFromPlaylist = createAsyncThunk<void, SongToPlaylistParams>(
  'playlists/fetchPlaylists',
  async (params, thunkObject) => {
    const request = await fetch("http://localhost:3222/del_song_from_playlist", {
      method: "DELETE",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        playlistId: params.playlistId,
        songId: params.songId
      })
    });
    const response = await request.json()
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
