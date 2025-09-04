import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Chip,
  Button,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Receipt,
  AttachMoney,
  People,
  Inventory,
  Store,
  Warehouse,
  LocationOn,
  CalendarToday,
  Search,
  Timeline as Activity,
  ShoppingCart,
  CreditCard,
  PersonAdd as PersonCheck,
  BarChart as BarChartIcon,
  GpsFixed,
  Bolt as Flash,
  EmojiEvents,
  Business,
  Settings as SettingsIcon,
  MonetizationOn as DollarSign,
  Schedule as Clock,
  Warning,
  Wifi,
  WifiOff,
  Refresh,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  ComposedChart,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// This is the exact Business Intelligence Dashboard from your Figma design
export function ComprehensiveFigmaDashboard({ onShowLRForm } = {}) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [dateRange, setDateRange] = useState('25/10/2021 – 25/10/2021');
  const [activeTab, setActiveTab] = useState(0);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());

  // Live data simulation
  useEffect(() => {
    if (!isLive) return;
    
    const interval = setInterval(() => {
      setLastUpdateTime(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  // Sample data matching the Figma design
  const metricsData = [
    {
      title: 'Total Bills',
      value: '₹576,176',
      subtitle: '532 bills (425 Unsettled)',
      trend: 'up',
      change: 12.5,
      icon: Receipt,
      color: '#f5f5f5'
    },
    {
      title: 'Settlement',
      value: '₹575,976',
      trend: 'up',
      change: 8.2,
      icon: AttachMoney,
      color: '#e8f5e8'
    },
    {
      title: 'Employees',
      value: '52/56',
      subtitle: 'Present/Total',
      trend: 'up',
      change: 3.8,
      icon: People,
      color: '#fff3e0'
    },
    {
      title: 'Stock Value',
      value: '₹33,997,088',
      subtitle: '₹54,781,869 secondary',
      trend: 'down',
      change: 2.1,
      icon: Inventory,
      color: '#f5f5f5'
    }
  ];

  // Sales graph data (matching the blue bars and red line in Figma)
  const hourlySalesData = [
    { hour: '6', billCount: 15, salesValue: 15000 },
    { hour: '7', billCount: 20, salesValue: 22500 },
    { hour: '8', billCount: 25, salesValue: 30000 },
    { hour: '9', billCount: 35, salesValue: 37500 },
    { hour: '10', billCount: 45, salesValue: 45000 },
    { hour: '11', billCount: 55, salesValue: 52500 },
    { hour: '12', billCount: 70, salesValue: 60000 },
    { hour: '13', billCount: 75, salesValue: 67500 },
    { hour: '14', billCount: 60, salesValue: 55000 },
    { hour: '15', billCount: 45, salesValue: 42500 },
    { hour: '16', billCount: 40, salesValue: 37500 },
    { hour: '17', billCount: 50, salesValue: 45000 },
    { hour: '18', billCount: 65, salesValue: 52500 },
    { hour: '19', billCount: 70, salesValue: 60000 },
    { hour: '20', billCount: 50, salesValue: 45000 },
    { hour: '21', billCount: 30, salesValue: 30000 },
    { hour: '22', billCount: 20, salesValue: 22500 },
    { hour: '23', billCount: 10, salesValue: 15000 },
  ];

  // Business trend data (matching the purple line and green bars)
  const dailyBusinessTrend = [
    { date: 'Oct 18', salesValue: 4.2, units: 2.0 },
    { date: 'Oct 19', salesValue: 4.0, units: 2.2 },
    { date: 'Oct 20', salesValue: 4.8, units: 2.4 },
    { date: 'Oct 21', salesValue: 5.2, units: 2.8 },
    { date: 'Oct 22', salesValue: 4.6, units: 2.6 },
    { date: 'Oct 23', salesValue: 6.0, units: 3.0 },
    { date: 'Oct 24', salesValue: 5.8, units: 2.9 },
    { date: 'Oct 25', salesValue: 7.2, units: 3.2 },
    { date: 'Oct 26', salesValue: 6.8, units: 3.1 },
    { date: 'Oct 27', salesValue: 5.4, units: 2.7 },
  ];

  const MetricCard = ({ title, value, subtitle, icon: Icon, trend, change, color }) => (
    <Card sx={{ height: '100%', backgroundColor: color || '#fff' }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5, fontSize: '1.8rem' }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                {subtitle}
              </Typography>
            )}
            {change && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                {trend === 'up' ? (
                  <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
                ) : (
                  <TrendingDown sx={{ fontSize: 16, color: 'error.main' }} />
                )}
                <Typography 
                  variant="caption" 
                  sx={{ 
                    fontWeight: 500,
                    color: trend === 'up' ? 'success.main' : 'error.main',
                    fontSize: '0.75rem'
                  }}
                >
                  {change}% from last month
                </Typography>
              </Box>
            )}
          </Box>
          <Avatar sx={{ bgcolor: '#e3f2fd', color: '#1976d2', width: 56, height: 56 }}>
            <Icon sx={{ fontSize: 28 }} />
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );

  const headerStyles = {
    backgroundColor: '#f8f9fa',
    padding: '24px 32px',
    borderBottom: '1px solid #e0e0e0'
  };

  const controlsStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap'
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Header - Exact match to Figma design */}
      <Box sx={headerStyles}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, fontSize: '1.75rem' }}>
              Business Intelligence Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Comprehensive business analytics and insights for All Locations
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={controlsStyles}>
              {/* Date Range Picker */}
              <TextField
                size="small"
                value={dateRange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarToday sx={{ fontSize: 16 }} />
                    </InputAdornment>
                  ),
                  sx: { width: 200, fontSize: '0.875rem' }
                }}
                variant="outlined"
              />
              
              {/* Search */}
              <TextField
                size="small"
                placeholder="Search..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ fontSize: 16 }} />
                    </InputAdornment>
                  ),
                  sx: { width: 180, fontSize: '0.875rem' }
                }}
                variant="outlined"
              />
              
              {/* Location Selector */}
              <FormControl size="small" sx={{ minWidth: 200 }}>
                <InputLabel>All Locations</InputLabel>
                <Select
                  value="all"
                  label="All Locations"
                  startAdornment={<Business sx={{ fontSize: 16, mr: 1 }} />}
                >
                  <MenuItem value="all">All Locations</MenuItem>
                </Select>
              </FormControl>
              
              {/* Live Data Indicator */}
              <Chip
                icon={<Activity sx={{ fontSize: 14 }} />}
                label="Live Data"
                color="success"
                size="small"
                sx={{ backgroundColor: '#e8f5e8', color: '#2e7d32' }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Tab Navigation - Exact match to Figma */}
      <Box sx={{ backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ 
            px: 4,
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '1rem',
              minHeight: 64
            }
          }}
        >
          <Tab label="Overview" />
          <Tab label="Performance" />
          <Tab label="Module Reports" />
          <Tab label="Analytics" />
        </Tabs>
      </Box>

      {/* Main Content */}
      <Box sx={{ p: 4 }}>
        {activeTab === 0 && (
          <Grid container spacing={3}>
            {/* Key Metrics - Exact Figma layout */}
            <Grid item xs={12}>
              <Grid container spacing={3}>
                {metricsData.map((metric, index) => (
                  <Grid item xs={12} sm={6} md={3} key={index}>
                    <MetricCard {...metric} />
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Charts Section - Exact Figma layout */}
            <Grid item xs={12} lg={6}>
              <Card sx={{ height: 400 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    Sales Graph (Hourly)
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Bill count and sales value throughout the day
                  </Typography>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={hourlySalesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Bar yAxisId="left" dataKey="billCount" fill="#3b82f6" name="Bill Count" />
                        <Line 
                          yAxisId="right" 
                          type="monotone" 
                          dataKey="salesValue" 
                          stroke="#ef4444" 
                          strokeWidth={3} 
                          dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                          name="Sales Value" 
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} lg={6}>
              <Card sx={{ height: 400 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    Business Trend (Daily)
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Daily sales value (Lakhs) and units (Crores)
                  </Typography>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={dailyBusinessTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Bar yAxisId="left" dataKey="units" fill="#22c55e" name="Units (Crores)" />
                        <Line 
                          yAxisId="right" 
                          type="monotone" 
                          dataKey="salesValue" 
                          stroke="#8b5cf6" 
                          strokeWidth={3} 
                          dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                          name="Sales Value (Lakhs)" 
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Other tabs content would go here */}
        {activeTab === 1 && (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h5" color="text.secondary">
              Performance Analytics Coming Soon
            </Typography>
          </Box>
        )}

        {activeTab === 2 && (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h5" color="text.secondary">
              Module Reports Coming Soon
            </Typography>
          </Box>
        )}

        {activeTab === 3 && (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h5" color="text.secondary">
              Advanced Analytics Coming Soon
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
