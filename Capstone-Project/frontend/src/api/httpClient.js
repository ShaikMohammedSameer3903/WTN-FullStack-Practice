import axios from 'axios';
import { clearAuthSession, getAuthToken } from '../utils/tokenStorage.js';

const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL)
  || 'http://localhost:8090';

let unauthorizedListener = null;

export function setUnauthorizedListener(listener) {
  unauthorizedListener = listener;
}

export function attachAuthInterceptors(client, tokenGetter = getAuthToken) {
  client.interceptors.request.use(
    (config) => {
      const token = tokenGetter();
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      if (status === 401) {
        clearAuthSession();
        if (typeof unauthorizedListener === 'function') {
          unauthorizedListener();
        }
      }
      return Promise.reject(error);
    }
  );
  return client;
}

const httpClient = attachAuthInterceptors(
  axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000
  })
);

export default httpClient;
