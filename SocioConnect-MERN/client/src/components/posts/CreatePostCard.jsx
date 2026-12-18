import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Collapse,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { createPost } from '../../store/slices/postSlice';
import { getAvatarColor, getInitials } from '../../utils/formatters';

const MAX_CAPTION = 1000;

const CreatePostCard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { creatingPost } = useSelector((state) => state.posts);

  const [caption, setCaption] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);
  const [image, setImage] = useState('');

  if (!user) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!caption.trim()) return;

    const result = await dispatch(
      createPost({
        caption: caption.trim(),
        image: image.trim(),
      })
    );

    if (createPost.fulfilled.match(result)) {
      setCaption('');
      setImage('');
      setShowImageInput(false);
    }
  };

  return (
    <Card sx={{ mb: 2.5 }}>
      <CardContent>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <Avatar
              src={user.avatar || undefined}
              sx={{
                width: 42,
                height: 42,
                bgcolor: getAvatarColor(user.username),
                fontWeight: 700,
              }}
            >
              {getInitials(user.name)}
            </Avatar>

            <Box sx={{ flexGrow: 1 }}>
              <TextField
                fullWidth
                multiline
                minRows={2}
                maxRows={6}
                placeholder={`What's on your mind, ${user.name.split(' ')[0]}?`}
                value={caption}
                onChange={(e) => setCaption(e.target.value.slice(0, MAX_CAPTION))}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: 'background.default',
                  },
                }}
              />

              <Collapse in={showImageInput}>
                <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Optional Image URL"
                    placeholder="https://example.com/photo.jpg"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  />
                  <IconButton
                    size="small"
                    onClick={() => {
                      setImage('');
                      setShowImageInput(false);
                    }}
                  >
                    <CloseRoundedIcon fontSize="small" />
                  </IconButton>
                </Box>
                {image.trim() && (
                  <Box sx={{ mt: 1.5 }}>
                    <img
                      src={image}
                      alt="Post preview"
                      className="post-image-preview"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </Box>
                )}
              </Collapse>

              <Box
                sx={{
                  mt: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Tooltip title="Attach image URL">
                    <Button
                      size="small"
                      color={showImageInput ? 'primary' : 'inherit'}
                      startIcon={<ImageOutlinedIcon />}
                      onClick={() => setShowImageInput((prev) => !prev)}
                    >
                      Photo URL
                    </Button>
                  </Tooltip>
                  <Typography variant="caption" color="text.secondary">
                    {caption.length}/{MAX_CAPTION}
                  </Typography>
                </Stack>

                <Button
                  type="submit"
                  variant="contained"
                  disabled={!caption.trim() || creatingPost}
                  endIcon={<SendRoundedIcon />}
                  sx={{ px: 2.5 }}
                >
                  {creatingPost ? 'Sharing...' : 'Share Post'}
                </Button>
              </Box>
            </Box>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CreatePostCard;
