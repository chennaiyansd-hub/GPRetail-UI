import React, { useState } from 'react';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  useTheme,
  alpha,
  IconButton,
  Tooltip,
  Paper,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  Stack,
  Divider,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Dashboard,
  TrendingUp,
  TrendingDown,
  Inventory,
  People,
  ShoppingCart,
  AccountBalance,
  Store,
  Analytics,
  Refresh,
  Search,
  CalendarToday,
  LocationOn,
  Receipt,
  FilterList,
  MoreVert,
  Circle,
  Assessment,
  Timeline,
  BarChart,
  ShowChart,
} from '@mui/icons-material';
import { BarChart as MuiBarChart, LineChart as MuiLineChart } from '@mui/x-charts';

function DashboardsPage() {
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);
  const [liveData, setLiveData] = useState(true);

  // Dashboard Header Data
  const headerInfo = {
    title: 'Business Intelligence Dashboard',
    subtitle: 'Comprehensive business analytics and insights for All Locations',
    dateRange: '25/10/2021 - 25/10/2021',
    lastUpdate: '5:00:43 PM'
  };

  // Overview Metrics (Top Cards) - Matching the design
  const overviewMetrics = [
    {
      title: 'Total Bills',
      value: '₹680,142',
      subtitle: '668 bills (492 unsettled)',
      trend: 'up',
      trendValue: '12.5% from last month',
      color: '#6c757d',
      bgColor: '#f8f9fa',
      icon: Receipt,
    },
    {
      title: 'Settlement',
      value: '₹723,605',
      subtitle: '',
      trend: 'up',
      trendValue: '8.2% from last month',
      color: '#28a745',
      bgColor: '#d4edda',
      icon: AccountBalance,
    },
    {
      title: 'Employees',
      value: '56/56',
      subtitle: 'Present/Total',
      trend: 'up',
      trendValue: '3.8% from last month',
      color: '#fd7e14',
      bgColor: '#fff3cd',
      icon: People,
    },
    {
      title: 'Stock Value',
      value: '₹42,542,750',
      subtitle: '₹64,820,043',
      trend: 'down',
      trendValue: '2.1% from last month',
      color: '#6c757d',
      bgColor: '#f8f9fa',
      icon: Inventory,
    },
  ];

  // Sales Graph Data (Hourly) - Matching the chart data
  const salesGraphData = {
    xAxis: ['7 AM', '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM'],
    billCount: [10, 15, 20, 35, 45, 50, 65, 70, 55, 48, 42, 35, 25, 20, 15],
    salesValue: [75000, 112500, 150000, 262500, 337500, 375000, 487500, 525000, 412500, 360000, 315000, 262500, 187500, 150000, 112500],
  };

  // Business Trend Data (Daily) - Matching the trend chart
  const businessTrendData = {
    xAxis: ['Oct 19', 'Oct 20', 'Oct 21', 'Oct 22', 'Oct 23', 'Oct 24', 'Oct 25', 'Oct 26', 'Oct 27'],
    salesValue: [2.1, 1.8, 4.2, 3.8, 4.5, 5.2, 4.8, 5.1, 4.9], // in Lakhs
    units: [1.6, 1.4, 2.8, 2.4, 3.2, 3.6, 3.2, 3.8, 3.4], // in Crores
    trend: [4.2, 4.5, 4.8, 5.8, 6.2, 7.8, 7.4, 7.6, 7.8],
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const CustomMetricCard = ({ metric }) => (
    <Card 
      elevation={1}
      sx={{
        height: '140px',
        background: metric.bgColor,
        border: `1px solid ${alpha(metric.color, 0.2)}`,
        borderRadius: '4px',
        transition: 'all 0.3s ease',
        '&:hover': {
          elevation: 3,
          transform: 'translateY(-2px)',
        }
      }}
    >
      <CardContent sx={{ p: 2.5, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box display="flex" alignItems="flex-start" justifyContent="space-between">
          <Box>
            <Typography variant="h5" fontWeight={700} color="text.primary" mb={0.5}>
              {metric.value}
            </Typography>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              {metric.title}
            </Typography>
            {metric.subtitle && (
              <Typography variant="caption" color="text.secondary">
                {metric.subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              bgcolor: metric.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Circle sx={{ color: 'white', fontSize: 16 }} />
          </Box>
        </Box>
        
        {metric.trend && (
          <Box display="flex" alignItems="center" gap={1} mt={1}>
            {metric.trend === 'up' ? (
              <TrendingUp fontSize="small" sx={{ color: '#28a745' }} />
            ) : (
              <TrendingDown fontSize="small" sx={{ color: '#dc3545' }} />
            )}
            <Typography 
              variant="caption" 
              sx={{ 
                color: metric.trend === 'up' ? '#28a745' : '#dc3545',
                fontWeight: 600 
              }}
            >
              {metric.trendValue}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3, backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Header Section */}
      <Box mb={4}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={3}>
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary" mb={1}>
              {headerInfo.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={2}>
              {headerInfo.subtitle}
            </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={2}>
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              size="small"
              sx={{ borderColor: '#4285f4', color: '#4285f4' }}
            >
              Refresh
            </Button>
            
            <Box display="flex" alignItems="center" gap={1} sx={{ 
              bgcolor: 'background.paper', 
              px: 2, 
              py: 1, 
              borderRadius: 1,
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`
            }}>
              <CalendarToday fontSize="small" color="action" />
              <Typography variant="body2" fontWeight={500}>
                {headerInfo.dateRange}
              </Typography>
            </Box>

            <Button
              variant="contained"
              size="small"
              sx={{ bgcolor: '#4285f4', '&:hover': { bgcolor: '#3367d6' } }}
            >
              All Locations
            </Button>

            <Box display="flex" alignItems="center" gap={1}>
              <Circle sx={{ fontSize: 8, color: '#28a745' }} />
              <Typography variant="caption" fontWeight={600} color="#28a745">
                Live Data
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {headerInfo.lastUpdate}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Search and Filters */}
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <TextField
            placeholder="Search..."
            size="small"
            sx={{ width: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Navigation Tabs */}
        <Tabs
          value={selectedTab}
          onChange={handleTabChange}
          sx={{
            '& .MuiTab-root': {
              fontWeight: 600,
              textTransform: 'none',
              minHeight: 48,
              color: '#6c757d',
              '&.Mui-selected': {
                color: '#495057',
              }
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#007bff',
            }
          }}
        >
          <Tab label="Overview" />
          <Tab label="Performance" />
          <Tab label="Module Reports" />
          <Tab label="Analytics" />
        </Tabs>
      </Box>

      {/* Main Dashboard Content */}
      <Grid container spacing={3}>
        {/* Overview Metrics Cards */}
        {overviewMetrics.map((metric, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <CustomMetricCard metric={metric} />
          </Grid>
        ))}

        {/* Sales Graph (Hourly) */}
        <Grid item xs={12} lg={6}>
          <Card elevation={1} sx={{ height: 420, borderRadius: 1 }}>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                  <Typography variant="h6" fontWeight={600} color="text.primary">
                    Sales Graph (Hourly)
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Bill count and sales value throughout the day
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ height: 320 }}>
                <MuiBarChart
                  xAxis={[{
                    scaleType: 'band',
                    data: salesGraphData.xAxis,
                    tickLabelStyle: {
                      fontSize: 12,
                      fill: '#6c757d',
                    }
                  }]}
                  yAxis={[
                    {
                      id: 'leftAxis',
                      scaleType: 'linear',
                      min: 0,
                      max: 80,
                      tickLabelStyle: {
                        fontSize: 12,
                        fill: '#6c757d',
                      }
                    },
                    {
                      id: 'rightAxis',
                      scaleType: 'linear',
                      min: 0,
                      max: 300000,
                      tickLabelStyle: {
                        fontSize: 12,
                        fill: '#6c757d',
                      }
                    }
                  ]}
                  series={[
                    {
                      data: salesGraphData.billCount,
                      label: 'Bill Count',
                      color: '#007bff',
                      yAxisKey: 'leftAxis',
                    },
                  ]}
                  height={320}
                  margin={{ left: 60, right: 60, top: 20, bottom: 60 }}
                  grid={{ horizontal: true }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Business Trend (Daily) */}
        <Grid item xs={12} lg={6}>
          <Card elevation={1} sx={{ height: 420, borderRadius: 1 }}>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                  <Typography variant="h6" fontWeight={600} color="text.primary">
                    Business Trend (Daily)
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Daily sales value (Lakhs) and units (Crores)
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ height: 320, position: 'relative' }}>
                <MuiBarChart
                  xAxis={[{
                    scaleType: 'band',
                    data: businessTrendData.xAxis,
                    tickLabelStyle: {
                      fontSize: 12,
                      fill: '#6c757d',
                    }
                  }]}
                  series={[
                    {
                      data: businessTrendData.salesValue,
                      label: 'Sales (Lakhs)',
                      color: '#28a745',
                      stack: 'sales',
                    },
                    {
                      data: businessTrendData.units,
                      label: 'Units (Crores)',
                      color: '#fd7e14',
                      stack: 'sales',
                    },
                  ]}
                  height={320}
                  margin={{ left: 60, right: 60, top: 20, bottom: 60 }}
                  grid={{ horizontal: true }}
                />
                
                <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}>
                  <MuiLineChart
                    xAxis={[{
                      scaleType: 'band',
                      data: businessTrendData.xAxis,
                    }]}
                    series={[
                      {
                        data: businessTrendData.trend,
                        label: 'Trend',
                        color: '#9c27b0',
                        curve: 'linear',
                      },
                    ]}
                    height={320}
                    margin={{ left: 60, right: 60, top: 20, bottom: 60 }}
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default DashboardsPage;
