import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { updateUserProfile } from '../../store/slices/authSlice';
import { syncOwnProfile } from '../../store/slices/userSlice';

const COVER_PRESETS = [
  'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
  'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
  'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  'linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)',
];

const EditProfileDialog = ({ open, onClose, user }) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: '',
    bio: '',
    location: '',
    website: '',
    avatar: '',
    coverColor: COVER_PRESETS[0],
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && open) {
      setForm({
        name: user.name || '',
        bio: user.bio || '',
        location: user.location || '',
        website: user.website || '',
        avatar: user.avatar || '',
        coverColor: user.coverColor || COVER_PRESETS[0],
      });
      setError('');
    }
  }, [user, open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Name cannot be empty');
      return;
    }
    setSaving(true);
    setError('');
    const result = await dispatch(updateUserProfile(form));
    setSaving(false);

    if (updateUserProfile.fulfilled.match(result)) {
      dispatch(syncOwnProfile(result.payload));
      onClose();
    } else {
      setError(result.payload || 'Could not update profile');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle fontWeight={800}>Edit Profile</DialogTitle>
      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent dividers>
          <Stack spacing={2}>
            {error && <Alert severity="error">{error}</Alert>}

            <TextField
              label="Full Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <TextField
              label="Bio"
              multiline
              minRows={2}
              maxRows={4}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value.slice(0, 240) })}
              helperText={`${form.bio.length}/240 characters`}
            />

            <TextField
              label="Location"
              placeholder="e.g., New Delhi, India"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />

            <TextField
              label="Website"
              placeholder="https://yourwebsite.com"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />

            <TextField
              label="Avatar Image URL (optional)"
              placeholder="https://example.com/avatar.jpg"
              value={form.avatar}
              onChange={(e) => setForm({ ...form, avatar: e.target.value })}
            />

            <Box>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                Profile Banner Theme
              </Typography>
              <Stack direction="row" spacing={1.25} sx={{ mt: 1 }}>
                {COVER_PRESETS.map((gradient) => (
                  <Box
                    key={gradient}
                    onClick={() => setForm({ ...form, coverColor: gradient })}
                    sx={{
                      width: 44,
                      height: 28,
                      borderRadius: 2,
                      background: gradient,
                      cursor: 'pointer',
                      border: form.coverColor === gradient ? '3px solid' : '1px solid',
                      borderColor: form.coverColor === gradient ? 'primary.main' : 'divider',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default EditProfileDialog;
