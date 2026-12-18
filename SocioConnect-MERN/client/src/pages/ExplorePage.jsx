import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, Typography } from '@mui/material';
import SidebarLeft from '../components/layout/SidebarLeft';
import SuggestedUsers from '../components/layout/SuggestedUsers';
import PostFeed from '../components/posts/PostFeed';
import { fetchExplorePosts } from '../store/slices/postSlice';

const ExplorePage = () => {
  const dispatch = useDispatch();
  const { explorePosts, loadingExplore } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchExplorePosts());
  }, [dispatch]);

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: '260px 1fr',
            lg: '270px minmax(0, 1fr) 310px',
          },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <SidebarLeft />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
            Explore Community Posts
          </Typography>
          <PostFeed
            posts={explorePosts}
            loading={loadingExplore}
            emptyTitle="Nothing to explore yet"
            emptySubtitle="Be the first to share a post with the SocioConnect community."
          />
        </Box>

        <Box sx={{ display: { xs: 'block', md: 'none', lg: 'block' } }}>
          <SuggestedUsers />
        </Box>
      </Box>
    </Container>
  );
};

export default ExplorePage;
