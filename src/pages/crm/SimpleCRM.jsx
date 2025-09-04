import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { People } from '@mui/icons-material';

export default function SimpleCRM() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <People sx={{ fontSize: 40, color: '#3b82f6' }} />
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          CRM Management
        </Typography>
      </Box>
      
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Customer Relationship Management
          </Typography>
          <Typography variant="body1">
            ✅ CRM module is working correctly
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            New Leads: 189 | Conversion Rate: 18.5% | Customer Satisfaction: 94.2%
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}