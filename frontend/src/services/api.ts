import axios from 'axios';
import { storage } from '@/utils/storage';

// Default to production deployed Render backend (or local if configured via env)
const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || 'https://golden-wing-1.onrender.com/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  async (config) => {
    const token = await storage.getItem('goldenwing_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors gracefully
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      await storage.removeItem('goldenwing_auth_token');
      await storage.removeItem('goldenwing_user_data');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
