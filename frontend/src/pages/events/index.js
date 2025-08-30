import React, { useState } from 'react';
import { useEvent } from '../../contexts/EventContext';
import { Link } from 'react-router-dom';
import EventCard from '../../components/events/EventCard';
import './Events.css';

const Events = () => {
  const { events, loading, error } = useEvent();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const filteredEvents = events.filter(event =>
    (category === 'All' || event.category === category) &&
    (event.title.toLowerCase().includes(search.toLowerCase()) ||
      (event.description && event.description.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="events-bg events-page">
      <div className="container">
        <div className="page-header">
          <div className="page-header-content">
            <h1 className="page-title">Browse Events</h1>
            <p className="page-subtitle">Discover and join upcoming virtual events</p>
          </div>
          <div className="page-header-actions">
            <Link to="/events/create" className="btn btn-primary">Create Event</Link>
          </div>
        </div>
        <div className="events-filters">
          <div className="search-container">
            <input
              className="search-input"
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-container">
            <select
              className="filter-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Tech">Tech</option>
              <option value="Workshop">Workshop</option>
              <option value="Networking">Networking</option>
              <option value="Social">Social</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        <div className="events-content">
          {loading ? (
            <div className="events-loading"><p>Loading events...</p></div>
          ) : error ? (
            <div className="events-error"><h2>Error</h2><p>{error}</p></div>
          ) : filteredEvents.length === 0 ? (
            <div className="empty-events">
              <div className="empty-events-icon">📅</div>
              <div className="empty-events-title">No events found</div>
              <div className="empty-events-description">Try a different search or create a new event.</div>
              <div className="empty-events-actions">
                <Link to="/events/create" className="btn btn-primary">Create Event</Link>
              </div>
            </div>
          ) : (
            <div className="events-grid">
              {filteredEvents.map(event => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events; 