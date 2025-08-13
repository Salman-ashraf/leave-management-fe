import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
});

instance.interceptors.request.use((config) => {
  const stored = localStorage.getItem('auth');
  const {token}= JSON.parse(stored || '{}');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;
