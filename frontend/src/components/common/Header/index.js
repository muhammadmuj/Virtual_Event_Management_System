import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import './Header.css';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsUserDropdownOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  const closeUserDropdown = () => {
    setIsUserDropdownOpen(false);
  };

  const handleProfileClick = () => {
    navigate('/profile');
    closeUserDropdown();
  };

  const handleAdminClick = () => {
    navigate('/admin');
    closeUserDropdown();
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="header-brand">
            <Link to="/" className="header-logo">
              <span className="header-logo-text">Virtual Events</span>
            </Link>
          </div>

          <nav className={`header-nav ${isMobileMenuOpen ? 'header-nav-open' : ''}`}>
            <ul className="header-nav-list">
              <li className="header-nav-item">
                <Link 
                  to="/dashboard" 
                  className={`header-nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Dashboard
                </Link>
              </li>
              <li className="header-nav-item">
                <Link 
                  to="/events" 
                  className={`header-nav-link ${isActive('/events') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Events
                </Link>
              </li>
              {isAuthenticated && (
                <li className="header-nav-item">
                  <Link 
                    to="/events/create" 
                    className={`header-nav-link ${isActive('/events/create') ? 'active' : ''}`}
                    onClick={closeMobileMenu}
                  >
                    Create Event
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <div className="header-actions">
            {isAuthenticated ? (
              <div className="header-user-dropdown">
                <button 
                  className="header-user-trigger"
                  onClick={toggleUserDropdown}
                >
                  <div className="header-user-avatar">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} />
                    ) : (
                      <div className="header-user-avatar-placeholder">
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                    )}
                  </div>
                  <span className="header-user-name">{user?.name || 'User'}</span>
                  <span className="header-user-arrow">▼</span>
                </button>
                
                {isUserDropdownOpen && (
                  <div className="header-user-dropdown-menu">
                    <div className="header-user-dropdown-header">
                      <div className="header-user-dropdown-avatar">
                        {user?.avatar ? (
                          <img src={user.avatar} alt={user.name} />
                        ) : (
                          <div className="header-user-dropdown-avatar-placeholder">
                            {user?.name?.charAt(0) || 'U'}
                          </div>
                        )}
                      </div>
                      <div className="header-user-dropdown-info">
                        <span className="header-user-dropdown-name">{user?.name || 'User'}</span>
                        <span className="header-user-dropdown-email">{user?.email}</span>
                        {user?.role === 'admin' && (
                          <span className="header-user-dropdown-role">Administrator</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="header-user-dropdown-links">
                      <button 
                        className="header-user-dropdown-link"
                        onClick={handleProfileClick}
                      >
                        <span className="header-user-dropdown-icon">👤</span>
                        Profile
                      </button>
                      
                      {user?.role === 'admin' && (
                        <button 
                          className="header-user-dropdown-link"
                          onClick={handleAdminClick}
                        >
                          <span className="header-user-dropdown-icon">⚙️</span>
                          Admin Dashboard
                        </button>
                      )}
                      
                      <button 
                        className="header-user-dropdown-link header-user-dropdown-logout"
                        onClick={handleLogout}
                      >
                        <span className="header-user-dropdown-icon">🚪</span>
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="header-auth">
                <Link to="/login" className="btn btn-outline btn-sm">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Register
                </Link>
              </div>
            )}

            <button 
              className="header-mobile-toggle"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <span className="header-mobile-toggle-line"></span>
              <span className="header-mobile-toggle-line"></span>
              <span className="header-mobile-toggle-line"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 