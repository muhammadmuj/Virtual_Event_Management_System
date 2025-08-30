import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard';
import Settings from './pages/dashboard/settings';
import Events from './pages/events';
import CreateEvent from './pages/events/create';
import EventDetail from './pages/events/[id]';
import ManageEvents from './pages/events/manage';
import VirtualLobby from './pages/virtual/lobby';
import VirtualAuditorium from './pages/virtual/auditorium';
import VirtualNetworking from './pages/virtual/networking';
import NotFound from './pages/404';
import RecentActivities from './pages/dashboard/RecentActivities';
import Profile from './pages/profile';
import AdminDashboard from './pages/admin';
import './styles/App.css';

function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <div className="App">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/settings" element={<Settings />} />
              <Route path="/dashboard/activities" element={<RecentActivities />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/create" element={<CreateEvent />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/events/manage" element={<ManageEvents />} />
              <Route path="/virtual/lobby" element={<VirtualLobby />} />
              <Route path="/virtual/auditorium" element={<VirtualAuditorium />} />
              <Route path="/virtual/networking" element={<VirtualNetworking />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/" element={<Dashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </EventProvider>
    </AuthProvider>
  );
}

export default App; 