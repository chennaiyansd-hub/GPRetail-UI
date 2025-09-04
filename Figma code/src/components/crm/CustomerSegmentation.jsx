import { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Group, Add } from '@mui/icons-material';

export function CustomerSegmentation() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Group sx={{ mr: 2, color: 'primary.main' }} />
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Customer Segmentation
        </Typography>
      </Box>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Segment customers based on behavior, value, geography, and textile preferences for targeted marketing.
      </Typography>
      <Button variant="contained" startIcon={<Add />}>
        Create Segment
      </Button>
    </Box>
  );
}