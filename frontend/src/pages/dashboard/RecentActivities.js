import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getRecentActivities } from '../../services/activity';

const RecentActivities = () => {
  const { token } = useAuth();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const { data } = await getRecentActivities(token);
        setActivities(data);
      } catch (err) {
        setError('Failed to load activities');
      }
      setLoading(false);
    };
    fetchActivities();
  }, [token]);

  if (loading) return <div>Loading activities...</div>;
  if (error) return <div style={{color: 'red'}}>{error}</div>;

  return (
    <div>
      <h3>Recent Activities</h3>
      <ul>
        {activities.map(act => (
          <li key={act._id}>
            {act.user?.name} {act.action} {act.event?.title && `- ${act.event.title}`} ({new Date(act.timestamp).toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivities;
