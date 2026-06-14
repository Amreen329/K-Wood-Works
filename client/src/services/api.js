import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

export const getProjects = (params) => api.get('/projects', { params });
export const getProject = (id) => api.get(`/projects/${id}`);
export const getSimilarProjects = (id) => api.get(`/projects/${id}/similar`);
export const createProject = (data) =>
  api.post('/projects', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateProject = (id, data) =>
  api.put(`/projects/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteProject = (id) => api.delete(`/projects/${id}`);

export const getCategories = () => api.get('/categories');
export const createCategory = (data) =>
  api.post('/categories', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateCategory = (id, data) =>
  api.put(`/categories/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

export const submitContact = (data) => api.post('/contact', data);
export const getEnquiries = () => api.get('/contact');
export const updateEnquiry = (id, status) => api.patch(`/contact/${id}`, { status });
export const deleteEnquiry = (id) => api.delete(`/contact/${id}`);

export const login = (credentials) => api.post('/auth/login', credentials);
export const getMe = () => api.get('/auth/me');
export const getAnalytics = () => api.get('/analytics');
export const getConfig = () => api.get('/config');
