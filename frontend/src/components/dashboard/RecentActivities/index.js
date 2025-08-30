import React from 'react';
import { Link } from 'react-router-dom';
import './RecentActivities.css';

const RecentActivities = () => {
  // Mock data for recent activities
  const activities = [
    {
      id: 1,
      type: 'event_joined',
      title: 'Joined Tech Conference 2024',
      description: 'You joined the virtual event',
      time: '2 hours ago',
      icon: '🎯'
    },
    {
      id: 2,
      type: 'event_created',
      title: 'Created Startup Networking Event',
      description: 'Your event was successfully created',
      time: '1 day ago',
      icon: '➕'
    },
    {
      id: 3,
      type: 'virtual_session',
      title: 'Attended Virtual Workshop',
      description: 'You participated in a virtual session',
      time: '2 days ago',
      icon: '💻'
    },
    {
      id: 4,
      type: 'profile_updated',
      title: 'Updated Profile',
      description: 'Your profile information was updated',
      time: '3 days ago',
      icon: '👤'
    }
  ];

  const getActivityColor = (type) => {
    switch (type) {
      case 'event_joined':
        return 'success';
      case 'event_created':
        return 'primary';
      case 'virtual_session':
        return 'info';
      case 'profile_updated':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="recent-activities">
      {activities.length > 0 ? (
        <div className="activities-list">
          {activities.map(activity => (
            <div key={activity.id} className="activity-item">
              <div className={`activity-icon activity-icon-${getActivityColor(activity.type)}`}>
                <span className="activity-icon-text">{activity.icon}</span>
              </div>
              <div className="activity-content">
                <h4 className="activity-title">{activity.title}</h4>
                <p className="activity-description">{activity.description}</p>
                <span className="activity-time">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-activities">
          <div className="empty-activities-icon">📊</div>
          <h3 className="empty-activities-title">No recent activities</h3>
          <p className="empty-activities-description">
            Your recent activities will appear here
          </p>
        </div>
      )}
      
      <div className="activities-footer">
        <Link to="/activities" className="activities-link">
          View All Activities
        </Link>
      </div>
    </div>
  );
};

export default RecentActivities; 