import axiosInstance from './axiosInstance';

export const getPosts = (params: any = {}) =>
  axiosInstance.get('/posts', { params }).then(res => res.data);

export const getPostBySlug = (slug: string) =>
  axiosInstance.get(`/posts/${slug}`).then(res => res.data);

export const createPost = (data: any) =>
  axiosInstance.post('/posts', data).then(res => res.data);

export const updatePost = (id: string, data: any) =>
  axiosInstance.put(`/posts/${id}`, data).then(res => res.data);

export const deletePost = (id: string) =>
  axiosInstance.delete(`/posts/${id}`).then(res => res.data);

export const toggleFeatured = (id: string) =>
  axiosInstance.patch(`/posts/${id}/featured`).then(res => res.data);

export const changePostStatus = (id: string, status: string) =>
  axiosInstance.patch(`/posts/${id}/status`, { status }).then(res => res.data);

export const getRelatedPosts = (slug: string) =>
  axiosInstance.get(`/posts/related/${slug}`).then(res => res.data);

export const searchPosts = (query: string) =>
  axiosInstance.get('/posts/search', { params: { q: query } }).then(res => res.data);

export const getBreakingNews = () =>
  axiosInstance.get('/posts/breaking').then(res => res.data);
