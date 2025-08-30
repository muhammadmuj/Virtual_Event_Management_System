import API from './api';

export const getRecentActivities = (token) =>
  API.get('/activities', { headers: { Authorization: `Bearer ${token}` } });
