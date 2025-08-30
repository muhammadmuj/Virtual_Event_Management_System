import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEvents';
import { useAuth } from '../../contexts/AuthContext';
import {
  getComments,
  addComment,
  deleteComment,
  upvoteComment,
  addReply,
  deleteReply,
  upvoteReply,
} from '../../services/comments';
import './EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const { events } = useEvents();
  const { user, token, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const event = events.find(e => String(e._id || e.id) === String(id));

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [replyTexts, setReplyTexts] = useState({});
  const [loadingComments, setLoadingComments] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComments = async () => {
      setLoadingComments(true);
      try {
        const { data } = await getComments(id);
        setComments(data);
      } catch (err) {
        setError('Failed to load comments');
      }
      setLoadingComments(false);
    };
    fetchComments();
  }, [id]);

  const handleAddComment = async e => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      await addComment(id, commentText, token);
      setCommentText('');
      const { data } = await getComments(id);
      setComments(data);
    } catch (err) {
      setError('Failed to add comment');
    }
  };

  const handleDeleteComment = async commentId => {
    try {
      await deleteComment(commentId, token);
      setComments(comments.filter(c => c._id !== commentId));
    } catch (err) {
      setError('Failed to delete comment');
    }
  };

  const handleUpvoteComment = async commentId => {
    try {
      await upvoteComment(commentId, token);
      const { data } = await getComments(id);
      setComments(data);
    } catch (err) {}
  };

  const handleAddReply = async (commentId) => {
    const replyText = replyTexts[commentId];
    if (!replyText || !replyText.trim()) return;
    try {
      await addReply(commentId, replyText, token);
      setReplyTexts({ ...replyTexts, [commentId]: '' });
      const { data } = await getComments(id);
      setComments(data);
    } catch (err) {}
  };

  const handleDeleteReply = async (commentId, replyId) => {
    try {
      await deleteReply(commentId, replyId, token);
      const { data } = await getComments(id);
      setComments(data);
    } catch (err) {}
  };

  const handleUpvoteReply = async (commentId, replyId) => {
    try {
      await upvoteReply(commentId, replyId, token);
      const { data } = await getComments(id);
      setComments(data);
    } catch (err) {}
  };

  const handleReplyTextChange = (commentId, text) => {
    setReplyTexts({ ...replyTexts, [commentId]: text });
  };

  if (!event) {
    return (
      <div className="event-details-bg">
        <div className="event-details-container">
          <div className="event-details-card">
            <h2>Event Not Found</h2>
            <p>The event you are looking for does not exist.</p>
            <button className="btn btn-primary" onClick={() => navigate('/events')}>Back to Events</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="event-details-bg">
      <div className="event-details-container">
        <div className="event-details-card">
          <h2 className="event-details-title">{event.title}</h2>
          <div className="event-details-meta">
            <span className="event-details-date">📅 {event.date}</span>
            <span className="event-details-time">⏰ {event.time}</span>
            <span className="event-details-location">📍 {event.location}</span>
          </div>
          <p className="event-details-description">{event.description}</p>
          <div className="event-details-extra">
            <span className="event-details-attendees">👥 {event.attendees?.length || 0} Attendees</span>
            <span className={`event-details-status status-${event.status}`}>{event.status}</span>
          </div>
          <button className="btn btn-outline" onClick={() => navigate('/events')}>Back to Events</button>
        </div>
        {/* Comments/Q&A Section */}
        <div className="event-comments-section" style={{ marginTop: 32, background: '#f9fafb', borderRadius: 8, padding: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Comments & Q&A</h3>
          {isAuthenticated ? (
            <form onSubmit={handleAddComment} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input
                type="text"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Ask a question or leave a comment..."
                style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
              />
              <button type="submit" className="btn btn-primary">Post</button>
            </form>
          ) : (
            <div style={{ marginBottom: 16, color: '#888' }}>Sign in to post a comment.</div>
          )}
          {loadingComments ? (
            <div>Loading comments...</div>
          ) : error ? (
            <div style={{ color: 'red' }}>{error}</div>
          ) : comments.length === 0 ? (
            <div>No comments yet. Be the first to ask a question!</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {comments.map(comment => (
                <div key={comment._id} style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 1px 4px #eee' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <img src={comment.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.user.name)}`} alt="avatar" style={{ width: 32, height: 32, borderRadius: '50%' }} />
                    <strong>{comment.user.name}</strong>
                    <span style={{ color: '#888', fontSize: 12, marginLeft: 8 }}>{new Date(comment.createdAt).toLocaleString()}</span>
                  </div>
                  <div style={{ margin: '8px 0' }}>{comment.text}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <button className="btn btn-sm btn-outline" onClick={() => handleUpvoteComment(comment._id)}>
                      👍 {comment.upvotes.length}
                    </button>
                    {user && comment.user._id === (user.id || user._id) && (
                      <button className="btn btn-sm btn-danger" onClick={() => handleDeleteComment(comment._id)}>Delete</button>
                    )}
                  </div>
                  {/* Replies */}
                  <div style={{ marginLeft: 32, marginTop: 8 }}>
                    {comment.replies.map(reply => (
                      <div key={reply._id} style={{ background: '#f3f4f6', borderRadius: 6, padding: 8, marginBottom: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <img src={reply.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(reply.user.name)}`} alt="avatar" style={{ width: 24, height: 24, borderRadius: '50%' }} />
                          <strong>{reply.user.name}</strong>
                          <span style={{ color: '#888', fontSize: 11, marginLeft: 8 }}>{new Date(reply.createdAt).toLocaleString()}</span>
                        </div>
                        <div style={{ margin: '4px 0' }}>{reply.text}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <button className="btn btn-xs btn-outline" onClick={() => handleUpvoteReply(comment._id, reply._id)}>
                            👍 {reply.upvotes.length}
                          </button>
                          {user && reply.user._id === (user.id || user._id) && (
                            <button className="btn btn-xs btn-danger" onClick={() => handleDeleteReply(comment._id, reply._id)}>Delete</button>
                          )}
                        </div>
                      </div>
                    ))}
                    {isAuthenticated && (
                      <form onSubmit={e => { e.preventDefault(); handleAddReply(comment._id); }} style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                        <input
                          type="text"
                          value={replyTexts[comment._id] || ''}
                          onChange={e => handleReplyTextChange(comment._id, e.target.value)}
                          placeholder="Reply..."
                          style={{ flex: 1, padding: 6, borderRadius: 6, border: '1px solid #ccc', fontSize: 13 }}
                        />
                        <button type="submit" className="btn btn-xs btn-primary">Reply</button>
                      </form>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetails;