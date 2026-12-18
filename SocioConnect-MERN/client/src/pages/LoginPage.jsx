import React, { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import { clearAuthError, loginUser } from '../store/slices/authSlice';

const DEMO_ACCOUNTS = [
  { label: 'Nikhil (Backend)', email: 'nikhil@socioconnect.dev', password: 'password123' },
  { label: 'Varun (Frontend)', email: 'varun@socioconnect.dev', password: 'password123' },
  { label: 'Satyesh (Lead & QA)', email: 'satyesh@socioconnect.dev', password: 'password123' },
];

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token, user } = useSelector((state) => state.auth);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (token && user) {
      navigate('/', { replace: true });
    }
    return () => {
      dispatch(clearAuthError());
    };
  }, [token, user, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) return;
    dispatch(loginUser({ identifier: identifier.trim(), password }));
  };

  const handleDemoFill = (account) => {
    setIdentifier(account.email);
    setPassword(account.password);
    dispatch(loginUser({ identifier: account.email, password: account.password }));
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background:
          'radial-gradient(circle at top left, rgba(79,70,229,0.12), transparent 45%), radial-gradient(circle at bottom right, rgba(6,182,212,0.12), transparent 45%)',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 4,
            alignItems: 'center',
          }}
        >
          <Box>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <HubRoundedIcon fontSize="medium" />
              </Box>
              <Typography variant="h4" className="gradient-text">
                SocioConnect
              </Typography>
            </Stack>

            <Typography variant="h5" gutterBottom>
              Connect, share ideas, and build your developer network.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
              A full-stack MERN social networking platform powered by React, Redux Toolkit,
              Material-UI, Node.js, Express, MongoDB, and JWT authentication.
            </Typography>

            <Stack direction="row" flexWrap="wrap" gap={1}>
              {['JWT Auth', 'Real-time Feed', 'Likes & Comments', 'Follow System', 'Profile Editor'].map(
                (tag) => (
                  <Chip key={tag} label={tag} variant="outlined" size="small" color="primary" />
                )
              )}
            </Stack>
          </Box>

          <Card>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Typography variant="h5" fontWeight={800} gutterBottom>
                Welcome back
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Sign in to your SocioConnect account
              </Typography>

              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2}>
                  <TextField
                    label="Email or Username"
                    required
                    fullWidth
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />

                  <TextField
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    fullWidth
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword((p) => !p)} edge="end">
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={loading}
                    sx={{ py: 1.25 }}
                  >
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </Stack>
              </Box>

              <Divider sx={{ my: 2.5 }}>
                <Typography variant="caption" color="text.secondary">
                  Quick Demo Accounts
                </Typography>
              </Divider>

              <Stack direction="row" flexWrap="wrap" gap={1} justifyContent="center">
                {DEMO_ACCOUNTS.map((acc) => (
                  <Chip
                    key={acc.email}
                    label={acc.label}
                    onClick={() => handleDemoFill(acc)}
                    clickable
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Stack>

              <Typography variant="body2" align="center" sx={{ mt: 3 }}>
                New to SocioConnect?{' '}
                <Typography
                  component={RouterLink}
                  to="/register"
                  color="primary"
                  fontWeight={700}
                  variant="body2"
                >
                  Create an account
                </Typography>
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default LoginPage;
