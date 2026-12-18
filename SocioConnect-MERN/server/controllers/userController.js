const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');

const USER_PUBLIC_FIELDS = '_id name username bio location website avatar coverColor followers following createdAt';

/**
 * GET /api/users/suggested
 * Returns users that the current user does not follow yet.
 */
const getSuggestedUsers = async (req, res, next) => {
  try {
    const excludedIds = [req.user._id, ...(req.user.following || [])];

    const suggested = await User.find({ _id: { $nin: excludedIds } })
      .select(USER_PUBLIC_FIELDS)
      .sort({ createdAt: -1 })
      .limit(8);

    return res.status(200).json({ users: suggested });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/users/search?q=...
 */
const searchUsers = async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) {
      return res.status(200).json({ users: [] });
    }

    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const users = await User.find({
      $or: [{ name: regex }, { username: regex }],
    })
      .select(USER_PUBLIC_FIELDS)
      .limit(12);

    return res.status(200).json({ users });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/users/:idOrUsername
 * Fetches user profile with populated followers and following preview.
 */
const getUserProfile = async (req, res, next) => {
  try {
    const { idOrUsername } = req.params;
    const isObjectId = mongoose.Types.ObjectId.isValid(idOrUsername);

    const query = isObjectId
      ? { _id: idOrUsername }
      : { username: idOrUsername.toLowerCase() };

    const user = await User.findOne(query)
      .select(USER_PUBLIC_FIELDS)
      .populate('followers', '_id name username avatar bio')
      .populate('following', '_id name username avatar bio');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const postsCount = await Post.countDocuments({ author: user._id });

    return res.status(200).json({ user, postsCount });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/users/profile
 * Updates logged-in user's profile details.
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, location, website, avatar, coverColor } = req.body;

    const updates = {};
    if (typeof name === 'string' && name.trim()) updates.name = name.trim();
    if (typeof bio === 'string') updates.bio = bio.trim();
    if (typeof location === 'string') updates.location = location.trim();
    if (typeof website === 'string') updates.website = website.trim();
    if (typeof avatar === 'string') updates.avatar = avatar.trim();
    if (typeof coverColor === 'string' && coverColor.trim()) updates.coverColor = coverColor.trim();

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    return res.status(200).json({ user: updatedUser });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/users/:id/follow
 * Toggles follow/unfollow for a target user.
 */
const toggleFollow = async (req, res, next) => {
  try {
    const targetId = req.params.id;
    const currentUserId = req.user._id.toString();

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    if (targetId === currentUserId) {
      return res.status(400).json({ message: 'You cannot follow yourself' });
    }

    const targetUser = await User.findById(targetId).select('_id followers');
    if (!targetUser) {
      return res.status(404).json({ message: 'Target user not found' });
    }

    const alreadyFollowing = req.user.following.some((id) => id.toString() === targetId);

    if (alreadyFollowing) {
      await User.findByIdAndUpdate(currentUserId, { $pull: { following: targetId } });
      await User.findByIdAndUpdate(targetId, { $pull: { followers: currentUserId } });
    } else {
      await User.findByIdAndUpdate(currentUserId, { $addToSet: { following: targetId } });
      await User.findByIdAndUpdate(targetId, { $addToSet: { followers: currentUserId } });
    }

    const updatedCurrent = await User.findById(currentUserId).select('following');
    const updatedTarget = await User.findById(targetId)
      .select(USER_PUBLIC_FIELDS)
      .populate('followers', '_id name username avatar bio')
      .populate('following', '_id name username avatar bio');

    return res.status(200).json({
      isFollowing: !alreadyFollowing,
      currentFollowing: updatedCurrent.following,
      targetUser: updatedTarget,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSuggestedUsers,
  searchUsers,
  getUserProfile,
  updateProfile,
  toggleFollow,
};
