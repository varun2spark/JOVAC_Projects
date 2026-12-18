import React, { useEffect, useRef, useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppBar,
  Avatar,
  Box,
  ClickAwayListener,
  Divider,
  IconButton,
  InputBase,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Paper,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import { logout } from '../../store/slices/authSlice';
import { clearPostState } from '../../store/slices/postSlice';
import { clearSearchResults, searchUsers } from '../../store/slices/userSlice';
import { getAvatarColor, getInitials } from '../../utils/formatters';

const Navbar = ({ mode, toggleMode }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const { searchResults } = useSelector((state) => state.users);

  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const trimmed = query.trim();
    if (!trimmed) {
      dispatch(clearSearchResults());
      return undefined;
    }
    debounceRef.current = setTimeout(() => {
      dispatch(searchUsers(trimmed));
      setSearchOpen(true);
    }, 260);
    return () => clearTimeout(debounceRef.current);
  }, [query, dispatch]);

  const handleLogout = () => {
    setAnchorEl(null);
    dispatch(logout());
    dispatch(clearPostState());
    navigate('/login');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        backdropFilter: 'blur(12px)',
        bgcolor: mode === 'light' ? 'rgba(255,255,255,0.9)' : 'rgba(17,24,39,0.9)',
      }}
    >
      <Toolbar sx={{ maxWidth: 1280, width: '100%', mx: 'auto', gap: { xs: 1, sm: 2 } }}>
        <Box
          component={RouterLink}
          to="/"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            <HubRoundedIcon fontSize="small" />
          </Box>
          <Typography
            variant="h6"
            className="gradient-text"
            sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 800 }}
          >
            SocioConnect
          </Typography>
        </Box>

        <ClickAwayListener onClickAway={() => setSearchOpen(false)}>
          <Box sx={{ position: 'relative', flexGrow: 1, maxWidth: 400 }}>
            <Paper
              variant="outlined"
              sx={{
                display: 'flex',
                alignItems: 'center',
                px: 1.5,
                py: 0.4,
                borderRadius: 99,
                bgcolor: 'background.default',
              }}
            >
              <SearchIcon fontSize="small" color="action" sx={{ mr: 1 }} />
              <InputBase
                placeholder="Search users by name or @username..."
                value={query}
                onFocus={() => query.trim() && setSearchOpen(true)}
                onChange={(e) => setQuery(e.target.value)}
                sx={{ width: '100%', fontSize: '0.9rem' }}
              />
            </Paper>

            {searchOpen && query.trim() && (
              <Paper
                elevation={6}
                sx={{
                  position: 'absolute',
                  top: '112%',
                  left: 0,
                  right: 0,
                  zIndex: 1300,
                  maxHeight: 320,
                  overflowY: 'auto',
                  borderRadius: 3,
                }}
              >
                {searchResults.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
                    No users found matching &ldquo;{query}&rdquo;
                  </Typography>
                ) : (
                  <List dense disablePadding>
                    {searchResults.map((u) => (
                      <ListItemButton
                        key={u._id}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery('');
                          navigate(`/profile/${u.username}`);
                        }}
                      >
                        <ListItemAvatar>
                          <Avatar
                            src={u.avatar || undefined}
                            sx={{
                              width: 34,
                              height: 34,
                              bgcolor: getAvatarColor(u.username),
                              fontSize: '0.85rem',
                            }}
                          >
                            {getInitials(u.name)}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary={u.name} secondary={`@${u.username}`} />
                      </ListItemButton>
                    ))}
                  </List>
                )}
              </Paper>
            )}
          </Box>
        </ClickAwayListener>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: 'auto' }}>
          <Tooltip title="Home Feed">
            <IconButton
              component={RouterLink}
              to="/"
              color={location.pathname === '/' ? 'primary' : 'default'}
            >
              <HomeRoundedIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Explore Posts">
            <IconButton
              component={RouterLink}
              to="/explore"
              color={location.pathname === '/explore' ? 'primary' : 'default'}
            >
              <ExploreRoundedIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Project Info">
            <IconButton
              component={RouterLink}
              to="/about"
              color={location.pathname === '/about' ? 'primary' : 'default'}
            >
              <InfoOutlinedIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton onClick={toggleMode}>
              {mode === 'light' ? <DarkModeRoundedIcon /> : <LightModeRoundedIcon />}
            </IconButton>
          </Tooltip>

          {user && (
            <>
              <Tooltip title={user.name}>
                <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ ml: 0.5, p: 0.5 }}>
                  <Avatar
                    src={user.avatar || undefined}
                    sx={{
                      width: 34,
                      height: 34,
                      bgcolor: getAvatarColor(user.username),
                      fontSize: '0.85rem',
                      fontWeight: 700,
                    }}
                  >
                    {getInitials(user.name)}
                  </Avatar>
                </IconButton>
              </Tooltip>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {user.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    @{user.username}
                  </Typography>
                </Box>
                <Divider />
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null);
                    navigate(`/profile/${user.username}`);
                  }}
                >
                  <PersonRoundedIcon fontSize="small" sx={{ mr: 1.5 }} />
                  My Profile
                </MenuItem>
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <LogoutRoundedIcon fontSize="small" sx={{ mr: 1.5 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
