import API from './api';

export const getEvents = () => API.get('/events');
export const getEventById = (id) => API.get(`/events/${id}`);
export const createEvent = (data, token) =>
  API.post('/events', data, { headers: { Authorization: `Bearer ${token}` } });
export const updateEvent = (id, data, token) =>
  API.put(`/events/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const deleteEvent = (id, token) =>
  API.delete(`/events/${id}`, { headers: { Authorization: `Bearer ${token}` } });
export const rsvpEvent = (id, token) =>
  API.post(`/events/${id}/rsvp`, {}, { headers: { Authorization: `Bearer ${token}` } });
export const unRsvpEvent = (id, token) =>
  API.post(`/events/${id}/unrsvp`, {}, { headers: { Authorization: `Bearer ${token}` } }); 