import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({ baseURL: BASE, timeout: 15000 });

api.interceptors.response.use(r => r, err => {
  console.error('API error:', err.response?.data || err.message);
  return Promise.reject(err);
});

// ─── Properties ───────────────────────────────────────────────────────────────
export const propertyApi = {
  search:      (params) => api.get('/properties', { params }).then(r => r.data.data),
  getFeatured: ()       => api.get('/properties/featured').then(r => r.data.data),
  getBySlug:   (slug)   => api.get(`/properties/slug/${slug}`).then(r => r.data.data),
  getById:     (id)     => api.get(`/properties/${id}`).then(r => r.data.data),
  getByAgent:  (id, p)  => api.get(`/properties/agent/${id}`, { params: p }).then(r => r.data.data),
};

// ─── Agents ───────────────────────────────────────────────────────────────────
export const agentApi = {
  getAll:     ()     => api.get('/agents').then(r => r.data.data),
  getFeatured:()     => api.get('/agents/featured').then(r => r.data.data),
  getBySlug:  (slug) => api.get(`/agents/slug/${slug}`).then(r => r.data.data),
  getById:    (id)   => api.get(`/agents/${id}`).then(r => r.data.data),
};

// ─── Enquiries ────────────────────────────────────────────────────────────────
export const enquiryApi = {
  submit: (data) => api.post('/enquiries', data).then(r => r.data),
};

// ─── Saved ────────────────────────────────────────────────────────────────────
export const savedApi = {
  getAll:  (sid)       => api.get(`/saved/${sid}`).then(r => r.data.data),
  toggle:  (sid, pid)  => api.post('/saved/toggle', { sessionId: sid, propertyId: pid }).then(r => r.data.data),
  isSaved: (sid, pid)  => api.get(`/saved/check/${sid}/${pid}`).then(r => r.data.data),
};

// ─── Stats ────────────────────────────────────────────────────────────────────
export const statsApi = {
  get: () => api.get('/stats').then(r => r.data.data),
};

export default api;
