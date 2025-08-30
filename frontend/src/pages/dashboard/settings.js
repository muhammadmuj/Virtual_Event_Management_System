import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import './Settings.css';

const Settings = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = () => setIsEditing(true);
  const handleCancel = () => {
    setFormData({ name: user?.name || '', email: user?.email || '' });
    setIsEditing(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      toast.success('Account details updated!');
      setIsEditing(false);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="settings-bg">
      <div className="settings-container">
        <div className="settings-card">
          <h2 className="settings-title">Account Settings</h2>
          <p className="settings-subtitle">Manage your account details and preferences.</p>
          <form className="settings-form" onSubmit={handleSave} autoComplete="off">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing || isLoading}
                className={!isEditing ? 'form-input-readonly' : ''}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing || isLoading}
                className={!isEditing ? 'form-input-readonly' : ''}
              />
            </div>
            <div className="settings-actions">
              {!isEditing ? (
                <button type="button" className="btn btn-primary" onClick={handleEdit}>
                  Edit
                </button>
              ) : (
                <>
                  <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={handleCancel} disabled={isLoading}>
                    Cancel
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;