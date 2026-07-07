import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // ⚓ La base de tu búnker backend
});

// Este cable automático (interceptor) inyectará el token en las peticiones si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ocean_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;