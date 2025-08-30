import API from './api';

export const getUsers = (token) =>
  API.get('/admin/users', { headers: { Authorization: `Bearer ${token}` } });
export const getEvents = (token) =>
  API.get('/admin/events', { headers: { Authorization: `Bearer ${token}` } });
export const deleteUser = (userId, token) =>
  API.delete(`/admin/users/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
export const deleteEvent = (eventId, token) =>
  API.delete(`/admin/events/${eventId}`, { headers: { Authorization: `Bearer ${token}` } });
export const banUser = (userId, token) =>
  API.put(`/admin/users/${userId}/ban`, {}, { headers: { Authorization: `Bearer ${token}` } });
