import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Playlist } from '../../models/playlist';
import { closeChoosePlaylistPopup, showNotification } from '../ui/uiSlice';
import { apiRequest, getErrorMessage } from '../../api/apiClient';

interface IPlaylistsState {
  playlists: Playlist[];
  isLoading: boolean;
}

const playlistsState: IPlaylistsState = {
  playlists: [],
  isLoading: false,
};

type ThunkConfig = { rejectValue: string };

export const fetchPlaylists = createAsyncThunk<Playlist[], void, ThunkConfig>(
  'playlists/fetchPlaylists',
  async (_, thunkObject) => {
    try {
      const response = await apiRequest<Playlist[]>("/playlists");
      thunkObject.dispatch(savePlaylists(response));
      return response;
    } catch (error) {
      const message = getErrorMessage(error);
      thunkObject.dispatch(showNotification({ message }));
      return thunkObject.rejectWithValue(message);
    }
  }
);

interface CreatePlaylistParams {
  inputName: string;
}

// Ошибку (например, "такой плейлист уже есть") не показываем тостом —
// её выводит сама форма через .unwrap()
export const createPlaylist = createAsyncThunk<Playlist, CreatePlaylistParams, ThunkConfig>(
  'playlists/createPlaylist',
  async (params, thunkObject) => {
    try {
      const response = await apiRequest<{ result: string, playlist: Playlist }>("/playlists", {
        method: "POST",
        body: { name: params.inputName },
      });
      thunkObject.dispatch(fetchPlaylists());
      return response.playlist;
    } catch (error) {
      return thunkObject.rejectWithValue(getErrorMessage(error));
    }
  }
);

interface UpdatePlaylistParams {
  playlistId: number;
  name?: string;
  color?: string;
}

export const updatePlaylist = createAsyncThunk<void, UpdatePlaylistParams, ThunkConfig>(
  'playlists/updatePlaylist',
  async ({ playlistId, ...changes }, thunkObject) => {
    try {
      await apiRequest(`/playlists/${playlistId}`, {
        method: "PATCH",
        body: changes,
      });
      thunkObject.dispatch(fetchPlaylists());
    } catch (error) {
      return thunkObject.rejectWithValue(getErrorMessage(error));
    }
  }
);

export const deletePlaylist = createAsyncThunk<void, number, ThunkConfig>(
  'playlists/deletePlaylist',
  async (playlistId, thunkObject) => {
    try {
      await apiRequest(`/playlists/${playlistId}`, { method: "DELETE" });
      thunkObject.dispatch(fetchPlaylists());
    } catch (error) {
      const message = getErrorMessage(error);
      thunkObject.dispatch(showNotification({ message }));
      return thunkObject.rejectWithValue(message);
    }
  }
);

interface SongToPlaylistParams {
  songId: number;
  playlistId: number;
}

export const addSongToPlaylist = createAsyncThunk<void, SongToPlaylistParams, ThunkConfig>(
  'playlists/addSongToPlaylist',
  async (params, thunkObject) => {
    const dispatch = thunkObject.dispatch;
    try {
      await apiRequest(`/playlists/${params.playlistId}/songs`, {
        method: "POST",
        body: { songId: params.songId },
      });
      dispatch(fetchPlaylists());
      dispatch(closeChoosePlaylistPopup());
      dispatch(showNotification({ message: "Song added to playlist", type: "success" }));
    } catch (error) {
      const message = getErrorMessage(error);
      dispatch(showNotification({ message }));
      return thunkObject.rejectWithValue(message);
    }
  }
);

export const removeSongFromPlaylist = createAsyncThunk<void, SongToPlaylistParams, ThunkConfig>(
  'playlists/removeSongFromPlaylist',
  async (params, thunkObject) => {
    const dispatch = thunkObject.dispatch;
    try {
      await apiRequest(`/playlists/${params.playlistId}/songs/${params.songId}`, {
        method: "DELETE",
      });
      dispatch(fetchPlaylists());
    } catch (error) {
      const message = getErrorMessage(error);
      dispatch(showNotification({ message }));
      return thunkObject.rejectWithValue(message);
    }
  }
);


const playlistsSlice = createSlice({
  name: 'playlists',
  initialState: playlistsState,
  reducers: {
    savePlaylists: (state, action: PayloadAction<Playlist[]>) => {
      state.playlists = action.payload;
    },
    clearPlaylists: (state) => {
      state.playlists = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlaylists.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPlaylists.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(fetchPlaylists.rejected, (state) => {
        state.isLoading = false;
      });
  },
  selectors: {
    playlistsSelector: (state) => state.playlists,
    playlistsLoadingSelector: (state) => state.isLoading,
  }
});

export default playlistsSlice.reducer;
export const { savePlaylists, clearPlaylists } =
  playlistsSlice.actions;
export const {
  playlistsSelector,
  playlistsLoadingSelector
} = playlistsSlice.selectors;
