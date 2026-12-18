import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { getAvatarColor, getInitials } from '../../utils/formatters';

const SidebarLeft = () => {
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  if (!user) return null;

  const navItems = [
    { label: 'Home Feed', to: '/', icon: <HomeRoundedIcon /> },
    { label: 'Explore', to: '/explore', icon: <ExploreRoundedIcon /> },
    { label: 'My Profile', to: `/profile/${user.username}`, icon: <PersonRoundedIcon /> },
    { label: 'Project Info', to: '/about', icon: <InfoOutlinedIcon /> },
  ];

  return (
    <Stack spacing={2} className="sticky-column">
      <Card>
        <Box
          sx={{
            height: 68,
            background: user.coverColor || 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
          }}
        />
        <CardContent sx={{ pt: 0, textAlign: 'center' }}>
          <Avatar
            component={RouterLink}
            to={`/profile/${user.username}`}
            src={user.avatar || undefined}
            sx={{
              width: 68,
              height: 68,
              mx: 'auto',
              mt: -4.2,
              border: '3px solid',
              borderColor: 'background.paper',
              bgcolor: getAvatarColor(user.username),
              fontSize: '1.25rem',
              fontWeight: 700,
            }}
          >
            {getInitials(user.name)}
          </Avatar>

          <Typography
            component={RouterLink}
            to={`/profile/${user.username}`}
            variant="subtitle1"
            fontWeight={700}
            sx={{ display: 'block', mt: 1, '&:hover': { color: 'primary.main' } }}
          >
            {user.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            @{user.username}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1,
              fontSize: '0.82rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {user.bio}
          </Typography>

          <Divider sx={{ my: 1.5 }} />

          <Stack direction="row" justifyContent="space-around">
            <Box component={RouterLink} to={`/profile/${user.username}`}>
              <Typography variant="subtitle1" fontWeight={800}>
                {user.followers?.length || 0}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Followers
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box component={RouterLink} to={`/profile/${user.username}`}>
              <Typography variant="subtitle1" fontWeight={800}>
                {user.following?.length || 0}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Following
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <List disablePadding sx={{ p: 1 }}>
          {navItems.map((item) => {
            const active =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <ListItemButton
                key={item.to}
                component={RouterLink}
                to={item.to}
                selected={active}
                sx={{
                  borderRadius: 2.5,
                  mb: 0.5,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: '#fff',
                    '& .MuiListItemIcon-root': { color: '#fff' },
                    '&:hover': { bgcolor: 'primary.dark' },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: 600, fontSize: '0.92rem' }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Card>
    </Stack>
  );
};

export default SidebarLeft;
