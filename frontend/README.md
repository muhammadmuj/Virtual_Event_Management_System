# Virtual Events Frontend

A modern React application for managing and participating in virtual events. Built with React, Redux, and modern web technologies.

## Features

- **User Authentication**: Secure login and registration system
- **Event Management**: Create, edit, and manage virtual events
- **Virtual Event Platform**: Join virtual events with video, chat, and breakout rooms
- **Dashboard**: Comprehensive overview of events and activities
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Features**: Live chat, video conferencing, and real-time updates

## Tech Stack

- **React 18**: Modern React with hooks and functional components
- **Redux**: State management with Redux Toolkit
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication
- **Socket.io**: Real-time communication
- **Styled Components**: CSS-in-JS styling
- **React Hook Form**: Form handling and validation
- **React Query**: Server state management
- **Framer Motion**: Animations and transitions

## Project Structure

```
frontend/
├── public/                 # Static files
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── common/         # Common components (Header, Footer, etc.)
│   │   ├── auth/          # Authentication components
│   │   ├── events/        # Event-related components
│   │   ├── dashboard/     # Dashboard components
│   │   └── virtual/       # Virtual event components
│   ├── pages/             # Page components
│   │   ├── auth/          # Authentication pages
│   │   ├── dashboard/     # Dashboard pages
│   │   ├── events/        # Event pages
│   │   └── virtual/       # Virtual event pages
│   ├── store/             # Redux store configuration
│   │   ├── actions/       # Redux actions
│   │   └── reducers/      # Redux reducers
│   ├── services/          # API services
│   ├── utils/             # Utility functions
│   ├── hooks/             # Custom React hooks
│   ├── contexts/          # React contexts
│   └── styles/            # Global styles
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd virtual-event/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`.

### Available Scripts

- `npm start`: Start the development server
- `npm build`: Build the application for production
- `npm test`: Run tests
- `npm eject`: Eject from Create React App (not recommended)

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_SOCKET_URL=http://localhost:3001
REACT_APP_ENVIRONMENT=development
REACT_APP_VERSION=1.0.0
```

## Key Features

### Authentication
- User registration and login
- JWT token-based authentication
- Protected routes
- User profile management

### Event Management
- Create and edit events
- Event categories and tags
- Event scheduling and reminders
- Attendee management

### Virtual Events
- Video conferencing integration
- Real-time chat
- Breakout rooms
- Screen sharing
- Recording capabilities

### Dashboard
- Event statistics
- Recent activities
- Quick actions
- Personalized recommendations

## Component Architecture

### Common Components
- `Header`: Navigation and user menu
- `Footer`: Site footer with links
- `Modal`: Reusable modal component
- `Loader`: Loading spinner component

### Event Components
- `EventCard`: Individual event display
- `EventList`: List of events with filtering
- `EventForm`: Create/edit event form
- `CalendarView`: Calendar-based event view

### Virtual Event Components
- `VideoPlayer`: Video conferencing interface
- `ChatWidget`: Real-time chat component
- `BreakoutRooms`: Breakout room management

## State Management

The application uses Redux for global state management:

- **Auth State**: User authentication and profile
- **Event State**: Events, attendees, and event management
- **UI State**: Loading states, modals, and UI interactions

## API Integration

The application communicates with a backend API through:

- **REST API**: CRUD operations for events and users
- **WebSocket**: Real-time features like chat and video
- **File Upload**: Event images and documents

## Styling

The application uses a combination of:

- **Global CSS**: Base styles and utilities
- **Component CSS**: Scoped component styles
- **CSS Variables**: Theme colors and spacing
- **Responsive Design**: Mobile-first approach

## Testing

Run tests with:
```bash
npm test
```

The application includes:
- Unit tests for components
- Integration tests for features
- E2E tests for critical user flows

## Deployment

### Production Build
```bash
npm run build
```

### Deployment Options
- **Netlify**: Static site hosting
- **Vercel**: React application hosting
- **AWS S3**: Static file hosting
- **Docker**: Containerized deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## Roadmap

- [ ] Advanced video features
- [ ] Mobile app
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Advanced security features 