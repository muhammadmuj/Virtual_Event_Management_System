const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const {
  getAllUsers,
  getAllEvents,
  deleteUser,
  deleteEvent,
  banUser,
} = require('../controllers/adminController');

// All routes require authentication and admin role
router.use(auth, admin);

router.get('/users', getAllUsers);
router.get('/events', getAllEvents);
router.delete('/users/:userId', deleteUser);
router.delete('/events/:eventId', deleteEvent);
router.put('/users/:userId/ban', banUser);

module.exports = router;
