import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'orea_maison_favorites_v1';

const loadFavorites = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveFavorites = (ids) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors gracefully
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    ids: loadFavorites(),
  },
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload;
      const index = state.ids.indexOf(id);

      if (index >= 0) {
        state.ids.splice(index, 1);
      } else {
        state.ids.push(id);
      }

      saveFavorites(state.ids);
    },
    clearFavorites(state) {
      state.ids = [];
      saveFavorites(state.ids);
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;

export const selectFavoriteIds = (state) => state.favorites.ids;
export const selectFavoriteCount = (state) => state.favorites.ids.length;

export default favoritesSlice.reducer;
