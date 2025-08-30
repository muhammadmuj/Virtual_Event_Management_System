// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    PROFILE: '/auth/profile',
    PASSWORD: '/auth/password',
  },
  EVENTS: {
    BASE: '/events',
    MY_EVENTS: '/events/my-events',
  },
  VIRTUAL: {
    LOBBY: '/virtual/lobby',
    AUDITORIUM: '/virtual/auditorium',
    NETWORKING: '/virtual/networking',
  },
};

// Event Status
export const EVENT_STATUS = {
  UPCOMING: 'upcoming',
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  ORGANIZER: 'organizer',
  ATTENDEE: 'attendee',
  SPEAKER: 'speaker',
};

// Virtual Event Types
export const VIRTUAL_EVENT_TYPES = {
  CONFERENCE: 'conference',
  WORKSHOP: 'workshop',
  NETWORKING: 'networking',
  WEBINAR: 'webinar',
  PANEL: 'panel',
};

// Chat Message Types
export const MESSAGE_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  FILE: 'file',
  SYSTEM: 'system',
};

// Breakout Room Settings
export const BREAKOUT_SETTINGS = {
  MAX_PARTICIPANTS: 8,
  MIN_PARTICIPANTS: 2,
  DEFAULT_DURATION: 15, // minutes
};

// Video Quality Settings
export const VIDEO_QUALITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Theme Colors
export const THEME_COLORS = {
  PRIMARY: '#3B82F6',
  SECONDARY: '#6B7280',
  SUCCESS: '#10B981',
  WARNING: '#F59E0B',
  ERROR: '#EF4444',
  INFO: '#06B6D4',
};

// Responsive Breakpoints
export const BREAKPOINTS = {
  MOBILE: '480px',
  TABLET: '768px',
  DESKTOP: '1024px',
  LARGE: '1200px',
};

// Animation Durations
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 50,
};

// File Upload Limits
export const FILE_LIMITS = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
};

// Socket Events
export const SOCKET_EVENTS = {
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',
  MESSAGE: 'message',
  USER_JOINED: 'user_joined',
  USER_LEFT: 'user_left',
  TYPING: 'typing',
  STOP_TYPING: 'stop_typing',
}; 