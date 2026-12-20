import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1', withCredentials: true, headers: { 'Content-Type': 'application/json' } });
let csrfToken = '';
export async function refreshCsrf() {
  const { data } = await api.get('/auth/csrf');
  csrfToken = data.csrfToken;
  return csrfToken;
}
api.interceptors.request.use(async config => {
  if (!['get','head','options'].includes((config.method || 'get').toLowerCase())) {
    if (!csrfToken) await refreshCsrf();
    config.headers['X-CSRF-Token'] = csrfToken;
  }
  return config;
});
export default api;
