import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import SidebarLeft from '../components/layout/SidebarLeft';
import SuggestedUsers from '../components/layout/SuggestedUsers';
import PostFeed from '../components/posts/PostFeed';
import CreatePostCard from '../components/posts/CreatePostCard';
import EditProfileDialog from '../components/profile/EditProfileDialog';
import ConnectionsDialog from '../components/profile/ConnectionsDialog';
import { fetchUserProfile, toggleFollowUser } from '../store/slices/userSlice';
import { fetchFeedPosts, fetchUserPosts } from '../store/slices/postSlice';
import { getAvatarColor, getInitials, isFollowingUser } from '../utils/formatters';

const ProfilePage = () => {
  const { username } = useParams();
  const dispatch = useDispatch();

  const { user: currentUser } = useSelector((state) => state.auth);
  const { profileUser, loadingProfile, profileError, followLoadingIds } = useSelector(
    (state) => state.users
  );
  const { profilePosts, loadingProfilePosts } = useSelector((state) => state.posts);

  const [editOpen, setEditOpen] = useState(false);
  const [connectionsModal, setConnectionsModal] = useState({
    open: false,
    title: '',
    users: [],
  });

  useEffect(() => {
    if (username) {
      dispatch(fetchUserProfile(username));
    }
  }, [username, dispatch]);

  useEffect(() => {
    if (profileUser?._id) {
      dispatch(fetchUserPosts(profileUser._id));
    }
  }, [profileUser?._id, dispatch]);

  const isOwnProfile = currentUser?._id && profileUser?._id === currentUser._id;
  const following = isFollowingUser(currentUser, profileUser?._id);
  const followBusy = followLoadingIds.includes(profileUser?._id);

  const handleFollowToggle = async () => {
    if (!profileUser?._id) return;
    const res = await dispatch(toggleFollowUser(profileUser._id));
    if (toggleFollowUser.fulfilled.match(res)) {
      dispatch(fetchFeedPosts());
    }
  };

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
          {loadingProfile ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : profileError || !profileUser ? (
            <Alert severity="error">{profileError || 'User profile not found'}</Alert>
          ) : (
            <>
              <Card sx={{ mb: 2.5, overflow: 'hidden' }}>
                <Box
                  sx={{
                    height: 150,
                    background:
                      profileUser.coverColor ||
                      'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                  }}
                />
                <CardContent sx={{ pt: 0 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 2,
                      mt: -5.5,
                      mb: 2,
                    }}
                  >
                    <Avatar
                      src={profileUser.avatar || undefined}
                      sx={{
                        width: 96,
                        height: 96,
                        border: '4px solid',
                        borderColor: 'background.paper',
                        bgcolor: getAvatarColor(profileUser.username),
                        fontSize: '2rem',
                        fontWeight: 800,
                      }}
                    >
                      {getInitials(profileUser.name)}
                    </Avatar>

                    {isOwnProfile ? (
                      <Button
                        variant="outlined"
                        startIcon={<EditRoundedIcon />}
                        onClick={() => setEditOpen(true)}
                      >
                        Edit Profile
                      </Button>
                    ) : (
                      <Button
                        variant={following ? 'outlined' : 'contained'}
                        color={following ? 'inherit' : 'primary'}
                        disabled={followBusy}
                        onClick={handleFollowToggle}
                        startIcon={
                          following ? <CheckRoundedIcon /> : <PersonAddAlt1RoundedIcon />
                        }
                      >
                        {following ? 'Following' : 'Follow'}
                      </Button>
                    )}
                  </Box>

                  <Typography variant="h5" fontWeight={800}>
                    {profileUser.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                    @{profileUser.username}
                  </Typography>

                  {profileUser.bio && (
                    <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
                      {profileUser.bio}
                    </Typography>
                  )}

                  <Stack direction="row" flexWrap="wrap" gap={2} sx={{ mb: 2 }}>
                    {profileUser.location && (
                      <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
                        <LocationOnOutlinedIcon fontSize="small" />
                        <Typography variant="caption">{profileUser.location}</Typography>
                      </Stack>
                    )}
                    {profileUser.website && (
                      <Stack direction="row" spacing={0.5} alignItems="center" color="primary.main">
                        <LinkRoundedIcon fontSize="small" />
                        <Typography
                          component="a"
                          href={
                            profileUser.website.startsWith('http')
                              ? profileUser.website
                              : `https://${profileUser.website}`
                          }
                          target="_blank"
                          rel="noreferrer"
                          variant="caption"
                          fontWeight={600}
                        >
                          {profileUser.website}
                        </Typography>
                      </Stack>
                    )}
                    <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
                      <CalendarTodayOutlinedIcon sx={{ fontSize: 15 }} />
                      <Typography variant="caption">
                        Joined{' '}
                        {new Date(profileUser.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Divider sx={{ mb: 2 }} />

                  <Stack direction="row" spacing={4}>
                    <Box>
                      <Typography variant="h6" fontWeight={800}>
                        {profilePosts.length}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Posts
                      </Typography>
                    </Box>

                    <Box
                      sx={{ cursor: 'pointer' }}
                      onClick={() =>
                        setConnectionsModal({
                          open: true,
                          title: 'Followers',
                          users: profileUser.followers || [],
                        })
                      }
                    >
                      <Typography variant="h6" fontWeight={800}>
                        {profileUser.followers?.length || 0}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ '&:hover': { textDecoration: 'underline' } }}
                      >
                        Followers
                      </Typography>
                    </Box>

                    <Box
                      sx={{ cursor: 'pointer' }}
                      onClick={() =>
                        setConnectionsModal({
                          open: true,
                          title: 'Following',
                          users: profileUser.following || [],
                        })
                      }
                    >
                      <Typography variant="h6" fontWeight={800}>
                        {profileUser.following?.length || 0}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ '&:hover': { textDecoration: 'underline' } }}
                      >
                        Following
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {isOwnProfile && <CreatePostCard />}

              <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                Posts by {profileUser.name}
              </Typography>

              <PostFeed
                posts={profilePosts}
                loading={loadingProfilePosts}
                emptyTitle="No posts shared yet"
                emptySubtitle={
                  isOwnProfile
                    ? 'Share your first post above!'
                    : `${profileUser.name} hasn't shared any posts yet.`
                }
              />

              <EditProfileDialog
                open={editOpen}
                onClose={() => setEditOpen(false)}
                user={currentUser}
              />

              <ConnectionsDialog
                open={connectionsModal.open}
                onClose={() => setConnectionsModal({ ...connectionsModal, open: false })}
                title={connectionsModal.title}
                users={connectionsModal.users}
              />
            </>
          )}
        </Box>

        <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
          <SuggestedUsers />
        </Box>
      </Box>
    </Container>
  );
};

export default ProfilePage;
