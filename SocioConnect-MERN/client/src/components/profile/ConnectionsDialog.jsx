import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Avatar,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { getAvatarColor, getInitials } from '../../utils/formatters';

const ConnectionsDialog = ({ open, onClose, title, users = [] }) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 800 }}
      >
        {title} ({users.length})
        <IconButton size="small" onClick={onClose}>
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ p: 0 }}>
        {users.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ p: 3, textAlign: 'center' }}>
            No users to display yet.
          </Typography>
        ) : (
          <List>
            {users.map((person) => (
              <ListItemButton
                key={person._id}
                component={RouterLink}
                to={`/profile/${person.username}`}
                onClick={onClose}
              >
                <ListItemAvatar>
                  <Avatar
                    src={person.avatar || undefined}
                    sx={{
                      bgcolor: getAvatarColor(person.username),
                      fontWeight: 700,
                    }}
                  >
                    {getInitials(person.name)}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={person.name}
                  secondary={`@${person.username}`}
                  primaryTypographyProps={{ fontWeight: 600 }}
                />
              </ListItemButton>
            ))}
          </List>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ConnectionsDialog;
