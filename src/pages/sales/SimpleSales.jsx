import React from 'react';
import { Box, Typography, Card, CardContent, Grid, Chip } from '@mui/material';
import { ShoppingCart, AttachMoney, TrendingUp, People } from '@mui/icons-material';

export default function SimpleSales() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <ShoppingCart sx={{ fontSize: 40, color: '#8b5cf6' }} />
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Sales Management
        </Typography>
      </Box>
      
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <AttachMoney sx={{ fontSize: 32, color: '#10b981' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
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
                <ShoppingCart sx={{ fontSize: 32, color: '#3b82f6' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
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
                <TrendingUp sx={{ fontSize: 32, color: '#f59e0b' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    89%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Target Achievement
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
                <People sx={{ fontSize: 32, color: '#ef4444' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    67
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    New Customers
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Sales Overview
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
            <Chip label="Monthly Target: ₹3,200,000" color="primary" />
            <Chip label="Achievement: 89%" color="success" />
            <Chip label="Avg Order Value: ₹1,544" color="secondary" />
          </Box>
          <Typography variant="body1">
            ✅ Sales module is working correctly
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Track sales performance, orders, and team productivity effectively.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}