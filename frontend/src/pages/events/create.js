import React, { useState } from 'react';
import { useEvent } from '../../contexts/EventContext';
import './CreateEvent.css';

const CreateEvent = () => {
  const { createEvent, loading } = useEvent();
  const [form, setForm] = useState({ title: '', description: '', date: '', location: '', category: 'Other' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await createEvent(form);
    setForm({ title: '', description: '', date: '', location: '', category: 'Other' });
    alert('Event created!');
  };

  return (
    <div className="create-event-bg">
      <div className="create-event-container">
        <div className="create-event-card">
          <h2 className="create-event-title">Create New Event</h2>
          <p className="create-event-subtitle">Fill in the details below to host your virtual event.</p>
          <form className="create-event-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Event Title"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Event Description"
                rows={3}
              />
            </div>
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                style={{ padding: '0.7em 1em', borderRadius: 8, border: '1.5px solid #e0e0e0', background: '#fafbfc', fontSize: '1rem' }}
              >
                <option value="Tech">Tech</option>
                <option value="Workshop">Workshop</option>
                <option value="Networking">Networking</option>
                <option value="Social">Social</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date & Time</label>
                <input
                  type="datetime-local"
                  id="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="location">Location</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Virtual, Zoom, etc."
                />
              </div>
            </div>
            <button className="create-event-btn" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Event'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;