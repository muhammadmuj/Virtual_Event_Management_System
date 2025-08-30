import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getUsers, getEvents, deleteUser, deleteEvent, banUser } from '../../services/admin';

const AdminDashboard = () => {
  const { user, token } = useAuth();
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') {
      setError('Access denied. Admin only.');
      return;
    }
    fetchData();
  }, [user, token]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, eventsRes] = await Promise.all([
        getUsers(token),
        getEvents(token)
      ]);
      setUsers(usersRes.data);
      setEvents(eventsRes.data);
    } catch (err) {
      setError('Failed to load admin data');
    }
    setLoading(false);
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await deleteUser(userId, token);
      setUsers(users.filter(u => u._id !== userId));
    } catch (err) {
      setError('Failed to delete user');
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(eventId, token);
      setEvents(events.filter(e => e._id !== eventId));
    } catch (err) {
      setError('Failed to delete event');
    }
  };

  const handleBanUser = async (userId) => {
    if (!window.confirm('Are you sure you want to ban this user?')) return;
    try {
      await banUser(userId, token);
      setUsers(users.map(u => u._id === userId ? { ...u, role: 'banned' } : u));
    } catch (err) {
      setError('Failed to ban user');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Access Denied</h2>
        <p>You need admin privileges to access this page.</p>
        <p>Current user role: {user?.role || 'Not logged in'}</p>
      </div>
    );
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading admin dashboard...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Admin Dashboard</h1>
      
      {/* Debug Info */}
      <div style={{ 
        background: '#f0f9ff', 
        border: '1px solid #0ea5e9', 
        borderRadius: '8px', 
        padding: '1rem', 
        marginBottom: '2rem' 
      }}>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#0c4a6e' }}>Debug Information</h3>
        <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>
          <strong>Current User:</strong> {user?.name} ({user?.email})
        </p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>
          <strong>User Role:</strong> {user?.role}
        </p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>
          <strong>Total Users:</strong> {users.length}
        </p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>
          <strong>Total Events:</strong> {events.length}
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button
          onClick={() => setActiveTab('users')}
          style={{
            padding: '0.5rem 1rem',
            background: activeTab === 'users' ? '#3b82f6' : '#e5e7eb',
            color: activeTab === 'users' ? 'white' : 'black',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Users ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('events')}
          style={{
            padding: '0.5rem 1rem',
            background: activeTab === 'events' ? '#3b82f6' : '#e5e7eb',
            color: activeTab === 'events' ? 'white' : 'black',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Events ({events.length})
        </button>
      </div>

      {activeTab === 'users' && (
        <div>
          <h2>User Management</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px #eee' }}>
              <thead>
                <tr style={{ background: '#f3f4f6' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Role</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Joined</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(userItem => (
                  <tr key={userItem._id} style={{ borderTop: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px' }}>
                      {userItem.name}
                      {userItem._id === user._id && (
                        <span style={{ 
                          marginLeft: '8px', 
                          fontSize: '12px', 
                          background: '#10b981', 
                          color: 'white', 
                          padding: '2px 6px', 
                          borderRadius: '4px' 
                        }}>
                          You
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '12px' }}>{userItem.email}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        background: userItem.role === 'admin' ? '#fef3c7' : userItem.role === 'banned' ? '#fee2e2' : '#dbeafe',
                        color: userItem.role === 'admin' ? '#92400e' : userItem.role === 'banned' ? '#dc2626' : '#1e40af'
                      }}>
                        {userItem.role}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>{new Date(userItem.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: '12px' }}>
                      {userItem.role === 'admin' ? (
                        <span style={{ color: '#6b7280', fontSize: '12px' }}>
                          Admin users cannot be modified
                        </span>
                      ) : (
                        <>
                          <button
                            onClick={() => handleBanUser(userItem._id)}
                            style={{
                              padding: '4px 8px',
                              marginRight: '4px',
                              background: '#f59e0b',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px'
                            }}
                          >
                            Ban
                          </button>
                          <button
                            onClick={() => handleDeleteUser(userItem._id)}
                            style={{
                              padding: '4px 8px',
                              background: '#dc2626',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px'
                            }}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'events' && (
        <div>
          <h2>Event Management</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px #eee' }}>
              <thead>
                <tr style={{ background: '#f3f4f6' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Title</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Organizer</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Attendees</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map(event => (
                  <tr key={event._id} style={{ borderTop: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px' }}>{event.title}</td>
                    <td style={{ padding: '12px' }}>{event.organizer?.name || 'Unknown'}</td>
                    <td style={{ padding: '12px' }}>{new Date(event.date).toLocaleString()}</td>
                    <td style={{ padding: '12px' }}>{event.attendees?.length || 0}</td>
                    <td style={{ padding: '12px' }}>
                      <button
                        onClick={() => handleDeleteEvent(event._id)}
                        style={{
                          padding: '4px 8px',
                          background: '#dc2626',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
