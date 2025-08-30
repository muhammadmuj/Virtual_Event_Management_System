import React from 'react';
import { Link } from 'react-router-dom';
import './StatsCard.css';

const StatsCard = ({ title, value, icon, color, link }) => {
  const cardContent = (
    <div className={`stats-card stats-card-${color}`}>
      <div className="stats-card-icon">
        <span className="stats-icon">{icon}</span>
      </div>
      <div className="stats-card-content">
        <h3 className="stats-title">{title}</h3>
        <p className="stats-value">{value}</p>
      </div>
    </div>
  );

  if (link) {
    return (
      <Link to={link} className="stats-card-link">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

export default StatsCard; 