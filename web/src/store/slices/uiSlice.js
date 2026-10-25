import { createSlice } from '@reduxjs/toolkit';

const THEME_KEY = 'orea_maison_theme_v1';

const getInitialTheme = () => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage errors
  }
  return 'light';
};

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: getInitialTheme(),
    activeDrawer: null, // 'cart' | 'wishlist' | 'auth' | 'sell' | null
    selectedProductId: null,
    mobileMenuOpen: false,
    toast: null,
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_KEY, state.theme);
      } catch {
        // Ignore storage errors
      }
    },
    openDrawer(state, action) {
      state.activeDrawer = action.payload;
      state.mobileMenuOpen = false;
    },
    closeDrawer(state) {
      state.activeDrawer = null;
    },
    openProductDetail(state, action) {
      state.selectedProductId = action.payload;
    },
    closeProductDetail(state) {
      state.selectedProductId = null;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    showToast(state, action) {
      state.toast = action.payload;
    },
    clearToast(state) {
      state.toast = null;
    },
  },
});

export const {
  toggleTheme,
  openDrawer,
  closeDrawer,
  openProductDetail,
  closeProductDetail,
  toggleMobileMenu,
  closeMobileMenu,
  showToast,
  clearToast,
} = uiSlice.actions;

export default uiSlice.reducer;
