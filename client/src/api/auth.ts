import axiosInstance from './axiosInstance';

export const login = (email: string, password: string) =>
  axiosInstance.post('/auth/login', { email, password }).then(res => ({
    accessToken: res.data.accessToken,
    user: res.data.data?.user,
  }));

export const register = (data: any) =>
  axiosInstance.post('/auth/register', data).then(res => res.data);

export const logout = () =>
  axiosInstance.post('/auth/logout').then(res => res.data);

export const getMe = () =>
  axiosInstance.get('/auth/me').then(res => res.data.data?.user);

export const refreshToken = () =>
  axiosInstance.post('/auth/refresh').then(res => res.data);

export const updateMe = (data: any) =>
  axiosInstance.patch('/auth/me', data).then(res => res.data);

export const forgotPassword = (email: string) =>
  axiosInstance.post('/auth/forgot-password', { email }).then(res => res.data);

export const resetPassword = (token: string, password: string) =>
  axiosInstance.patch(`/auth/reset-password/${token}`, { password }).then(res => res.data);
