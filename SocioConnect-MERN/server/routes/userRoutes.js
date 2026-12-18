const express = require('express');
const {
  getSuggestedUsers,
  searchUsers,
  getUserProfile,
  updateProfile,
  toggleFollow,
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/suggested', protect, getSuggestedUsers);
router.get('/search', protect, searchUsers);
router.put('/profile', protect, updateProfile);
router.put('/:id/follow', protect, toggleFollow);
router.get('/:idOrUsername', protect, getUserProfile);

module.exports = router;
