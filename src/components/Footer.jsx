import React from 'react';
import { Box, Typography, Link } from '@mui/material';

const Footer = () => (
  <Box sx={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    p: '8px 16px',
    borderTop: '1px solid #ddd',
    fontSize: '14px',
    bgcolor: '#fff',
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000
  }}>
    <Typography variant="body2" sx={{ fontSize: '14px', color: '#333' }}>
      <strong>License:</strong> 4J2A3G-SGND8T-738DN-6NDBK1 © <Link href="#" sx={{ color: '#007bff', textDecoration: 'none' }}>GP SYSTEM SOLUTION PVT LTD</Link>
    </Typography>
    <Typography variant="body2" sx={{ fontSize: '14px', color: '#333', fontWeight: 'bold' }}>
      Customer Care +91 7868095100
    </Typography>
  </Box>
);

export default Footer;