import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// Idea APIs
export const getAllIdeas = () => API.get('/ideas');
export const getMyIdeas = () => API.get('/ideas/my');
export const addIdea = (data) => API.post('/ideas/add', data);
export const updateIdea = (id, data) => API.put(`/ideas/update/${id}`, data);
export const deleteIdea = (id) => API.delete(`/ideas/delete/${id}`);
export const likeIdea = (id) => API.post(`/ideas/like/${id}`);
export const commentIdea = (id, data) => API.post(`/ideas/comment/${id}`, data);

export default API;
