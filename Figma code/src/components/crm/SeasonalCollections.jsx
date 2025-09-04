import { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { CalendarToday, Add } from '@mui/icons-material';

export function SeasonalCollections() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <CalendarToday sx={{ mr: 2, color: 'primary.main' }} />
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Seasonal Collections
        </Typography>
      </Box>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Manage seasonal textile collections, pre-orders, and customer preferences for different seasons.
      </Typography>
      <Button variant="contained" startIcon={<Add />}>
        Create Collection
      </Button>
    </Box>
  );
}