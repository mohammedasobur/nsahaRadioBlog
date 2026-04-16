import axios from 'axios';
const axiosInstance = axios.create({ baseURL: (import.meta as any).env.VITE_API_URL || 'http://localhost:5000/api', withCredentials: true });
axiosInstance.interceptors.request.use(c => { const t = localStorage.getItem('accessToken'); if (t) c.headers.Authorization = `Bearer ${t}`; return c; });
axiosInstance.interceptors.response.use(
  (r) => r,
  (err) => {
    if (axios.isAxiosError(err) && err.response?.status === 401) {
      const url = err.config?.url ?? '';
      if (url.includes('/auth/login') || url.includes('/auth/register')) {
        return Promise.reject(err);
      }
      localStorage.removeItem('accessToken');
      const path = window.location.pathname;
      const isPublic =
        path === '/' ||
        path.startsWith('/article/') ||
        path.startsWith('/category/') ||
        path === '/about' ||
        path === '/contact';
      if (!isPublic && path !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(err);
  }
);
export default axiosInstance;
