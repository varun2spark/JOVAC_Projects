import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Collapse,
  Divider,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import {
  addCommentToPost,
  deleteCommentFromPost,
  deletePost,
  toggleLikePost,
} from '../../store/slices/postSlice';
import { toggleFollowUser } from '../../store/slices/userSlice';
import {
  formatRelativeTime,
  getAvatarColor,
  getInitials,
  isFollowingUser,
} from '../../utils/formatters';

const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const { user: currentUser } = useSelector((state) => state.auth);
  const { followLoadingIds } = useSelector((state) => state.users);

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  const author = post.author || {};
  const isOwnPost = currentUser?._id === author._id;
  const isLiked = post.likes?.some((id) => (id._id || id).toString() === currentUser?._id);
  const followingAuthor = isFollowingUser(currentUser, author._id);
  const followBusy = followLoadingIds.includes(author._id);

  const handleLike = () => {
    dispatch(toggleLikePost(post._id));
  };

  const handleDeletePost = () => {
    dispatch(deletePost(post._id));
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmittingComment(true);
    const res = await dispatch(addCommentToPost({ postId: post._id, text: commentText.trim() }));
    setSubmittingComment(false);
    if (addCommentToPost.fulfilled.match(res)) {
      setCommentText('');
      setShowComments(true);
    }
  };

  return (
    <Card sx={{ mb: 2.5 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Box
            component={RouterLink}
            to={`/profile/${author.username}`}
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
          >
            <Avatar
              src={author.avatar || undefined}
              sx={{
                width: 44,
                height: 44,
                bgcolor: getAvatarColor(author.username),
                fontWeight: 700,
              }}
            >
              {getInitials(author.name)}
            </Avatar>
            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={700}
                sx={{ '&:hover': { color: 'primary.main' } }}
              >
                {author.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                @{author.username} · {formatRelativeTime(post.createdAt)}
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1} alignItems="center">
            {!isOwnPost && author._id && (
              <Button
                size="small"
                variant={followingAuthor ? 'outlined' : 'text'}
                color={followingAuthor ? 'inherit' : 'primary'}
                disabled={followBusy}
                onClick={() => dispatch(toggleFollowUser(author._id))}
                sx={{ borderRadius: 99, px: 1.5 }}
              >
                {followingAuthor ? 'Following' : 'Follow'}
              </Button>
            )}

            {isOwnPost && (
              <Tooltip title="Delete post">
                <IconButton size="small" color="error" onClick={handleDeletePost}>
                  <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Box>

        <Typography
          variant="body1"
          sx={{ whiteSpace: 'pre-line', lineHeight: 1.6, mb: post.image ? 1.5 : 0.5 }}
        >
          {post.caption}
        </Typography>

        {post.image && (
          <Box sx={{ mt: 1.5, mb: 1 }}>
            <img src={post.image} alt="Post attachment" className="post-image-preview" />
          </Box>
        )}

        <Divider sx={{ my: 1.5 }} />

        <Stack direction="row" spacing={2} alignItems="center">
          <Button
            size="small"
            color={isLiked ? 'error' : 'inherit'}
            onClick={handleLike}
            startIcon={
              isLiked ? <FavoriteRoundedIcon color="error" /> : <FavoriteBorderRoundedIcon />
            }
            sx={{ borderRadius: 99, px: 1.5 }}
          >
            {post.likes?.length || 0} {post.likes?.length === 1 ? 'Like' : 'Likes'}
          </Button>

          <Button
            size="small"
            color={showComments ? 'primary' : 'inherit'}
            onClick={() => setShowComments((prev) => !prev)}
            startIcon={<ChatBubbleOutlineRoundedIcon />}
            sx={{ borderRadius: 99, px: 1.5 }}
          >
            {post.comments?.length || 0}{' '}
            {post.comments?.length === 1 ? 'Comment' : 'Comments'}
          </Button>
        </Stack>

        <Collapse in={showComments}>
          <Box sx={{ mt: 2 }}>
            <Box
              component="form"
              onSubmit={handleAddComment}
              sx={{ display: 'flex', gap: 1, mb: 2 }}
            >
              <TextField
                fullWidth
                size="small"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 99 } }}
              />
              <IconButton
                type="submit"
                color="primary"
                disabled={!commentText.trim() || submittingComment}
              >
                <SendRoundedIcon fontSize="small" />
              </IconButton>
            </Box>

            {post.comments?.length === 0 ? (
              <Typography variant="caption" color="text.secondary">
                No comments yet. Be the first to comment!
              </Typography>
            ) : (
              <Stack spacing={1.5}>
                {post.comments.map((comment) => {
                  const commenter = comment.user || {};
                  const canDeleteComment =
                    currentUser?._id === commenter._id || isOwnPost;

                  return (
                    <Box
                      key={comment._id}
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1.25,
                        p: 1.25,
                        borderRadius: 2.5,
                        bgcolor: 'background.default',
                      }}
                    >
                      <Avatar
                        component={RouterLink}
                        to={`/profile/${commenter.username}`}
                        src={commenter.avatar || undefined}
                        sx={{
                          width: 30,
                          height: 30,
                          bgcolor: getAvatarColor(commenter.username),
                          fontSize: '0.75rem',
                          fontWeight: 700,
                        }}
                      >
                        {getInitials(commenter.name)}
                      </Avatar>
                      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Stack direction="row" spacing={1} alignItems="baseline">
                          <Typography
                            component={RouterLink}
                            to={`/profile/${commenter.username}`}
                            variant="caption"
                            fontWeight={700}
                            sx={{ '&:hover': { color: 'primary.main' } }}
                          >
                            {commenter.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {formatRelativeTime(comment.createdAt)}
                          </Typography>
                        </Stack>
                        <Typography variant="body2" sx={{ mt: 0.25, wordBreak: 'break-word' }}>
                          {comment.text}
                        </Typography>
                      </Box>
                      {canDeleteComment && (
                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatch(
                              deleteCommentFromPost({
                                postId: post._id,
                                commentId: comment._id,
                              })
                            )
                          }
                        >
                          <DeleteOutlineRoundedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      )}
                    </Box>
                  );
                })}
              </Stack>
            )}
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default PostCard;
