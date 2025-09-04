import React, { useState } from 'react';
import {
  Box,
  IconButton,
  Typography,
  Avatar,
  Badge,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Mail,
  Analytics,
} from '@mui/icons-material';
import UserProfileCard from './UserProfileCard';

export default function Header({ onMenuToggle, isMobile, isCollapsed }) {
  const drawerWidth = 280;
  const collapsedDrawerWidth = 64;
  const [profileOpen, setProfileOpen] = useState(false);
  return (
    <Box sx={{
      height: '55px',
      backgroundColor: '#42a5f5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      px: 2,
      borderTopRightRadius: '8px',
      position: 'fixed',
      top: 0,
      left: isMobile ? 0 : (isCollapsed ? collapsedDrawerWidth : drawerWidth),
      right: 0,
      zIndex: 1300,
    }}>
      <IconButton onClick={onMenuToggle} sx={{ color: 'white' }}>
        <MenuIcon />
      </IconButton>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Badge badgeContent={3} sx={{ '& .MuiBadge-badge': { backgroundColor: '#4caf50', color: 'white' } }}>
          <IconButton sx={{ color: 'white' }}>
            <Mail />
          </IconButton>
        </Badge>
        
        <IconButton sx={{ color: 'white' }}>
          <Analytics />
        </IconButton>
        
        <Box 
          sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
          onClick={() => setProfileOpen(!profileOpen)}
        >
          <Avatar sx={{ width: 32, height: 32, fontSize: '14px' }}>M</Avatar>
          <Typography sx={{ color: 'white', fontWeight: 500, fontSize: '14px' }}>
            MOHAN
          </Typography>
        </Box>
      </Box>
      <UserProfileCard open={profileOpen} onClose={() => setProfileOpen(false)} />
    </Box>
  );
}