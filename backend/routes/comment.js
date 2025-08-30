const express = require('express');
const router = express.Router({ mergeParams: true });
const auth = require('../middleware/auth');
const {
  getComments,
  addComment,
  deleteComment,
  upvoteComment,
  addReply,
  deleteReply,
  upvoteReply,
} = require('../controllers/commentController');

router.get('/:eventId/comments', getComments);
router.post('/:eventId/comments', auth, addComment);
router.delete('/comments/:commentId', auth, deleteComment);
router.post('/comments/:commentId/upvote', auth, upvoteComment);
router.post('/comments/:commentId/replies', auth, addReply);
router.delete('/comments/:commentId/replies/:replyId', auth, deleteReply);
router.post('/comments/:commentId/replies/:replyId/upvote', auth, upvoteReply);

module.exports = router;
