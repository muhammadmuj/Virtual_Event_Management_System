const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  rsvpEvent,
  unRsvpEvent,
} = require('../controllers/eventController');

// Public: Get all events
router.get('/', getEvents);
// Public: Get event by ID
router.get('/:id', getEventById);
// Protected: Create event
router.post('/', auth, createEvent);
// Protected: Update event
router.put('/:id', auth, updateEvent);
// Protected: Delete event
router.delete('/:id', auth, deleteEvent);
// RSVP to event
router.post('/:id/rsvp', auth, rsvpEvent);
// Un-RSVP from event
router.post('/:id/unrsvp', auth, unRsvpEvent);

module.exports = router;