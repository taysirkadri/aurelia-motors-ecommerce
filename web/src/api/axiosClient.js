import axios from 'axios';

const AUTH_STORAGE_KEY = 'orea_maison_auth_v1';

const normalizeBaseUrl = (raw) => {
  const cleaned = (raw || 'http://localhost:3000/api').trim().replace(/\/+$/, '');
  return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
};

/**
 * Shared Axios client configured against the ORÉA MAISON REST API.
 * Defaults to http://localhost:3000/api when VITE_API_URL is unset, and
 * guards against missing `/api` suffixes or double `/api/api/` paths.
 */
const axiosClient = axios.create({
  baseURL: normalizeBaseUrl(import.meta.env.VITE_API_URL),
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Reads the persisted JWT token from localStorage cleanly.
 */
export const getStoredToken = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.token || null;
  } catch {
    return null;
  }
};

/**
 * Request Interceptor: automatically attaches Bearer JWT when available.
 */
axiosClient.interceptors.request.use(
  (config) => {
    const token = getStoredToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor: normalizes server, auth, rate-limit, and network errors
 * into a consistent { status, message, isNetworkError } shape.
 */
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      const detail = error.message || 'Network or CORS error';
      const target = error.config?.baseURL || 'http://localhost:3000/api';
      return Promise.reject({
        status: 0,
        code: error.code || 'NETWORK_ERROR',
        isNetworkError: true,
        message: `Could not reach ${target} (${detail}). If the backend is running, check CORS settings or restart the backend server.`,
      });
    }

    const { status, data } = error.response;
    const serverMessage = data?.message;

    let message = serverMessage || 'An unexpected error occurred.';

    if (status === 401) {
      message =
        serverMessage ||
        'Your session has expired or credentials are invalid. Please sign in again.';
    } else if (status === 409) {
      message =
        serverMessage || 'An account with this email address already exists.';
    } else if (status === 429) {
      message =
        serverMessage ||
        'Too many login attempts. Please wait 15 minutes before trying again.';
    } else if (status === 400 && !serverMessage) {
      message = 'Please check your input fields and try again.';
    } else if (status >= 500 && !serverMessage) {
      message = 'The vault server encountered an error. Please try again shortly.';
    }

    return Promise.reject({
      status,
      isNetworkError: false,
      message,
    });
  }
);

export default axiosClient;
