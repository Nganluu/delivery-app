import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.API_BASE_URL || 'http://localhost:3001/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export default axiosInstance;
