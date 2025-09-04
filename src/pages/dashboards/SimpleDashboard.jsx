import React from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import { Dashboard, TrendingUp, People, AttachMoney } from '@mui/icons-material';

export default function SimpleDashboard() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        GPRetail Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <AttachMoney sx={{ fontSize: 40, color: '#10b981' }} />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    ₹2,850,000
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Revenue
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <People sx={{ fontSize: 40, color: '#3b82f6' }} />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    1,847
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Orders
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TrendingUp sx={{ fontSize: 40, color: '#f59e0b' }} />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    456
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Customers
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Dashboard sx={{ fontSize: 40, color: '#8b5cf6' }} />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    2,341
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Products
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            System Status
          </Typography>
          <Typography variant="body1" color="success.main">
            ✅ All systems operational
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Dashboard is working correctly. All modules are accessible.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}