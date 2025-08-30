import API from './api';

export const getComments = (eventId) => API.get(`/events/${eventId}/comments`);
export const addComment = (eventId, text, token) =>
  API.post(`/events/${eventId}/comments`, { text }, { headers: { Authorization: `Bearer ${token}` } });
export const deleteComment = (commentId, token) =>
  API.delete(`/comments/${commentId}`, { headers: { Authorization: `Bearer ${token}` } });
export const upvoteComment = (commentId, token) =>
  API.post(`/comments/${commentId}/upvote`, {}, { headers: { Authorization: `Bearer ${token}` } });
export const addReply = (commentId, text, token) =>
  API.post(`/comments/${commentId}/replies`, { text }, { headers: { Authorization: `Bearer ${token}` } });
export const deleteReply = (commentId, replyId, token) =>
  API.delete(`/comments/${commentId}/replies/${replyId}`, { headers: { Authorization: `Bearer ${token}` } });
export const upvoteReply = (commentId, replyId, token) =>
  API.post(`/comments/${commentId}/replies/${replyId}/upvote`, {}, { headers: { Authorization: `Bearer ${token}` } });
