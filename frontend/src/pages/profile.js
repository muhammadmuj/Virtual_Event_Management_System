import React, { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../services/user';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { token, user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', avatar: '' });
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const { data } = await getProfile(token);
        setProfile(data);
        setForm({ name: data.name, email: data.email, avatar: data.avatar || '' });
      } catch (err) {
        console.error('Profile fetch error:', err);
        setMessage('Failed to load profile');
      }
      setLoading(false);
    };
    
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
      setMessage('Not authenticated');
    }
  }, [token]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(form, token);
      setMessage('Profile updated successfully!');
      setEditMode(false);
      // Refresh profile data
      const { data } = await getProfile(token);
      setProfile(data);
    } catch (err) {
      console.error('Profile update error:', err);
      setMessage('Update failed: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div>Loading profile...</div>
    </div>
  );
  
  if (!profile && message) return (
    <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>
      {message}
    </div>
  );

  return (
    <div className="profile-page" style={{ 
      maxWidth: 480, 
      margin: '2rem auto', 
      background: '#fff', 
      borderRadius: 12, 
      boxShadow: '0 2px 8px #eee', 
      padding: 32 
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24 }}>My Profile</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <img
          src={form.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=667eea&color=fff`}
          alt="avatar"
          style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', marginBottom: 12 }}
        />
        {!editMode && (
          <button 
            onClick={() => setEditMode(true)} 
            style={{ 
              marginBottom: 8,
              padding: '8px 16px',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Edit Profile
          </button>
        )}
      </div>
      
      {editMode ? (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <label>
            Name
            <input 
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              required 
              style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc' }} 
            />
          </label>
          <label>
            Email
            <input 
              name="email" 
              value={form.email} 
              onChange={handleChange} 
              required 
              style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc' }} 
            />
          </label>
          <label>
            Avatar URL
            <input 
              name="avatar" 
              value={form.avatar} 
              onChange={handleChange} 
              placeholder="https://example.com/avatar.jpg"
              style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc' }} 
            />
          </label>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button 
              type="submit" 
              disabled={loading}
              style={{ 
                flex: 1,
                padding: '8px 16px',
                background: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button 
              type="button" 
              onClick={() => setEditMode(false)}
              style={{ 
                flex: 1,
                padding: '8px 16px',
                background: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: 8 }}><strong>Name:</strong> {profile?.name}</div>
          <div style={{ marginBottom: 8 }}><strong>Email:</strong> {profile?.email}</div>
          <div style={{ marginBottom: 8 }}>
            <strong>Role:</strong> 
            <span style={{ 
              marginLeft: 8,
              padding: '2px 8px',
              borderRadius: '12px',
              fontSize: '12px',
              background: profile?.role === 'admin' ? '#fef3c7' : '#dbeafe',
              color: profile?.role === 'admin' ? '#92400e' : '#1e40af'
            }}>
              {profile?.role || 'user'}
            </span>
          </div>
          <div style={{ marginBottom: 8 }}>
            <strong>Avatar:</strong> {profile?.avatar ? (
              <a href={profile.avatar} target="_blank" rel="noopener noreferrer">View</a>
            ) : 'Not set'}
          </div>
        </div>
      )}
      
      {message && (
        <div style={{ 
          color: message.includes('successfully') ? '#22c55e' : '#ef4444', 
          marginTop: 16, 
          textAlign: 'center',
          padding: '8px',
          borderRadius: '6px',
          background: message.includes('successfully') ? '#f0fdf4' : '#fef2f2'
        }}>
          {message}
        </div>
      )}
      
      <button 
        onClick={handleLogout} 
        style={{ 
          marginTop: 24, 
          width: '100%',
          padding: '12px',
          background: '#dc2626',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
