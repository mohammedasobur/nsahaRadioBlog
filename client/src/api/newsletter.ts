import axiosInstance from './axiosInstance';

export const subscribe = (email: string) =>
  axiosInstance.post('/newsletter/subscribe', { email }).then(res => res.data);

export const getSubscribers = (params: any = {}) =>
  axiosInstance.get('/newsletter/subscribers', { params }).then(res => res.data);

export const exportSubscribersCSV = () =>
  axiosInstance.get('/newsletter/subscribers', { params: { export: 'csv' }, responseType: 'blob' }).then(res => res.data);

export const deleteSubscriber = (id: string) =>
  axiosInstance.delete(`/newsletter/subscribers/${id}`).then(res => res.data);

export const getCampaigns = () =>
  axiosInstance.get('/newsletter/campaigns').then(res => res.data);

export const createCampaign = (data: any) =>
  axiosInstance.post('/newsletter/campaigns', data).then(res => res.data);

export const updateCampaign = (id: string, data: any) =>
  axiosInstance.patch(`/newsletter/campaigns/${id}`, data).then(res => res.data);

export const sendCampaign = (id: string) =>
  axiosInstance.post(`/newsletter/campaigns/${id}/send`).then(res => res.data);

export const deleteCampaign = (id: string) =>
  axiosInstance.delete(`/newsletter/campaigns/${id}`).then(res => res.data);
