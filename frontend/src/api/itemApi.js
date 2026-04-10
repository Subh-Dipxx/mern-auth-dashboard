import axiosInstance from './axios';

export const itemAPI = {
  getItems: () => axiosInstance.get('/items'),
  getItem: (id) => axiosInstance.get(`/items/${id}`),
  createItem: (data) => axiosInstance.post('/items', data),
  updateItem: (id, data) => axiosInstance.put(`/items/${id}`, data),
  deleteItem: (id) => axiosInstance.delete(`/items/${id}`),
  getStats: () => axiosInstance.get('/items/stats')
};
