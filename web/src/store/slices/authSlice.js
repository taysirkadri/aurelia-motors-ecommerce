import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axiosClient from '../../api/axiosClient';

const STORAGE_KEY = 'orea_maison_auth_v1';

const loadAuth = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, token: null };
    const parsed = JSON.parse(raw);
    return {
      user: parsed.user || null,
      token: parsed.token || null,
    };
  } catch {
    return { user: null, token: null };
  }
};

const saveAuth = (user, token) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
  } catch {
    // Ignore storage errors gracefully
  }
};

const clearAuthStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
};

/**
 * POST /api/auth/register — creates a new account and stores returned JWT.
 */
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/register', {
        name,
        email,
        password,
      });
      return {
        token: response.data.token,
        user: response.data.user,
      };
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

/**
 * POST /api/auth/login — authenticates user (rate limited: 5 req / 15 min -> 429).
 */
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/login', {
        email,
        password,
      });
      return {
        token: response.data.token,
        user: response.data.user,
      };
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

/**
 * GET /api/auth/me — verifies stored JWT on app boot.
 */
export const verifySession = createAsyncThunk(
  'auth/verifySession',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/auth/me');
      return response.data.user;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const saved = loadAuth();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: saved.user,
    token: saved.token,
    isAuthenticated: Boolean(saved.token && saved.user),
    loading: false,
    error: null,
    errorStatus: null,
  },
  reducers: {
    clearAuthError(state) {
      state.error = null;
      state.errorStatus = null;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      state.errorStatus = null;
      clearAuthStorage();
    },
  },
  extraReducers: (builder) => {
    builder
      // registerUser
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.errorStatus = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        saveAuth(action.payload.user, action.payload.token);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || 'Registration failed. Please try again.';
        state.errorStatus = action.payload?.status || null;
      })
      // loginUser
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.errorStatus = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        saveAuth(action.payload.user, action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || 'Sign in failed. Please check credentials.';
        state.errorStatus = action.payload?.status || null;
      })
      // verifySession
      .addCase(verifySession.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload;
          state.isAuthenticated = Boolean(state.token);
          saveAuth(action.payload, state.token);
        }
      })
      .addCase(verifySession.rejected, (state, action) => {
        if (action.payload?.status === 401) {
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
          clearAuthStorage();
        }
      });
  },
});

export const { clearAuthError, logout } = authSlice.actions;

export default authSlice.reducer;
