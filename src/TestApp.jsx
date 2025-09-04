import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

export default function TestApp() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        GPRetail Test Page
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6">
            System Status: Working ✅
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            If you can see this page, the basic React and MUI setup is working correctly.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}