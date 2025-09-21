import axios from 'axios';
import { API_BASE_URL } from './config';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach auth token if present
apiClient.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers = config.headers ?? {};
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore storage errors
  }
  return config;
});

// Basic response/error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error shape
    const err = error;
    if (err.response) {
      return Promise.reject({
        status: err.response.status,
        data: err.response.data,
        message: err.message,
      });
    }
    return Promise.reject({ status: 0, message: err.message });
  }
);

export default apiClient;
