import React from 'react';
import { Box, Card, CardContent, Skeleton, Stack, Typography } from '@mui/material';
import PostCard from './PostCard';

const PostFeed = ({ posts, loading, emptyTitle, emptySubtitle, action }) => {
  if (loading) {
    return (
      <Stack spacing={2.5}>
        {[1, 2, 3].map((item) => (
          <Card key={item}>
            <CardContent>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Skeleton variant="circular" width={44} height={44} />
                <Box sx={{ flexGrow: 1 }}>
                  <Skeleton width="35%" height={20} />
                  <Skeleton width="25%" height={16} />
                </Box>
              </Stack>
              <Skeleton width="100%" height={22} />
              <Skeleton width="80%" height={22} />
            </CardContent>
          </Card>
        ))}
      </Stack>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 5 }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            {emptyTitle || 'No posts yet'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: action ? 2 : 0 }}>
            {emptySubtitle || 'Follow users or share a new post to get started.'}
          </Typography>
          {action}
        </CardContent>
      </Card>
    );
  }

  return (
    <Box>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </Box>
  );
};

export default PostFeed;
