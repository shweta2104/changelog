import api from './axiosInstance';

export const getChangelogs = async (params = {}) => {
  const response = await api.get('/changelog', { params });
  return response.data;
};

export const getChangelogBySlug = async (slug) => {
  const response = await api.get(`/changelog/${slug}`);
  return response.data;
};

export const createChangelog = async (data) => {
  const response = await api.post('/changelog', data);
  return response.data;
};

export const updateChangelog = async (id, data) => {
  const response = await api.put(`/changelog/${id}`, data);
  return response.data;
};

export const deleteChangelog = async (id) => {
  const response = await api.delete(`/changelog/${id}`);
  return response.data;
};