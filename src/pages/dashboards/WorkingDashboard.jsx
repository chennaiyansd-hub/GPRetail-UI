import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Tabs,
  Tab,
  Avatar,
  Chip
} from '@mui/material';
import {
  TrendingUp,
  AttachMoney,
  People,
  Inventory,
  Warehouse,
  ShoppingCart,
  Refresh,
  Assessment
} from '@mui/icons-material';

const MetricCard = ({ title, value, icon: Icon, color, bgColor }) => (
  <Card sx={{ 
    borderRadius: 3, 
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    '&:hover': { transform: 'translateY(-2px)' }
  }}>
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>
            {value}
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
            {title}
          </Typography>
        </Box>
        <Avatar sx={{ width: 56, height: 56, bgcolor: bgColor, color: color }}>
          <Icon sx={{ fontSize: 28 }} />
        </Avatar>
      </Box>
    </CardContent>
  </Card>
);

export default function WorkingDashboard() {
  const [activeTab, setActiveTab] = useState(0);

  const metrics = {
    revenue: 2850000,
    orders: 1847,
    customers: 456,
    products: 2341
  };

  return (
    <Box sx={{ p: 4, backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box>
            <Typography variant="h3" sx={{ 
              fontWeight: 700, 
              color: '#1e293b', 
              mb: 1,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              GPRetail Dashboard
            </Typography>
            <Typography variant="h6" sx={{ color: '#64748b', fontWeight: 400 }}>
              Comprehensive business insights across all operations
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              variant="outlined" 
              startIcon={<Refresh />}
              sx={{ borderRadius: 2, textTransform: 'none' }}
            >
              Refresh
            </Button>
            <Button 
              variant="contained" 
              startIcon={<Assessment />}
              sx={{ borderRadius: 2, textTransform: 'none' }}
            >
              Generate Report
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Navigation Tabs */}
      <Tabs 
        value={activeTab} 
        onChange={(e, newValue) => setActiveTab(newValue)} 
        sx={{ 
          mb: 4,
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '1rem'
          }
        }}
      >
        <Tab label="Overview" />
        <Tab label="Performance" />
        <Tab label="Analytics" />
      </Tabs>

      {/* Overview Tab */}
      {activeTab === 0 && (
        <Box>
          {/* Key Metrics */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={3}>
              <MetricCard
                title="Total Revenue"
                value={`₹${metrics.revenue.toLocaleString()}`}
                icon={AttachMoney}
                color="#10b981"
                bgColor="#dcfce7"
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MetricCard
                title="Total Orders"
                value={metrics.orders.toLocaleString()}
                icon={ShoppingCart}
                color="#3b82f6"
                bgColor="#dbeafe"
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MetricCard
                title="Active Customers"
                value={metrics.customers.toLocaleString()}
                icon={People}
                color="#f59e0b"
                bgColor="#fef3c7"
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MetricCard
                title="Products"
                value={metrics.products.toLocaleString()}
                icon={Inventory}
                color="#ef4444"
                bgColor="#fee2e2"
              />
            </Grid>
          </Grid>

          {/* Status Card */}
          <Card sx={{ borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#1e293b' }}>
                System Status
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Chip label="All Systems Operational" color="success" />
                <Chip label="Real-time Data" color="primary" />
                <Chip label="Secure Connection" color="secondary" />
                <Chip label="Auto-backup Enabled" color="info" />
              </Box>
              <Typography variant="body1" sx={{ mt: 3, color: '#64748b' }}>
                Dashboard is fully operational. All modules are accessible and functioning correctly.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      )}

      {/* Performance Tab */}
      {activeTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b', mb: 2 }}>
                  Sales Performance
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#10b981', mb: 1 }}>
                  92%
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Target Achievement
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b', mb: 2 }}>
                  Customer Satisfaction
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#3b82f6', mb: 1 }}>
                  94.2%
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Satisfaction Rate
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b', mb: 2 }}>
                  Efficiency Score
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#f59e0b', mb: 1 }}>
                  84%
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Overall Efficiency
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Analytics Tab */}
      {activeTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b', mb: 3 }}>
                  Revenue Growth
                </Typography>
                <Typography variant="h2" sx={{ fontWeight: 700, color: '#10b981', mb: 1 }}>
                  28.4%
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Year-over-year growth
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b', mb: 3 }}>
                  Market Share
                </Typography>
                <Typography variant="h2" sx={{ fontWeight: 700, color: '#8b5cf6', mb: 1 }}>
                  22.8%
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Regional market position
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}