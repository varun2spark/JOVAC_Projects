const mongoose = require('mongoose');
const Post = require('../models/Post');

const populatePostQuery = (query) =>
  query
    .populate('author', '_id name username avatar')
    .populate('comments.user', '_id name username avatar');

/**
 * POST /api/posts
 */
const createPost = async (req, res, next) => {
  try {
    const { caption, image } = req.body;

    if (!caption || !caption.trim()) {
      return res.status(400).json({ message: 'Post caption is required' });
    }

    const post = await Post.create({
      author: req.user._id,
      caption: caption.trim(),
      image: typeof image === 'string' ? image.trim() : '',
    });

    const populated = await populatePostQuery(Post.findById(post._id));
    return res.status(201).json({ post: populated });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/posts/feed
 * Returns posts by the logged-in user and users they follow.
 */
const getFeedPosts = async (req, res, next) => {
  try {
    const feedAuthorIds = [req.user._id, ...(req.user.following || [])];

    const posts = await populatePostQuery(
      Post.find({ author: { $in: feedAuthorIds } }).sort({ createdAt: -1 }).limit(50)
    );

    return res.status(200).json({ posts });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/posts/explore
 * Returns all recent posts across the platform.
 */
const getExplorePosts = async (req, res, next) => {
  try {
    const posts = await populatePostQuery(Post.find({}).sort({ createdAt: -1 }).limit(50));
    return res.status(200).json({ posts });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/posts/user/:userId
 */
const getUserPosts = async (req, res, next) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const posts = await populatePostQuery(
      Post.find({ author: userId }).sort({ createdAt: -1 })
    );

    return res.status(200).json({ posts });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/posts/:id/like
 */
const toggleLike = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user._id.toString();
    const hasLiked = post.likes.some((likeId) => likeId.toString() === userId);

    if (hasLiked) {
      post.likes = post.likes.filter((likeId) => likeId.toString() !== userId);
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();
    const populated = await populatePostQuery(Post.findById(post._id));

    return res.status(200).json({ post: populated });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/posts/:id/comments
 */
const addComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID' });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.comments.push({
      user: req.user._id,
      text: text.trim(),
    });

    await post.save();
    const populated = await populatePostQuery(Post.findById(post._id));

    return res.status(201).json({ post: populated });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/posts/:id/comments/:commentId
 */
const deleteComment = async (req, res, next) => {
  try {
    const { id, commentId } = req.params;

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = post.comments.id(commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    const userId = req.user._id.toString();
    const isCommentOwner = comment.user.toString() === userId;
    const isPostOwner = post.author.toString() === userId;

    if (!isCommentOwner && !isPostOwner) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    comment.deleteOne();
    await post.save();

    const populated = await populatePostQuery(Post.findById(post._id));
    return res.status(200).json({ post: populated });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/posts/:id
 */
const deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    return res.status(200).json({ message: 'Post deleted', postId: id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  getFeedPosts,
  getExplorePosts,
  getUserPosts,
  toggleLike,
  addComment,
  deleteComment,
  deletePost,
};
