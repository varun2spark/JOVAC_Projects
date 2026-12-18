import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Container, Paper, Tab, Tabs } from '@mui/material';
import SidebarLeft from '../components/layout/SidebarLeft';
import SuggestedUsers from '../components/layout/SuggestedUsers';
import CreatePostCard from '../components/posts/CreatePostCard';
import PostFeed from '../components/posts/PostFeed';
import { fetchExplorePosts, fetchFeedPosts } from '../store/slices/postSlice';

const HomePage = () => {
  const dispatch = useDispatch();
  const { feedPosts, explorePosts, loadingFeed, loadingExplore } = useSelector(
    (state) => state.posts
  );
  const [tab, setTab] = useState(0);

  useEffect(() => {
    dispatch(fetchFeedPosts());
    dispatch(fetchExplorePosts());
  }, [dispatch]);

  const activePosts = tab === 0 ? feedPosts : explorePosts;
  const activeLoading = tab === 0 ? loadingFeed : loadingExplore;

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
          <CreatePostCard />

          <Paper sx={{ mb: 2.5, borderRadius: 3 }}>
            <Tabs
              value={tab}
              onChange={(_, next) => setTab(next)}
              variant="fullWidth"
              indicatorColor="primary"
              textColor="primary"
            >
              <Tab label="Following Feed" sx={{ fontWeight: 700 }} />
              <Tab label="Discover All Posts" sx={{ fontWeight: 700 }} />
            </Tabs>
          </Paper>

          <PostFeed
            posts={activePosts}
            loading={activeLoading}
            emptyTitle={tab === 0 ? 'Your following feed is quiet' : 'No posts yet'}
            emptySubtitle={
              tab === 0
                ? 'Follow people from Suggested Users or switch to Discover All Posts to see what others are sharing.'
                : 'Share the very first post on SocioConnect!'
            }
            action={
              tab === 0 ? (
                <Button variant="outlined" onClick={() => setTab(1)}>
                  Browse Discover All
                </Button>
              ) : (
                <Button component={RouterLink} to="/explore" variant="outlined">
                  Explore
                </Button>
              )
            }
          />
        </Box>

        <Box sx={{ display: { xs: 'block', md: 'none', lg: 'block' } }}>
          <SuggestedUsers />
        </Box>
      </Box>
    </Container>
  );
};

export default HomePage;
