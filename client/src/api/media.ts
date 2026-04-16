import axiosInstance from './axiosInstance';

export const uploadFile = (formData: FormData, onProgress?: (p: number) => void) =>
  axiosInstance.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        onProgress(Math.round((progressEvent.loaded * 100) / progressEvent.total));
      }
    }
  }).then(res => res.data);

export const getMedia = (params: any = {}) =>
  axiosInstance.get('/media', { params }).then(res => res.data);

export const updateMedia = (id: string, data: any) =>
  axiosInstance.patch(`/media/${id}`, data).then(res => res.data);

export const deleteMedia = (id: string) =>
  axiosInstance.delete(`/media/${id}`).then(res => res.data);
