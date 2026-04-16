import axiosInstance from './axiosInstance';

export const getComments = (postId: string) =>
  axiosInstance.get(`/comments/post/${postId}`).then(res => res.data);

export const createComment = (postId: string, data: any) =>
  axiosInstance.post(`/comments/post/${postId}`, data).then(res => res.data);

export const likeComment = (id: string) =>
  axiosInstance.patch(`/comments/${id}/like`).then(res => res.data);

export const deleteComment = (id: string) =>
  axiosInstance.delete(`/comments/${id}`).then(res => res.data);

export const updateCommentStatus = (id: string, status: string) =>
  axiosInstance.patch(`/comments/${id}/status`, { status }).then(res => res.data);

export const getAllComments = (params: any = {}) =>
  axiosInstance.get('/comments', { params }).then(res => res.data);
