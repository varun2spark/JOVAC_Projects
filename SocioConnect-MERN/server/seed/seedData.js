const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const SAMPLE_USERS = [
  {
    name: 'Nikhil Baghel',
    username: 'nikhil_baghel',
    email: 'nikhil@socioconnect.dev',
    password: 'password123',
    bio: 'Backend Developer • Designing REST APIs, MongoDB schemas & JWT auth for SocioConnect.',
    location: 'CEA Department, India',
    website: 'https://github.com/socioconnect',
    coverColor: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
  },
  {
    name: 'Varun Pal',
    username: 'varun_pal',
    email: 'varun@socioconnect.dev',
    password: 'password123',
    bio: 'Frontend Developer • Crafting React, Redux Toolkit & Material-UI experiences.',
    location: 'CEA Department, India',
    website: 'https://mui.com',
    coverColor: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
  },
  {
    name: 'Satyesh Dwivedi',
    username: 'satyesh_dwivedi',
    email: 'satyesh@socioconnect.dev',
    password: 'password123',
    bio: 'Project Lead & QA • API validation, integration testing & project documentation.',
    location: 'CEA Department, India',
    website: 'https://react.dev',
    coverColor: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
  },
  {
    name: 'Ananya Sharma',
    username: 'ananya_codes',
    email: 'ananya@socioconnect.dev',
    password: 'password123',
    bio: 'Full-stack learner exploring Express.js, Mongoose aggregation, and clean UI design.',
    location: 'Bengaluru, India',
    website: '',
    coverColor: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  },
  {
    name: 'Rohan Verma',
    username: 'rohan_dev',
    email: 'rohan@socioconnect.dev',
    password: 'password123',
    bio: 'JavaScript enthusiast | Open-source contributor | Coffee & Clean Code.',
    location: 'New Delhi, India',
    website: '',
    coverColor: 'linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)',
  },
];

const ensureSeeded = async ({ forceReset = false } = {}) => {
  const existingCount = await User.countDocuments();
  if (existingCount > 0 && !forceReset) {
    return;
  }

  if (forceReset) {
    await Post.deleteMany({});
    await User.deleteMany({});
  }

  const createdUsers = [];
  for (const userData of SAMPLE_USERS) {
    const user = await User.create(userData);
    createdUsers.push(user);
  }

  const [nikhil, varun, satyesh, ananya, rohan] = createdUsers;

  // Establish initial follow network (leave ananya & rohan unfollowed by nikhil so Suggested Users is populated)
  nikhil.following.push(varun._id, satyesh._id);
  varun.followers.push(nikhil._id, satyesh._id);
  varun.following.push(nikhil._id, satyesh._id, ananya._id);
  satyesh.followers.push(nikhil._id, varun._id);
  satyesh.following.push(nikhil._id, varun._id, rohan._id);
  ananya.followers.push(varun._id);
  ananya.following.push(varun._id);
  rohan.followers.push(satyesh._id);
  rohan.following.push(satyesh._id);

  await Promise.all(createdUsers.map((u) => u.save()));

  const postsData = [
    {
      author: nikhil._id,
      caption:
        'Just shipped the SocioConnect REST API with Express.js, Mongoose schemas, and JWT Bearer authentication! Looking forward to integrating the React + Redux feed next. #MERN #SocioConnect',
      likes: [varun._id, satyesh._id, ananya._id],
      comments: [
        { user: varun._id, text: 'Awesome work Nikhil! The /api/posts/feed endpoint is super clean to consume.' },
        { user: satyesh._id, text: 'Verified all auth & post endpoints in testing — zero errors!' },
      ],
    },
    {
      author: varun._id,
      caption:
        'Designed the responsive 3-column SocioConnect layout using Material-UI and Redux Toolkit. Clean cards, instant like reactions, and smooth profile editing!',
      likes: [nikhil._id, satyesh._id],
      comments: [
        { user: nikhil._id, text: 'The UI looks super crisp! Love the Suggested Users sidebar.' },
      ],
    },
    {
      author: satyesh._id,
      caption:
        'Completed end-to-end validation for SocioConnect: Sign Up, Login, Create Post, Like/Unlike, Comments, Follow/Unfollow, and Profile Management. Ready for presentation to Dr. Praveen Mittal!',
      likes: [nikhil._id, varun._id, rohan._id],
      comments: [
        { user: rohan._id, text: 'Great project structure for learning full-stack MERN architecture!' },
      ],
    },
    {
      author: ananya._id,
      caption:
        'Exploring how MongoDB references (`ObjectId` + `.populate()`) make modeling followers, following, and nested post comments effortless.',
      likes: [varun._id],
      comments: [],
    },
    {
      author: rohan._id,
      caption:
        'Tip of the day: Always store JWTs safely, keep passwords hashed with bcryptjs (`select: false`), and validate requests on both client and server!',
      likes: [satyesh._id, ananya._id],
      comments: [
        { user: satyesh._id, text: '100% agree — security basics matter even in academic projects.' },
      ],
    },
  ];

  await Post.insertMany(postsData);
  console.log('Seeded SocioConnect database with sample users and posts.');
};

if (require.main === module) {
  const connectDB = require('../config/db');
  const forceReset = process.argv.includes('--reset');
  connectDB()
    .then(() => ensureSeeded({ forceReset }))
    .then(() => mongoose.connection.close())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { ensureSeeded };
