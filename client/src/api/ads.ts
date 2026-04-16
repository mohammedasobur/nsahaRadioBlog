import axiosInstance from './axiosInstance';

export const getActiveAds = (position: string) =>
  axiosInstance.get('/ads/active', { params: { position } }).then(res => res.data);

export const getAllAds = () =>
  axiosInstance.get('/ads').then(res => res.data);

export const createAd = (data: any) =>
  axiosInstance.post('/ads', data).then(res => res.data);

export const updateAd = (id: string, data: any) =>
  axiosInstance.put(`/ads/${id}`, data).then(res => res.data);

export const deleteAd = (id: string) =>
  axiosInstance.delete(`/ads/${id}`).then(res => res.data);

export const trackImpression = (id: string) =>
  axiosInstance.patch(`/ads/${id}/impression`).then(res => res.data);

export const trackClick = (id: string) =>
  axiosInstance.patch(`/ads/${id}/click`).then(res => res.data);
