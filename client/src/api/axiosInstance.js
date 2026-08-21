import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL 
    ? `${import.meta.env.VITE_API_URL}/api/v1` 
    : 'http://localhost:5000/api/v1',
  withCredentials: true // Transmits httpOnly cookies (15m Access & 7d Refresh)
});

// Response interceptor to handle transparent token rotation on access token expiration
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Prevent token refresh attempts on auth endpoints & initial session check
    const authEndpoints = [
      '/auth/login',
      '/auth/signup',
      '/auth/refresh-token',
      '/auth/me'
    ];
    const isAuthEndpoint = authEndpoints.some((url) => originalRequest.url?.includes(url));

    if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;
      try {
        await api.post('/auth/refresh-token');
        return api(originalRequest); // Retry original request with new access token
      } catch {
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export default api;