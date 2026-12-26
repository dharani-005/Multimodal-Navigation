import axios from 'axios';
import { authStore } from '../auth/authStore';
import { apiStatusBridge } from '../context/ApiStatusContext';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const MOCK_FALLBACK_ENABLED =
  String(import.meta.env.VITE_USE_MOCK_FALLBACK ?? 'true').toLowerCase() !== 'false';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = authStore.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    apiStatusBridge.notifyLive(response.config?.url);
    return response;
  },
  (error) => {
    if (isNetworkOrOfflineError(error) && MOCK_FALLBACK_ENABLED) {
      apiStatusBridge.notifyMock(error.config?.url);
    }
    return Promise.reject(error);
  }
);

export function isNetworkOrOfflineError(error) {
  if (!error) return false;
  if (error.response) return false;
  return (
    error.code === 'ERR_NETWORK' ||
    error.code === 'ECONNABORTED' ||
    error.message === 'Network Error' ||
    !error.response
  );
}

export function normalizeApiError(error) {
  if (isNetworkOrOfflineError(error)) {
    return {
      code: 'network_error',
      status: 0,
      message: 'Unable to reach the Django API server. Check your connection or backend status.',
    };
  }
  const status = error?.response?.status ?? 500;
  const data = error?.response?.data;

  if (data && typeof data === 'object') {
    if (typeof data.message === 'string') {
      return { code: data.code || `http_${status}`, status, message: data.message, details: data };
    }
    if (typeof data.detail === 'string') {
      return { code: `http_${status}`, status, message: data.detail, details: data };
    }
    const firstKey = Object.keys(data)[0];
    if (firstKey) {
      const val = data[firstKey];
      const msg = Array.isArray(val) ? `${firstKey}: ${val[0]}` : `${firstKey}: ${String(val)}`;
      return { code: 'validation_error', status, message: msg, details: data };
    }
  }

  return {
    code: `http_${status}`,
    status,
    message: error?.message || 'Something went wrong. Please try again.',
  };
}

export function delay(ms = 280) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
