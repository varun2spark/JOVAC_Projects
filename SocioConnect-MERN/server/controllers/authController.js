const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || 'socioconnect_super_secret_jwt_key_2026';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id }, secret, { expiresIn });
};

const formatUserPayload = (user) => ({
  _id: user._id,
  name: user.name,
  username: user.username,
  email: user.email,
  bio: user.bio,
  location: user.location,
  website: user.website,
  avatar: user.avatar,
  coverColor: user.coverColor,
  followers: user.followers,
  following: user.following,
  createdAt: user.createdAt,
});

/**
 * POST /api/auth/register
 */
const register = async (req, res, next) => {
  try {
    const { name, username, email, password, bio } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: 'Please provide name, username, email, and password' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });

    if (existingUser) {
      const conflictField = existingUser.email === normalizedEmail ? 'Email' : 'Username';
      return res.status(409).json({ message: `${conflictField} is already registered` });
    }

    const user = await User.create({
      name: name.trim(),
      username: normalizedUsername,
      email: normalizedEmail,
      password,
      ...(bio ? { bio: bio.trim() } : {}),
    });

    return res.status(201).json({
      token: generateToken(user._id),
      user: formatUserPayload(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { identifier, email, password } = req.body;
    const loginKey = (identifier || email || '').trim().toLowerCase();

    if (!loginKey || !password) {
      return res.status(400).json({ message: 'Please provide email/username and password' });
    }

    const user = await User.findOne({
      $or: [{ email: loginKey }, { username: loginKey }],
    }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    return res.status(200).json({
      token: generateToken(user._id),
      user: formatUserPayload(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/me
 */
const getMe = async (req, res) => {
  return res.status(200).json({ user: formatUserPayload(req.user) });
};

module.exports = { register, login, getMe };
