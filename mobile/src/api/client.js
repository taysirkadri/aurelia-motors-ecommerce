import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL } from '../config/api';

export const TOKEN_KEY = 'orea_mobile_token_v1';
export const USER_KEY = 'orea_mobile_user_v1';

/**
 * Shared Axios instance connected directly to the existing `/backend` Express API.
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor: automatically attaches Bearer JWT stored in AsyncStorage.
 */
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Proceed without token if storage read fails
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor: normalizes 401/409/429 and network errors for clean UI display.
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject({
        status: 0,
        isNetworkError: true,
        message: `Cannot reach ${BASE_URL}. Confirm the backend is running and check your IP in src/config/api.js.`,
      });
    }

    const { status, data } = error.response;
    const serverMessage = data?.message;
    let message = serverMessage || 'An unexpected error occurred.';

    if (status === 401) {
      message =
        serverMessage || 'Invalid credentials or expired session. Please sign in.';
    } else if (status === 409) {
      message = serverMessage || 'An account with this email already exists.';
    } else if (status === 429) {
      message =
        serverMessage ||
        'Too many login attempts. Please wait 15 minutes before trying again.';
    }

    return Promise.reject({
      status,
      isNetworkError: false,
      message,
    });
  }
);

export default apiClient;
