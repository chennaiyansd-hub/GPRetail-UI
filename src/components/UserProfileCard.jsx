import React from 'react';
import {
  Box,
  Card,
  Typography,
  Avatar,
  Button,
  IconButton,
} from '@mui/material';
import {
  Help,
  MoreHoriz,
  LocationOn,
  Print,
  Logout,
} from '@mui/icons-material';

export default function UserProfileCard({ open, onClose }) {
  if (!open) return null;

  return (
    <Box sx={{
      position: 'fixed',
      top: 70,
      right: 20,
      zIndex: 1400,
    }}>
      <Card sx={{
        width: 280,
        backgroundColor: '#0074a6',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        color: 'white',
      }}>
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <IconButton size="small" sx={{ color: 'white' }}>
              <Help />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white' }} onClick={onClose}>
              <MoreHoriz />
            </IconButton>
          </Box>
          
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Avatar sx={{
              width: 60,
              height: 60,
              backgroundColor: '#c9f0e0',
              color: '#333',
              fontSize: '24px',
              fontWeight: 'bold',
              mx: 'auto',
              mb: 1,
            }}>
              M
            </Avatar>
            <Typography sx={{ fontWeight: 'bold', fontSize: '18px', mb: 0.5 }}>
              MOHAN
            </Typography>
            <Typography sx={{ fontSize: '12px', opacity: 0.8 }}>
              Logged since Tue, 26 Aug 2025 18:52:13 GMT
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<LocationOn />}
              sx={{
                flex: 1,
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderColor: 'rgba(255,255,255,0.3)',
                color: 'white',
                fontSize: '11px',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.2)',
                }
              }}
            >
              Location
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Print />}
              sx={{
                flex: 1,
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderColor: 'rgba(255,255,255,0.3)',
                color: 'white',
                fontSize: '11px',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.2)',
                }
              }}
            >
              Printer
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Logout />}
              sx={{
                flex: 1,
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderColor: 'rgba(255,255,255,0.3)',
                color: 'white',
                fontSize: '11px',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.2)',
                }
              }}
            >
              Sign out
            </Button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
}