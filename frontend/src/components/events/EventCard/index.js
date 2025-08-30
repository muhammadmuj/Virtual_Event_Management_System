import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'primary';
      case 'ongoing':
        return 'success';
      case 'completed':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'upcoming':
        return 'Upcoming';
      case 'ongoing':
        return 'Live Now';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  };

  return (
    <div className="event-card">
      <div className="event-card-header">
        <div className="event-card-badge">
          <span className={`badge badge-${getStatusColor(event.status)}`}>
            {getStatusText(event.status)}
          </span>
        </div>
        <div className="event-card-location">
          <span className="event-location-icon">
            {event.location === 'Virtual' ? '💻' : '📍'}
          </span>
          <span className="event-location-text">{event.location}</span>
        </div>
      </div>

      <div className="event-card-content">
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-description">{event.description}</p>
        
        <div className="event-card-meta">
          <div className="event-meta-item">
            <span className="event-meta-icon">📅</span>
            <span className="event-meta-text">{formatDate(event.date)}</span>
          </div>
          <div className="event-meta-item">
            <span className="event-meta-icon">🕐</span>
            <span className="event-meta-text">{event.time}</span>
          </div>
          <div className="event-meta-item">
            <span className="event-meta-icon">👥</span>
            <span className="event-meta-text">{event.attendees} attendees</span>
          </div>
        </div>
      </div>

      <div className="event-card-actions">
        <Link to={`/events/${event._id}`} className="btn btn-sm btn-primary">
          View Details
        </Link>
        {event.location === 'Virtual' && event.status === 'upcoming' && (
          <Link to={`/virtual/lobby?event=${event._id}`} className="btn btn-sm btn-outline">
            Join Event
          </Link>
        )}
        {event.status === 'ongoing' && (
          <Link to={`/virtual/auditorium?event=${event._id}`} className="btn btn-sm btn-success">
            Join Live
          </Link>
        )}
      </div>
    </div>
  );
};

export default EventCard; 