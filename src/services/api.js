import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor: inject token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('qmd_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('qmd_token');
      localStorage.removeItem('qmd_user');
      if (!window.location.pathname.startsWith('/login') && !window.location.pathname.startsWith('/auth')) {
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
  updatePassword: (data) => api.put('/auth/password', data),
};

// Verses
export const versesAPI = {
  getToday: () => api.get('/verses/today'),
  getAll: () => api.get('/verses'),
  create: (data) => api.post('/verses', data),
  update: (id, data) => api.put(`/verses/${id}`, data),
  remove: (id) => api.delete(`/verses/${id}`),
};

// Pastoral
export const pastoralAPI = {
  getAll: (params) => api.get('/pastoral', { params }),
  getLatest: () => api.get('/pastoral/latest'),
  create: (data) => api.post('/pastoral', data),
  update: (id, data) => api.put(`/pastoral/${id}`, data),
  remove: (id) => api.delete(`/pastoral/${id}`),
};

// Devotionals
export const devotionalsAPI = {
  getAll: (params) => api.get('/devotionals', { params }),
  getById: (id) => api.get(`/devotionals/${id}`),
  getThemes: () => api.get('/devotionals/themes'),
  create: (data) => api.post('/devotionals', data),
  update: (id, data) => api.put(`/devotionals/${id}`, data),
  remove: (id) => api.delete(`/devotionals/${id}`),
};

// Prayers
export const prayersAPI = {
  getAll: (params) => api.get('/prayers', { params }),
  getMine: () => api.get('/prayers/mine'),
  getAdmin: (params) => api.get('/prayers/admin', { params }),
  create: (data) => api.post('/prayers', data),
  intercede: (id) => api.post(`/prayers/${id}/intercede`),
  markAnswered: (id) => api.patch(`/prayers/${id}/answered`),
};

// Messages
export const messagesAPI = {
  getMine: () => api.get('/messages/mine'),
  getLeadership: (params) => api.get('/messages/leadership', { params }),
  create: (data) => api.post('/messages', data),
  reply: (id, data) => api.post(`/messages/${id}/reply`, data),
  updateStatus: (id, status) => api.patch(`/messages/${id}/status`, { status }),
};

// Testimonies
export const testimoniesAPI = {
  getAll: (params) => api.get('/testimonies', { params }),
  getAdmin: (params) => api.get('/testimonies/admin', { params }),
  create: (data) => api.post('/testimonies', data),
  approve: (id) => api.patch(`/testimonies/${id}/approve`),
  reject: (id) => api.delete(`/testimonies/${id}`),
};

// Events
export const eventsAPI = {
  getUpcoming: (params) => api.get('/events/upcoming', { params }),
  getAll: (params) => api.get('/events', { params }),
  getById: (id) => api.get(`/events/${id}`),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  remove: (id) => api.delete(`/events/${id}`),
  confirm: (id) => api.post(`/events/${id}/confirm`),
};

// Sermons
export const sermonsAPI = {
  getAll: (params) => api.get('/sermons', { params }),
  getById: (id) => api.get(`/sermons/${id}`),
  getLive: () => api.get('/sermons/live'),
  getCategories: () => api.get('/sermons/categories'),
  create: (data) => api.post('/sermons', data),
  update: (id, data) => api.put(`/sermons/${id}`, data),
  remove: (id) => api.delete(`/sermons/${id}`),
};

// Announcements
export const announcementsAPI = {
  getActive: () => api.get('/announcements'),
  getAll: (params) => api.get('/announcements/all', { params }),
  create: (data) => api.post('/announcements', data),
  update: (id, data) => api.put(`/announcements/${id}`, data),
  remove: (id) => api.delete(`/announcements/${id}`),
};

// Users
export const usersAPI = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  updateProfile: (id, data) => api.put(`/users/${id}`, data),
  updateRole: (id, role) => api.patch(`/users/${id}/role`, { role }),
  toggleActive: (id) => api.patch(`/users/${id}/toggle`),
  getStats: () => api.get('/users/stats'),
};

// Admin
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (data) => api.put('/admin/settings', data),
};

export default api;
