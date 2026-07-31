import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Song } from '../../models/song';
import type { Playlist } from '../../models/playlist';

interface IPlaylistsState {
  playlists: Playlist[];
}

const playlistsState: IPlaylistsState = {
    playlists: [],
};

// export const fetchIngredients = createAsyncThunk<TIngredient[], void>(
//   'burgerIngredientsSlice/fetchIngredients',
//   async (_, thunkObject) => {
//     const response = await getIngredientsApi();
//     const dispatch = thunkObject.dispatch;
//     dispatch(saveIngredients(response));
//     return response;
//   }
// );

const playlistsSlice = createSlice({
  name: 'playlists',
  initialState: playlistsState,
  reducers: {
    // saveIngredients: (state, action: PayloadAction<TIngredient[]>) => {
    //   state.ingredients = action.payload;
    //   state.buns = action.payload.filter((item) => item.type === 'bun');
    //   state.mains = action.payload.filter((item) => item.type === 'main');
    //   state.sauces = action.payload.filter((item) => item.type === 'sauce');
    // },
  },
  selectors: {
    playlistsSelector: (state) => state.playlists,
  }
});

export default playlistsSlice.reducer;
// export const { saveIngredients } =
//   burgerIngredientsSlice.actions;
// export const {
//   ingredientDetailsSelector
// } = burgerIngredientsSlice.selectors;
