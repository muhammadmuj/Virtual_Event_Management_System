import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';

const VirtualLobby = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [attendees, setAttendees] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const eventId = searchParams.get('event');

  useEffect(() => {
    // Simulate loading event data
    setTimeout(() => {
      setEvent({
        id: eventId,
        title: 'Virtual Tech Conference 2024',
        description: 'Join us for an exciting virtual tech conference featuring industry leaders and innovative discussions.',
        date: new Date().toLocaleString(),
        location: 'Virtual',
        attendees: 45,
        status: 'upcoming'
      });
      setAttendees([
        { id: 1, name: 'Alice Johnson', avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson' },
        { id: 2, name: 'Bob Smith', avatar: 'https://ui-avatars.com/api/?name=Bob+Smith' },
        { id: 3, name: 'Carol Davis', avatar: 'https://ui-avatars.com/api/?name=Carol+Davis' },
        { id: 4, name: 'David Wilson', avatar: 'https://ui-avatars.com/api/?name=David+Wilson' },
        { id: 5, name: 'Eva Brown', avatar: 'https://ui-avatars.com/api/?name=Eva+Brown' },
      ]);
      setChatMessages([
        { id: 1, user: 'Alice Johnson', message: 'Hello everyone! Excited to be here!', time: '2 min ago' },
        { id: 2, user: 'Bob Smith', message: 'Looking forward to the presentations!', time: '1 min ago' },
        { id: 3, user: 'Carol Davis', message: 'Great to see familiar faces!', time: '30 sec ago' },
      ]);
      setLoading(false);
    }, 1000);
  }, [eventId]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const message = {
      id: Date.now(),
      user: user?.name || 'You',
      message: newMessage,
      time: 'Just now'
    };
    setChatMessages([...chatMessages, message]);
    setNewMessage('');
  };

  const joinAuditorium = () => {
    navigate(`/virtual/auditorium?event=${eventId}`);
  };

  const joinNetworking = () => {
    navigate(`/virtual/networking?event=${eventId}`);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎥</div>
        <h2>Loading Virtual Lobby...</h2>
        <p>Preparing your virtual event experience</p>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
    }}>
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 300px',
        gap: '2rem',
        height: 'calc(100vh - 4rem)'
      }}>
        
        {/* Main Content Area */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          
          {/* Event Header */}
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h1 style={{ color: '#333', marginBottom: '0.5rem' }}>🎥 Virtual Lobby</h1>
            <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>{event?.title}</h2>
            <p style={{ color: '#666', marginBottom: '1rem' }}>{event?.description}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: '#888' }}>
              <span>📅 {event?.date}</span>
              <span>👥 {event?.attendees} attendees</span>
              <span>📍 {event?.location}</span>
            </div>
          </div>

          {/* Virtual Spaces */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '12px',
              padding: '2rem',
              textAlign: 'center',
              color: 'white',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }} onClick={joinAuditorium}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎭</div>
              <h3>Main Auditorium</h3>
              <p>Join the main presentation and keynote speeches</p>
            </div>
            
            <div style={{ 
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              borderRadius: '12px',
              padding: '2rem',
              textAlign: 'center',
              color: 'white',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }} onClick={joinNetworking}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
              <h3>Networking Room</h3>
              <p>Connect with other attendees and speakers</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ 
            background: '#f8f9fa', 
            borderRadius: '8px', 
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>Quick Actions</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button style={{
                padding: '0.75rem 1.5rem',
                background: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }} onClick={joinAuditorium}>
                🎭 Join Auditorium
              </button>
              <button style={{
                padding: '0.75rem 1.5rem',
                background: '#17a2b8',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }} onClick={joinNetworking}>
                🤝 Join Networking
              </button>
              <button style={{
                padding: '0.75rem 1.5rem',
                background: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }} onClick={() => navigate('/events')}>
                📋 Back to Events
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          
          {/* Attendees */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>👥 Attendees ({attendees.length})</h3>
            <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
              {attendees.map(attendee => (
                <div key={attendee.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  padding: '0.5rem',
                  borderRadius: '6px',
                  background: '#f8f9fa',
                  marginBottom: '0.5rem'
                }}>
                  <img 
                    src={attendee.avatar} 
                    alt={attendee.name}
                    style={{ width: '32px', height: '32px', borderRadius: '50%' }}
                  />
                  <span style={{ fontSize: '0.9rem' }}>{attendee.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>💬 Lobby Chat</h3>
            
            {/* Chat Messages */}
            <div style={{ 
              flex: 1, 
              background: '#f8f9fa', 
              borderRadius: '6px', 
              padding: '1rem',
              marginBottom: '1rem',
              overflowY: 'auto',
              maxHeight: '300px'
            }}>
              {chatMessages.map(msg => (
                <div key={msg.id} style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <strong style={{ fontSize: '0.9rem' }}>{msg.user}</strong>
                    <span style={{ fontSize: '0.8rem', color: '#666' }}>{msg.time}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '0.9rem'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '0.5rem 1rem',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualLobby;