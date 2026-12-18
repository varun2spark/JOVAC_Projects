import React, { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { fetchSuggestedUsers, toggleFollowUser } from '../../store/slices/userSlice';
import { fetchFeedPosts } from '../../store/slices/postSlice';
import { getAvatarColor, getInitials, isFollowingUser } from '../../utils/formatters';

const SuggestedUsers = () => {
  const dispatch = useDispatch();
  const { user: currentUser } = useSelector((state) => state.auth);
  const { suggestedUsers, loadingSuggested, followLoadingIds } = useSelector(
    (state) => state.users
  );

  useEffect(() => {
    dispatch(fetchSuggestedUsers());
  }, [dispatch]);

  const handleFollowToggle = async (targetId) => {
    const res = await dispatch(toggleFollowUser(targetId));
    if (toggleFollowUser.fulfilled.match(res)) {
      dispatch(fetchFeedPosts());
    }
  };

  return (
    <Card className="sticky-column">
      <CardContent>
        <Typography variant="subtitle1" fontWeight={800} sx={{ mb: 2 }}>
          Suggested Users
        </Typography>

        {loadingSuggested ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
            <CircularProgress size={24} />
          </Box>
        ) : suggestedUsers.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            You are following everyone on SocioConnect right now!
          </Typography>
        ) : (
          <Stack spacing={2}>
            {suggestedUsers.map((suggested) => {
              const following = isFollowingUser(currentUser, suggested._id);
              const busy = followLoadingIds.includes(suggested._id);

              return (
                <Box
                  key={suggested._id}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                  }}
                >
                  <Box
                    component={RouterLink}
                    to={`/profile/${suggested.username}`}
                    sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}
                  >
                    <Avatar
                      src={suggested.avatar || undefined}
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: getAvatarColor(suggested.username),
                        fontSize: '0.88rem',
                        fontWeight: 700,
                      }}
                    >
                      {getInitials(suggested.name)}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        noWrap
                        sx={{ '&:hover': { color: 'primary.main' } }}
                      >
                        {suggested.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap display="block">
                        @{suggested.username}
                      </Typography>
                    </Box>
                  </Box>

                  <Button
                    size="small"
                    variant={following ? 'outlined' : 'contained'}
                    color={following ? 'inherit' : 'primary'}
                    disabled={busy}
                    onClick={() => handleFollowToggle(suggested._id)}
                    startIcon={
                      following ? (
                        <CheckRoundedIcon fontSize="small" />
                      ) : (
                        <PersonAddAlt1RoundedIcon fontSize="small" />
                      )
                    }
                    sx={{ flexShrink: 0, borderRadius: 99, px: 1.5 }}
                  >
                    {following ? 'Following' : 'Follow'}
                  </Button>
                </Box>
              );
            })}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export default SuggestedUsers;
