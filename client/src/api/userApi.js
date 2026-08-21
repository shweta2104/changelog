import api from './axiosInstance';

export const subscribeNewsletterApi = async (email) => {
  const response = await api.post('/users/subscribe', { email });
  return response.data;
};

export const markChangelogViewedApi = async () => {
  const response = await api.patch('/users/viewed-changelog');
  return response.data;
};