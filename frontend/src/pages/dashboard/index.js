import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useEvents } from '../../hooks/useEvents';
import StatsCard from '../../components/dashboard/StatsCard';
import RecentActivities from '../../components/dashboard/RecentActivities';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const { events, loading, error } = useEvents();

  useEffect(() => {
    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      window.location.href = '/login';
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }

  const upcomingEvents = events.filter(event => 
    new Date(event.date) > new Date()
  ).slice(0, 3);

  const totalEvents = events.length;
  const attendedEvents = events.filter(event => 
    event.status === 'completed'
  ).length;
  const upcomingEventsCount = upcomingEvents.length;

  const rsvpedEvents = events.filter(event => event.attendees && event.attendees.includes(user?.id || user?._id));
  const upcomingRsvpedEvents = rsvpedEvents.filter(event => new Date(event.date) > new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));

  const stats = [
    {
      title: 'Total Events',
      value: totalEvents,
      icon: '📅',
      color: 'primary',
      link: '/events'
    },
    {
      title: 'Upcoming Events',
      value: upcomingEventsCount,
      icon: '🚀',
      color: 'success',
      link: '/events'
    },
    {
      title: 'Events Attended',
      value: attendedEvents,
      icon: '✅',
      color: 'info',
      link: '/events'
    },
    {
      title: 'Virtual Sessions',
      value: events.filter(e => e.location === 'Virtual').length,
      icon: '💻',
      color: 'warning',
      link: '/virtual/lobby'
    }
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h2>Error loading dashboard</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-bg">
      <div className="dashboard-content">
        {/* RSVP Reminder Banner */}
        {upcomingRsvpedEvents.length > 0 && (
          <div style={{ background: '#e0f2fe', borderRadius: 8, padding: '1rem 1.5rem', marginBottom: 24, boxShadow: '0 2px 8px #e0e7ef' }}>
            <strong>Upcoming Events You've RSVPed To:</strong>
            <ul style={{ margin: '0.5rem 0 0 1.2rem' }}>
              {upcomingRsvpedEvents.slice(0, 3).map(event => (
                <li key={event._id}>
                  <span style={{ fontWeight: 500 }}>{event.title}</span> &mdash; {new Date(event.date).toLocaleString()} (<a href={`/events/${event._id}`}>View</a>)
                </li>
              ))}
            </ul>
          </div>
        )}
        {/* Welcome Section */}
        <div className="dashboard-header">
          <div className="dashboard-welcome">
            <h1 className="dashboard-title">
              Welcome back, {user?.name || 'User'}! 👋
            </h1>
            <p className="dashboard-subtitle">
              Here's what's happening with your virtual events
            </p>
          </div>
          <div className="dashboard-actions">
            <Link to="/events/create" className="btn btn-primary">
              Create Event
            </Link>
            <Link to="/events" className="btn btn-outline">
              Browse Events
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          <div className="grid grid-cols-1 grid-cols-2 grid-cols-4">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-content">
          <div className="dashboard-grid">
            {/* Upcoming Events */}
            <div className="dashboard-section">
              <div className="section-header">
                <h2 className="section-title">Upcoming Events</h2>
                <Link to="/events" className="section-link">
                  View All
                </Link>
              </div>
              
              {upcomingEvents.length > 0 ? (
                <div className="events-list">
                  {upcomingEvents.map(event => (
                    <div key={event.id} className="event-card">
                      <div className="event-card-header">
                        <h3 className="event-title">{event.title}</h3>
                        <span className={`badge badge-${event.status === 'upcoming' ? 'primary' : 'success'}`}>
                          {event.status}
                        </span>
                      </div>
                      <p className="event-description">{event.description}</p>
                      <div className="event-meta">
                        <span className="event-date">
                          📅 {new Date(event.date).toLocaleDateString()}
                        </span>
                        <span className="event-time">
                          🕐 {event.time}
                        </span>
                        <span className="event-location">
                          📍 {event.location}
                        </span>
                      </div>
                      <div className="event-actions">
                        <Link to={`/events/${event.id}`} className="btn btn-sm btn-primary">
                          View Details
                        </Link>
                        {event.location === 'Virtual' && (
                          <Link to={`/virtual/lobby?event=${event.id}`} className="btn btn-sm btn-outline">
                            Join Event
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-state-icon">📅</div>
                  <h3 className="empty-state-title">No upcoming events</h3>
                  <p className="empty-state-description">
                    You don't have any upcoming events. Create one or browse available events.
                  </p>
                  <div className="empty-state-actions">
                    <Link to="/events/create" className="btn btn-primary">
                      Create Event
                    </Link>
                    <Link to="/events" className="btn btn-outline">
                      Browse Events
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Recent Activities */}
            <div className="dashboard-section">
              <div className="section-header">
                <h2 className="section-title">Recent Activities</h2>
              </div>
              <RecentActivities />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-quick-actions">
          <h2 className="section-title">Quick Actions</h2>
          <div className="quick-actions-grid">
            <Link to="/events/create" className="quick-action-card">
              <div className="quick-action-icon">➕</div>
              <h3>Create Event</h3>
              <p>Start a new virtual event</p>
            </Link>
            <Link to="/virtual/lobby" className="quick-action-card">
              <div className="quick-action-icon">🎥</div>
              <h3>Join Virtual Event</h3>
              <p>Enter a virtual event lobby</p>
            </Link>
            <Link to="/events" className="quick-action-card">
              <div className="quick-action-icon">🔍</div>
              <h3>Browse Events</h3>
              <p>Discover upcoming events</p>
            </Link>
            <Link to="/dashboard/settings" className="quick-action-card">
              <div className="quick-action-icon">⚙️</div>
              <h3>Settings</h3>
              <p>Manage your account</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 