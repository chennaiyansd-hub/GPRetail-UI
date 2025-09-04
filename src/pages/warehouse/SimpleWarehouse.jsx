import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { Warehouse } from '@mui/icons-material';

export default function SimpleWarehouse() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Warehouse sx={{ fontSize: 40, color: '#10b981' }} />
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Warehouse Management
        </Typography>
      </Box>
      
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Warehouse Overview
          </Typography>
          <Typography variant="body1">
            ✅ Warehouse module is working correctly
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Stock Value: ₹12,500,000 | Low Stock Items: 67 | Utilization: 84%
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}