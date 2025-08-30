import API from './api';

export const getProfile = (token) =>
  API.get('/user/profile', { headers: { Authorization: `Bearer ${token}` } });

export const updateProfile = (data, token) =>
  API.put('/user/profile', data, { headers: { Authorization: `Bearer ${token}` } });
