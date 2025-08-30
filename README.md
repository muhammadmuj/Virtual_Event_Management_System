# Virtual Event Management Platform

A full-stack web application for managing and participating in virtual events. Built with React frontend and Node.js backend, featuring real-time communication, user management, and comprehensive event organization tools.

## 🚀 Features

### Core Features
- **User Authentication & Authorization**: Secure login/registration with JWT tokens and role-based access control
- **Event Management**: Create, edit, delete, and manage virtual events with categories
- **RSVP System**: Users can RSVP to events and manage their attendance
- **Real-time Comments & Q&A**: Interactive commenting system for events with upvoting
- **Activity Logging**: Track user activities and event interactions
- **Admin Dashboard**: Comprehensive admin panel for user and event management

### Advanced Features
- **User Profiles**: Editable user profiles with avatar support
- **Event Categories & Search**: Organize events by categories with advanced filtering
- **Event Reminders**: UI banners for upcoming RSVPed events
- **Responsive Design**: Mobile-first approach with modern UI/UX
- **Role-based Access**: Admin and user roles with different permissions

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **React Router DOM** - Client-side routing and navigation
- **Context API** - State management with React Context
- **Axios** - HTTP client for API communication
- **CSS3** - Modern styling with responsive design
- **React Hook Form** - Form handling and validation

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing and security
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
virtual-event-management/
├── frontend/                 # React frontend application
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── common/      # Header, Footer, etc.
│   │   │   ├── dashboard/   # Dashboard components
│   │   │   └── events/      # Event-related components
│   │   ├── pages/           # Page components
│   │   │   ├── auth/        # Login, Register
│   │   │   ├── dashboard/   # User dashboard
│   │   │   ├── events/      # Event pages
│   │   │   ├── admin/       # Admin dashboard
│   │   │   └── profile/     # User profile
│   │   ├── contexts/        # React contexts
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks
│   │   └── styles/          # CSS files
│   └── package.json
├── backend/                  # Node.js backend application
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Authentication & admin middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── server.js            # Main server file
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd virtual-event-management
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**
   
   Create a `.env` file in the `backend` directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/virtual-events
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

   For MongoDB Atlas, use:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/virtual-events
   ```

5. **Database Setup**
   
   Start MongoDB locally:
   ```bash
   mongod
   ```
   
   Or use MongoDB Atlas cloud service.

6. **Create Admin User**
   ```bash
   cd backend
   node createAdmin.js
   ```
   
   This creates an admin user with:
   - Email: `admin@virtualevents.com`
   - Password: `admin123`

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on `http://localhost:3000`

## 🔐 Authentication

### User Roles
- **User**: Can create events, RSVP, comment, and manage profile
- **Admin**: Full access to admin dashboard, user management, and system settings

### API Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

## 📅 Event Management

### Event Features
- Create, edit, and delete events
- Event categories (Technology, Business, Education, etc.)
- RSVP functionality
- Event search and filtering
- Comments and Q&A system

### API Endpoints
- `GET /api/events` - Get all events
- `POST /api/events` - Create new event
- `GET /api/events/:id` - Get event details
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `POST /api/events/:id/rsvp` - RSVP to event
- `DELETE /api/events/:id/rsvp` - Cancel RSVP

## 💬 Comments & Q&A

### Features
- Add comments to events
- Reply to comments
- Upvote comments and replies
- Delete own comments
- Admin can delete any comment

### API Endpoints
- `GET /api/events/:eventId/comments` - Get event comments
- `POST /api/events/:eventId/comments` - Add comment
- `PUT /api/events/:eventId/comments/:commentId` - Edit comment
- `DELETE /api/events/:eventId/comments/:commentId` - Delete comment
- `POST /api/events/:eventId/comments/:commentId/upvote` - Upvote comment

## 👥 Admin Dashboard

### Admin Features
- View all users and events
- Delete users and events
- Ban/unban users
- System statistics
- User role management

### Access
- Navigate to `/admin` after logging in as admin
- Admin credentials: `admin@virtualevents.com` / `admin123`

## 🎨 UI Components

### Key Components
- **Header**: Navigation with user dropdown menu
- **EventCard**: Individual event display
- **Dashboard**: User overview with recent activities
- **AdminPanel**: Comprehensive admin interface
- **CommentSection**: Interactive commenting system

### Styling
- Modern, responsive design
- CSS Grid and Flexbox layouts
- Mobile-first approach
- Consistent color scheme and typography

## 🔧 Development

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend:**
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

### Code Quality
- ESLint configuration for code linting
- Consistent code formatting
- Error handling throughout the application
- Input validation and sanitization

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running locally or Atlas connection string is correct
   - Check network connectivity for Atlas

2. **Port Already in Use**
   - Change port in `.env` file
   - Kill processes using the port

3. **JWT Token Issues**
   - Clear browser localStorage
   - Check JWT_SECRET in environment variables

4. **Frontend Not Loading**
   - Verify backend is running on correct port
   - Check CORS configuration
   - Clear browser cache

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

## 🗺️ Roadmap

- [ ] Real-time video conferencing
- [ ] Push notifications
- [ ] Email reminders
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Mobile app
- [ ] Payment integration
- [ ] Advanced security features

---

**Built with ❤️ using modern web technologies**
