import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request Interceptor: Attach token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('nexus_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor: Global error handling
apiClient.interceptors.response.use(
  (response) => {
    // We unwrap the 'data' from our standardized API response format
    return response.data;
  },
  (error) => {
    // Handle 401 Unauthorized globally
    if (error.response?.status === 401) {
      localStorage.removeItem('nexus_token');
      // Could trigger a Zustand action here to clear user state
      window.dispatchEvent(new Event('unauthorized'));
    }
    
    // Normalize error format for React Query
    const normalizedError = error.response?.data || { message: 'An unexpected error occurred' };
    return Promise.reject(normalizedError);
  }
);

export default apiClient;
