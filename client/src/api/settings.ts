import axiosInstance from './axiosInstance';

export const getPublicSettings = () =>
  axiosInstance.get('/settings').then(res => res.data);

export const getAdminSettings = () =>
  axiosInstance.get('/settings/admin').then(res => res.data);

export const updateSettings = (data: any) =>
  axiosInstance.patch('/settings', data).then(res => res.data);
