const express = require('express');
const {
  createPost,
  getFeedPosts,
  getExplorePosts,
  getUserPosts,
  toggleLike,
  addComment,
  deleteComment,
  deletePost,
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, createPost);
router.get('/feed', protect, getFeedPosts);
router.get('/explore', protect, getExplorePosts);
router.get('/user/:userId', protect, getUserPosts);
router.put('/:id/like', protect, toggleLike);
router.post('/:id/comments', protect, addComment);
router.delete('/:id/comments/:commentId', protect, deleteComment);
router.delete('/:id', protect, deletePost);

module.exports = router;
