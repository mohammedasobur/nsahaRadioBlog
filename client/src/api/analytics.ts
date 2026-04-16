import axiosInstance from './axiosInstance';

export const getDashboardStats = () =>
  axiosInstance.get('/analytics/dashboard').then(res => res.data);

export const getTrafficData = (period: number = 7) =>
  axiosInstance.get('/analytics/traffic', { params: { period } }).then(res => res.data);

export const getCategoryStats = () =>
  axiosInstance.get('/analytics/categories').then(res => res.data);

export const getTopPosts = () =>
  axiosInstance.get('/analytics/top-posts').then(res => res.data);

export const getRecentActivity = () =>
  axiosInstance.get('/analytics/recent-activity').then(res => res.data);
