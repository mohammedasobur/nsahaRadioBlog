import axiosInstance from './axiosInstance';

export const getUsers = (params: any = {}) =>
  axiosInstance.get('/users', { params }).then(res => res.data);

export const getUserById = (id: string) =>
  axiosInstance.get(`/users/${id}`).then(res => res.data);

export const updateUserRole = (id: string, role: string) =>
  axiosInstance.patch(`/users/${id}/role`, { role }).then(res => res.data);

export const updateUserStatus = (id: string, status: string) =>
  axiosInstance.patch(`/users/${id}/status`, { status }).then(res => res.data);

export const deleteUser = (id: string) =>
  axiosInstance.delete(`/users/${id}`).then(res => res.data);
