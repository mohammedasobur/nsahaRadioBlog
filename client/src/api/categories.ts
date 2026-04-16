import axiosInstance from './axiosInstance';

export const getCategories = () =>
  axiosInstance.get('/categories').then(res => res.data);

export const getCategoryWithPosts = (slug: string, page: number = 1) =>
  axiosInstance.get(`/categories/${slug}`, { params: { page } }).then(res => res.data);

export const createCategory = (data: any) =>
  axiosInstance.post('/categories', data).then(res => res.data);

export const updateCategory = (id: string, data: any) =>
  axiosInstance.put(`/categories/${id}`, data).then(res => res.data);

export const deleteCategory = (id: string) =>
  axiosInstance.delete(`/categories/${id}`).then(res => res.data);
