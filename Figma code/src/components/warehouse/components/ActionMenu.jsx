import { useState } from 'react';
import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  MoreVert,
  ContentCopy,
  StarBorder,
  Archive,
  Delete,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';

export function ActionMenu({ 
  row, 
  onDuplicate, 
  onMarkFavorite, 
  onArchive, 
  onDelete,
  onMarkComplete,
  onCancel,
  customActions = []
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (actionFn) => {
    if (actionFn) actionFn(row);
    handleClose();
  };

  return (
    <>
      <Tooltip title="More Actions">
        <IconButton 
          size="small"
          onClick={handleClick}
          sx={{
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
        >
          <MoreVert sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {onDuplicate && (
          <MenuItem onClick={() => handleAction(onDuplicate)}>
            <ListItemIcon>
              <ContentCopy sx={{ fontSize: 16 }} />
            </ListItemIcon>
            <ListItemText>Duplicate</ListItemText>
          </MenuItem>
        )}
        
        {onMarkFavorite && (
          <MenuItem onClick={() => handleAction(onMarkFavorite)}>
            <ListItemIcon>
              <StarBorder sx={{ fontSize: 16 }} />
            </ListItemIcon>
            <ListItemText>Mark as Favorite</ListItemText>
          </MenuItem>
        )}

        {onMarkComplete && (
          <MenuItem onClick={() => handleAction(onMarkComplete)}>
            <ListItemIcon>
              <CheckCircle sx={{ fontSize: 16 }} />
            </ListItemIcon>
            <ListItemText>Mark as Complete</ListItemText>
          </MenuItem>
        )}

        {customActions.map((action, index) => (
          <MenuItem key={index} onClick={() => handleAction(action.handler)}>
            <ListItemIcon>
              {action.icon}
            </ListItemIcon>
            <ListItemText>{action.label}</ListItemText>
          </MenuItem>
        ))}

        {(onArchive || onCancel || onDelete) && <Divider />}

        {onArchive && (
          <MenuItem onClick={() => handleAction(onArchive)}>
            <ListItemIcon>
              <Archive sx={{ fontSize: 16 }} />
            </ListItemIcon>
            <ListItemText>Archive</ListItemText>
          </MenuItem>
        )}

        {onCancel && (
          <MenuItem onClick={() => handleAction(onCancel)} sx={{ color: 'warning.main' }}>
            <ListItemIcon>
              <Cancel sx={{ fontSize: 16, color: 'warning.main' }} />
            </ListItemIcon>
            <ListItemText>Cancel</ListItemText>
          </MenuItem>
        )}

        {onDelete && (
          <MenuItem onClick={() => handleAction(onDelete)} sx={{ color: 'error.main' }}>
            <ListItemIcon>
              <Delete sx={{ fontSize: 16, color: 'error.main' }} />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        )}
      </Menu>
    </>
  );
}