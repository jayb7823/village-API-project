import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add API key to requests
api.interceptors.request.use((config) => {
  const apiKey = localStorage.getItem('apiKey') || import.meta.env.VITE_API_KEY || 'dev-key-123';
  const apiSecret = localStorage.getItem('apiSecret');
  
  if (apiKey) {
    config.headers['x-api-key'] = apiKey;
  }
  if (apiSecret && config.method !== 'get') {
    config.headers['x-api-secret'] = apiSecret;
  }
  
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 429) {
      console.error('Rate limit exceeded');
    }
    return Promise.reject(error);
  }
);

// Location APIs
export const locationAPI = {
  getStates: () => api.get('/states'),
  getDistrictsByState: (stateId) => api.get(`/states/${stateId}/districts`),
  getSubDistricts: (districtId) => api.get(`/districts/${districtId}/subdistricts`),
  getVillages: (subDistrictId, page = 1) => api.get(`/subdistricts/${subDistrictId}/villages?page=${page}`),
  searchVillages: (params) => api.get('/search', { params }),
  autocomplete: (q, hierarchyLevel) => api.get('/autocomplete', { params: { q, hierarchyLevel } }),
};

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// B2B APIs
export const b2bAPI = {
  getUsage: () => api.get('/b2b/usage'),
  getApiKeys: () => api.get('/b2b/api-keys'),
  createApiKey: (name) => api.post('/b2b/api-keys', { name }),
  revokeApiKey: (keyId) => api.delete(`/b2b/api-keys/${keyId}`),
};

// Admin APIs
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (userId, status) => api.put(`/admin/users/${userId}`, { status }),
  getApiLogs: (params) => api.get('/admin/logs', { params }),
  getVillageMaster: (params) => api.get('/admin/villages', { params }),
};

export default api;