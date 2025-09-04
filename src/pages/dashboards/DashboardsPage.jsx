import React, { useState, useRef, useEffect } from 'react';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Badge,
  LinearProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from '@mui/material';
import {
  LineChart,
  BarChart,
  ChartContainer,
  ChartsXAxis,
  ChartsYAxis,
  ChartsLegend,
  ChartsGrid,
  ChartsTooltip,
} from '@mui/x-charts';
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
  ShowChart,
  CloudSync,
  CloudOff,
  Warehouse,
  CreditCard,
  AccountCircle,
  Work,
  Group,
  Cake,
  PersonAdd,
  Close,
  Warning,
  CheckCircle,
  Schedule,
  PieChart,
  AttachMoney,
  BusinessCenter,
  Assignment,
} from '@mui/icons-material';
import { BarChart as MuiBarChart, LineChart as MuiLineChart, PieChart as MuiPieChart } from '@mui/x-charts';
import { DataGrid } from '@mui/x-data-grid';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// Error Boundary Component
class DashboardErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Warning sx={{ fontSize: 48, color: 'warning.main', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Dashboard Error
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Something went wrong while loading the dashboard. Please refresh the page.
          </Typography>
          <Button 
            variant="contained" 
            onClick={() => window.location.reload()}
            startIcon={<Refresh />}
          >
            Refresh Page
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

// Store locations with performance multipliers
const storeLocations = [
  { id: 'all', name: 'All Stores', multiplier: 1.0 },
  { id: 'chennai-main', name: 'Chennai - Main Branch', multiplier: 1.2 },
  { id: 'chennai-express', name: 'Chennai - Express Avenue', multiplier: 0.9 },
  { id: 'coimbatore', name: 'Coimbatore Store', multiplier: 0.8 },
  { id: 'madurai', name: 'Madurai Branch', multiplier: 0.7 },
  { id: 'trichy', name: 'Trichy Outlet', multiplier: 0.6 },
  { id: 'salem', name: 'Salem Store', multiplier: 0.5 },
  { id: 'tirunelveli', name: 'Tirunelveli Branch', multiplier: 0.4 },
  { id: 'vellore', name: 'Vellore Store', multiplier: 0.6 },
  { id: 'erode', name: 'Erode Outlet', multiplier: 0.5 },
  { id: 'thanjavur', name: 'Thanjavur Branch', multiplier: 0.4 },
  { id: 'kanyakumari', name: 'Kanyakumari Store', multiplier: 0.3 }
];

function DashboardsPage() {
  // Hook to make MUI X Charts fill available card width
  const useContainerWidth = () => {
    const ref = useRef(null);
    const [width, setWidth] = useState(0);
    useEffect(() => {
      if (!ref.current) return;
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const newWidth = entry.contentRect.width;
            setWidth(newWidth);
        }
      });
      observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);
    return [ref, width];
  };

  // Theme and state management
  const theme = useTheme();
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [realtimeData, setRealtimeData] = useState({});
  const [isOnline, setIsOnline] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState([new Date(), new Date()]);
  
  // Dialog states
  const [totalSalesDialogOpen, setTotalSalesDialogOpen] = useState(false);
  const [totalOrdersDialogOpen, setTotalOrdersDialogOpen] = useState(false);
  const [avgOrderDialogOpen, setAvgOrderDialogOpen] = useState(false);
  const [totalCustomersDialogOpen, setTotalCustomersDialogOpen] = useState(false);
  const [totalReturnsDialogOpen, setTotalReturnsDialogOpen] = useState(false);

  // Store multiplier for selected location
  const locationMultiplier = storeLocations.find(loc => loc.id === selectedLocation)?.multiplier || 1.0;

  // Real-time data simulation effect
  useEffect(() => {
    if (!isOnline) return; // Don't update when offline
    
    const interval = setInterval(() => {
      const now = new Date();
      const variation = (Math.random() - 0.5) * 0.1; // ±5% variation
      
      setRealtimeData(prev => ({
        ...prev,
        lastUpdate: now,
        totalSales: Math.round((485000 + (Math.random() * 20000 - 10000)) * locationMultiplier),
        totalOrders: Math.round((1247 + (Math.random() * 100 - 50)) * locationMultiplier),
        avgOrderValue: Math.round((389 + (Math.random() * 50 - 25)) * locationMultiplier),
        totalCustomers: Math.round((892 + (Math.random() * 50 - 25)) * locationMultiplier),
        totalReturns: Math.round((23 + (Math.random() * 10 - 5)) * locationMultiplier),
        salesGrowth: 12.5 + variation * 10,
        ordersGrowth: 8.3 + variation * 10,
        avgOrderGrowth: -2.1 + variation * 10,
        customersGrowth: 15.7 + variation * 10,
        returnsGrowth: -5.2 + variation * 10
      }));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [locationMultiplier, isOnline]);

  // Responsive chart component
  const ResponsiveChart = ({ children, minHeight = 200 }) => {
    const [ref, width] = useContainerWidth();
    
    const computedHeight = Math.max(minHeight, Math.min(400, width * 0.4));
    
    return (
      <Box ref={ref} sx={{ width: '100%', flexGrow: 1, minHeight: computedHeight }}>
        {React.cloneElement(children, { width, height: computedHeight })}
      </Box>
    );
  };

  // Location-aware chart data generator
  const generateLocationAwareData = (baseData, locationId) => {
    const multiplier = storeLocations.find(loc => loc.id === locationId)?.multiplier || 1.0;
    return baseData.map(item => ({
      ...item,
      value: Math.round(item.value * multiplier * (0.9 + Math.random() * 0.2)) // ±10% variation
    }));
  };

  // Combined/Combo Chart Component with animations
  const ResponsiveComboChart = ({ salesData, trendData, height = 300 }) => {
    const [animationComplete, setAnimationComplete] = useState(false);
    
    useEffect(() => {
      const timer = setTimeout(() => setAnimationComplete(true), 1000);
      return () => clearTimeout(timer);
    }, [salesData, trendData]);

    const processedSalesData = generateLocationAwareData(salesData, selectedLocation);
    const processedTrendData = generateLocationAwareData(trendData, selectedLocation);

    return (
      <Box 
        sx={{ 
          width: '100%', 
          height: height,
          transition: 'all 0.3s ease-in-out',
          opacity: animationComplete ? 1 : 0.7
        }}
      >
        <LineChart
          dataset={processedSalesData.map((sale, index) => ({
            time: sale.label,
            sales: sale.value,
            trend: processedTrendData[index]?.value || 0
          }))}
          xAxis={[{ 
            dataKey: 'time', 
            scaleType: 'point',
            label: selectedLocation === 'all' ? 'Time (All Stores)' : `Time (${storeLocations.find(loc => loc.id === selectedLocation)?.name})`
          }]}
          yAxis={[
            { 
              id: 'sales',
              label: 'Sales (₹)',
              labelStyle: { fill: theme.palette.primary.main }
            },
            { 
              id: 'trend',
              orientation: 'right',
              label: 'Trend Value',
              labelStyle: { fill: theme.palette.secondary.main }
            }
          ]}
          series={[
            {
              dataKey: 'sales',
              yAxisKey: 'sales',
              color: theme.palette.primary.main,
              area: true,
              curve: 'linear',
              label: 'Sales Amount'
            },
            {
              dataKey: 'trend',
              yAxisKey: 'trend',
              color: theme.palette.secondary.main,
              curve: 'linear',
              label: 'Business Trend'
            }
          ]}
          width={undefined}
          height={height}
          margin={{ left: 80, right: 80, top: 20, bottom: 60 }}
          grid={{ horizontal: true, vertical: true }}
          slotProps={{
            legend: {
              direction: 'row',
              position: { vertical: 'top', horizontal: 'middle' },
              padding: 0,
            },
          }}
        />
      </Box>
    );
  };

  // Enhanced metric cards data with real-time updates
  const getMetricCardsData = () => [
    {
      title: 'Total Sales',
      value: `₹${(realtimeData.totalSales || 485000).toLocaleString()}`,
      change: `+${(realtimeData.salesGrowth || 12.5).toFixed(1)}%`,
      trend: 'up',
      icon: AttachMoney,
      color: theme.palette.success.main,
      onClick: () => setTotalSalesDialogOpen(true)
    },
    {
      title: 'Total Orders',
      value: (realtimeData.totalOrders || 1247).toLocaleString(),
      change: `+${(realtimeData.ordersGrowth || 8.3).toFixed(1)}%`,
      trend: 'up',
      icon: ShoppingCart,
      color: theme.palette.info.main,
      onClick: () => setTotalOrdersDialogOpen(true)
    },
    {
      title: 'Avg Order Value',
      value: `₹${(realtimeData.avgOrderValue || 389).toLocaleString()}`,
      change: `${(realtimeData.avgOrderGrowth || -2.1).toFixed(1)}%`,
      trend: (realtimeData.avgOrderGrowth || -2.1) >= 0 ? 'up' : 'down',
      icon: BusinessCenter,
      color: (realtimeData.avgOrderGrowth || -2.1) >= 0 ? theme.palette.success.main : theme.palette.error.main,
      onClick: () => setAvgOrderDialogOpen(true)
    },
    {
      title: 'Total Customers',
      value: (realtimeData.totalCustomers || 892).toLocaleString(),
      change: `+${(realtimeData.customersGrowth || 15.7).toFixed(1)}%`,
      trend: 'up',
      icon: People,
      color: theme.palette.warning.main,
      onClick: () => setTotalCustomersDialogOpen(true)
    },
    {
      title: 'Total Returns',
      value: (realtimeData.totalReturns || 23).toLocaleString(),
      change: `${(realtimeData.returnsGrowth || -5.2).toFixed(1)}%`,
      trend: (realtimeData.returnsGrowth || -5.2) >= 0 ? 'up' : 'down',
      icon: Receipt,
      color: (realtimeData.returnsGrowth || -5.2) >= 0 ? theme.palette.error.main : theme.palette.success.main,
      onClick: () => setTotalReturnsDialogOpen(true)
    }
  ];

  // Enhanced metric card component
  const MetricCard = ({ title, value, change, trend, icon: Icon, color, onClick }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
      <Card 
        sx={{ 
          height: '100%',
          borderRadius: '1px',
          boxShadow: isHovered ? theme.shadows[8] : theme.shadows[2],
          transition: 'all 0.3s ease-in-out',
          transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
          cursor: 'pointer',
          background: `linear-gradient(135deg, ${alpha(color, 0.05)} 0%, ${alpha(color, 0.1)} 100%)`,
          border: `1px solid ${alpha(color, 0.2)}`,
          '&:hover': {
            boxShadow: theme.shadows[12],
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
            <Box>
              <Typography 
                variant="body2" 
                color="text.secondary" 
                sx={{ 
                  fontWeight: 500,
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  fontSize: '0.75rem'
                }}
              >
                {title}
              </Typography>
            </Box>
            <Box
              sx={{
                p: 1,
                borderRadius: '12px',
                backgroundColor: alpha(color, 0.1),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon sx={{ color, fontSize: 24 }} />
            </Box>
          </Box>
          
          <Box sx={{ textAlign: 'left', mb: 1 }}>
            <Typography 
              variant="h4" 
              component="div" 
              sx={{ 
                fontWeight: 700,
                color: 'text.primary',
                lineHeight: 1.2,
                fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
              }}
            >
              {value}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" justifyContent="flex-start" mt="auto">
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                px: 1,
                py: 0.5,
                borderRadius: '16px',
                backgroundColor: trend === 'up' 
                  ? alpha(theme.palette.success.main, 0.1)
                  : alpha(theme.palette.error.main, 0.1),
              }}
            >
              {trend === 'up' ? (
                <TrendingUp sx={{ color: theme.palette.success.main, fontSize: 16, mr: 0.5 }} />
              ) : (
                <TrendingDown sx={{ color: theme.palette.error.main, fontSize: 16, mr: 0.5 }} />
              )}
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600,
                  color: trend === 'up' ? theme.palette.success.main : theme.palette.error.main,
                  fontSize: '0.875rem'
                }}
              >
                {change}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  };

  // Generate location-aware data for charts
  const salesData = [
    { label: '9 AM', value: 25000 },
    { label: '10 AM', value: 35000 },
    { label: '11 AM', value: 45000 },
    { label: '12 PM', value: 65000 },
    { label: '1 PM', value: 55000 },
    { label: '2 PM', value: 75000 },
    { label: '3 PM', value: 85000 },
    { label: '4 PM', value: 95000 }
  ];

  const businessTrendData = [
    { label: 'Jan', value: 320000 },
    { label: 'Feb', value: 350000 },
    { label: 'Mar', value: 380000 },
    { label: 'Apr', value: 420000 },
    { label: 'May', value: 450000 },
    { label: 'Jun', value: 485000 }
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ 
        p: { xs: 1, sm: 1.5, md: 2 }, 
        backgroundColor: '#f8f9fa', 
        minHeight: '100vh',
        width: '100%',
        maxWidth: '100vw',
        overflowX: 'hidden'
      }}>
        {/* Enhanced Compact Header Section */}
        <Box mb={{ xs: 2, sm: 3, md: 4 }}>
          {/* Compact Header Card with Title and Controls */}
          <Card 
            sx={{ 
              borderRadius: '16px', 
              boxShadow: theme.shadows[2],
              border: `1px solid ${alpha(theme.palette.divider, 0.12)}`,
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.03)} 0%, ${alpha(theme.palette.secondary.main, 0.03)} 100%)`,
              overflow: 'hidden'
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
              <Grid container spacing={2} alignItems="center" justifyContent="space-between">
                
                {/* Left Section: Title and Search */}
                <Grid item xs={12} sm={6} md={4}>
                  <Box display="flex" alignItems="center" gap={2}>
                    {/* Dashboard Title with Icon */}
                    <Box display="flex" alignItems="center" gap={1.5}>
                      <Box 
                        sx={{
                          p: 1,
                          borderRadius: '12px',
                          backgroundColor: alpha(theme.palette.primary.main, 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Dashboard sx={{ color: theme.palette.primary.main, fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography 
                          variant="h6" 
                          component="h1" 
                          sx={{ 
                            fontWeight: 700,
                            color: 'text.primary',
                            fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.4rem' },
                            lineHeight: 1.2
                          }}
                        >
                          Business Intelligence Dashboard
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                          Comprehensive analytics for {selectedLocation === 'all' ? 'All Locations' : storeLocations.find(loc => loc.id === selectedLocation)?.name}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>

                {/* Center Section: Search and Date Range */}
                <Grid item xs={12} sm={6} md={4}>
                  <Box display="flex" gap={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
                    {/* Extra Compact Search */}
                    <TextField
                      size="small"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search sx={{ color: 'action.active', fontSize: 16 }} />
                          </InputAdornment>
                        ),
                        sx: { 
                          borderRadius: '8px',
                          '& input': {
                            padding: '6px 8px',
                            fontSize: '0.8rem'
                          }
                        }
                      }}
                      sx={{
                        width: 130,
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: alpha(theme.palette.background.paper, 0.8),
                          '&:hover': {
                            backgroundColor: theme.palette.background.paper,
                          }
                        }
                      }}
                    />
                    
                    {/* Date Range - Extra Compact */}
                    <Box display="flex" gap={0.5} alignItems="center">
                      <DatePicker
                        label="From"
                        value={dateRange[0]}
                        onChange={(newValue) => setDateRange([newValue, dateRange[1]])}
                        renderInput={(params) => (
                          <TextField 
                            {...params} 
                            size="small" 
                            sx={{ 
                              width: 85,
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                backgroundColor: alpha(theme.palette.background.paper, 0.8),
                                fontSize: '0.8rem',
                                '& input': {
                                  padding: '6px 8px',
                                  fontSize: '0.75rem'
                                }
                              },
                              '& .MuiInputLabel-root': {
                                fontSize: '0.75rem',
                                transform: 'translate(8px, 10px) scale(1)'
                              },
                              '& .MuiInputLabel-shrink': {
                                transform: 'translate(8px, -6px) scale(0.75)'
                              }
                            }} 
                          />
                        )}
                      />
                      <Typography variant="caption" color="text.secondary" sx={{ mx: 0.5, fontSize: '0.7rem' }}>–</Typography>
                      <DatePicker
                        label="To"
                        value={dateRange[1]}
                        onChange={(newValue) => setDateRange([dateRange[0], newValue])}
                        renderInput={(params) => (
                          <TextField 
                            {...params} 
                            size="small" 
                            sx={{ 
                              width: 85,
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                backgroundColor: alpha(theme.palette.background.paper, 0.8),
                                fontSize: '0.8rem',
                                '& input': {
                                  padding: '6px 8px',
                                  fontSize: '0.75rem'
                                }
                              },
                              '& .MuiInputLabel-root': {
                                fontSize: '0.75rem',
                                transform: 'translate(8px, 10px) scale(1)'
                              },
                              '& .MuiInputLabel-shrink': {
                                transform: 'translate(8px, -6px) scale(0.75)'
                              }
                            }} 
                          />
                        )}
                      />
                    </Box>
                  </Box>
                </Grid>

                {/* Right Section: Location, Status & Actions */}
                <Grid item xs={12} sm={12} md={4}>
                  <Box display="flex" gap={1} alignItems="center" justifyContent={{ xs: 'flex-start', md: 'flex-end' }} sx={{ flexWrap: 'wrap' }}>
                    
                    {/* Store Location Selector - Extra Compact */}
                    <FormControl size="small" sx={{ minWidth: 100 }}>
                      <InputLabel sx={{ fontSize: '0.75rem' }}>Location</InputLabel>
                      <Select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        label="Location"
                        startAdornment={<LocationOn sx={{ mr: 0.5, color: 'action.active', fontSize: 14 }} />}
                        sx={{
                          borderRadius: '8px',
                          backgroundColor: alpha(theme.palette.background.paper, 0.8),
                          fontSize: '0.8rem',
                          '& .MuiSelect-select': {
                            padding: '6px 8px',
                            fontSize: '0.75rem'
                          },
                          '&:hover': {
                            backgroundColor: theme.palette.background.paper,
                          }
                        }}
                      >
                        {storeLocations.map((location) => (
                          <MenuItem key={location.id} value={location.id}>
                            <Box display="flex" alignItems="center" gap={1}>
                              <LocationOn sx={{ fontSize: 14, color: 'action.active' }} />
                              <Typography variant="body2">
                                {location.id === 'all' ? 'All Stores' : location.name.split(' - ')[0]}
                              </Typography>
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    {/* Clickable Live Data Status - Extra Compact */}
                    <Tooltip title={`Click to ${isOnline ? 'go offline' : 'go online'}`}>
                      <Chip
                        icon={isOnline ? <CloudSync sx={{ fontSize: 14 }} /> : <CloudOff sx={{ fontSize: 14 }} />}
                        label={isOnline ? "Live" : "Off"}
                        color={isOnline ? "success" : "error"}
                        variant="filled"
                        size="small"
                        clickable
                        onClick={() => setIsOnline(!isOnline)}
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 24,
                          boxShadow: theme.shadows[1],
                          cursor: 'pointer',
                          '& .MuiChip-label': {
                            px: 1,
                            fontSize: '0.7rem'
                          },
                          '&:hover': {
                            transform: 'scale(1.05)',
                            boxShadow: theme.shadows[2]
                          },
                          transition: 'all 0.2s ease-in-out'
                        }}
                      />
                    </Tooltip>
                      
                    {realtimeData.lastUpdate && isOnline && (
                      <Box display="flex" alignItems="center" gap={0.25}>
                        <Schedule sx={{ fontSize: 10, color: 'action.active' }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 400, fontSize: '0.65rem' }}>
                          {realtimeData.lastUpdate.toLocaleTimeString()}
                        </Typography>
                      </Box>
                    )}

                    {/* Only Refresh Button */}
                    <Tooltip title="Refresh Dashboard">
                      <IconButton
                        onClick={() => window.location.reload()}
                        size="small"
                        sx={{ 
                          borderRadius: '6px',
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.23)}`,
                          backgroundColor: alpha(theme.palette.primary.main, 0.05),
                          padding: '4px',
                          minWidth: 'unset',
                          '&:hover': {
                            backgroundColor: alpha(theme.palette.primary.main, 0.1),
                            transform: 'scale(1.05)'
                          },
                          transition: 'all 0.2s ease-in-out'
                        }}
                      >
                        <Refresh sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Grid>

              </Grid>
            </CardContent>
          </Card>
        </Box>

        {/* Enhanced Metric Cards Grid */}
        <Grid container spacing={3} sx={{ mt: 0 }}>
          {getMetricCardsData().map((metric, index) => (
            <Grid item xs={12} sm={6} md={2.4} lg={2.4} xl={12} key={index} sx={{ display: 'flex' }}>
              <MetricCard {...metric} />
            </Grid>
          ))}
        </Grid>

        {/* Enhanced Charts Section */}
        <Grid container spacing={3} sx={{ mt: 3 }}>
          {/* Sales Graph (Hourly) */}
          <Grid item xs={12} lg={8}>
            <Card sx={{ height: '100%', borderRadius: '1px', boxShadow: theme.shadows[2] }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Sales Graph (Hourly)
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedLocation === 'all' ? 'All Stores Combined' : storeLocations.find(loc => loc.id === selectedLocation)?.name}
                    </Typography>
                  </Box>
                  <Box display="flex" gap={1}>
                    <IconButton size="small">
                      <FilterList />
                    </IconButton>
                    <IconButton size="small">
                      <MoreVert />
                    </IconButton>
                  </Box>
                </Box>
                
                <ResponsiveChart minHeight={320}>
                  <ResponsiveComboChart 
                    salesData={salesData}
                    trendData={businessTrendData.slice(0, 8)} // Match length for combo
                    height={320}
                  />
                </ResponsiveChart>
              </CardContent>
            </Card>
          </Grid>

          {/* Business Trend (Daily) */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ height: '100%', borderRadius: '1px', boxShadow: theme.shadows[2] }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Business Trend (Daily)
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Monthly Overview
                    </Typography>
                  </Box>
                  <IconButton size="small">
                    <Timeline />
                  </IconButton>
                </Box>
                
                <ResponsiveChart minHeight={320}>
                  <BarChart
                    dataset={generateLocationAwareData(businessTrendData, selectedLocation).map(item => ({
                      month: item.label,
                      value: item.value
                    }))}
                    xAxis={[{ 
                      dataKey: 'month', 
                      scaleType: 'band',
                      label: 'Month'
                    }]}
                    yAxis={[{ 
                      label: 'Revenue (₹)',
                      labelStyle: { fill: theme.palette.text.secondary }
                    }]}
                    series={[{
                      dataKey: 'value',
                      color: theme.palette.primary.main,
                      label: 'Monthly Revenue'
                    }]}
                    width={undefined}
                    height={320}
                    margin={{ left: 80, right: 20, top: 20, bottom: 60 }}
                    grid={{ horizontal: true }}
                  />
                </ResponsiveChart>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Enhanced Summary Tables Section */}
        <Grid container spacing={3} sx={{ mt: 3 }}>
          {/* Daily Sales Summary Table */}
          <Grid item xs={12} lg={8}>
            <Card sx={{ borderRadius: '1px', boxShadow: theme.shadows[2] }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Daily Sales Summary
                  </Typography>
                  <Button variant="outlined" size="small" startIcon={<Assessment />}>
                    View Report
                  </Button>
                </Box>
                
                <Box sx={{ height: 300, width: '100%' }}>
                  <DataGrid
                    rows={[
                      { 
                        id: 1, 
                        time: '9:00 AM', 
                        orders: Math.round(45 * locationMultiplier), 
                        revenue: Math.round(25000 * locationMultiplier), 
                        customers: Math.round(38 * locationMultiplier),
                        status: 'Completed'
                      },
                      { 
                        id: 2, 
                        time: '10:00 AM', 
                        orders: Math.round(62 * locationMultiplier), 
                        revenue: Math.round(35000 * locationMultiplier), 
                        customers: Math.round(54 * locationMultiplier),
                        status: 'Completed'
                      },
                      { 
                        id: 3, 
                        time: '11:00 AM', 
                        orders: Math.round(78 * locationMultiplier), 
                        revenue: Math.round(45000 * locationMultiplier), 
                        customers: Math.round(67 * locationMultiplier),
                        status: 'Completed'
                      },
                      { 
                        id: 4, 
                        time: '12:00 PM', 
                        orders: Math.round(95 * locationMultiplier), 
                        revenue: Math.round(65000 * locationMultiplier), 
                        customers: Math.round(82 * locationMultiplier),
                        status: 'Completed'
                      },
                      { 
                        id: 5, 
                        time: '1:00 PM', 
                        orders: Math.round(87 * locationMultiplier), 
                        revenue: Math.round(55000 * locationMultiplier), 
                        customers: Math.round(75 * locationMultiplier),
                        status: 'Completed'
                      },
                      { 
                        id: 6, 
                        time: '2:00 PM', 
                        orders: Math.round(112 * locationMultiplier), 
                        revenue: Math.round(75000 * locationMultiplier), 
                        customers: Math.round(98 * locationMultiplier),
                        status: 'In Progress'
                      }
                    ]}
                    columns={[
                      { field: 'time', headerName: 'Time', width: 120, headerAlign: 'center', align: 'center' },
                      { field: 'orders', headerName: 'Orders', width: 100, headerAlign: 'center', align: 'center' },
                      { 
                        field: 'revenue', 
                        headerName: 'Revenue (₹)', 
                        width: 140, 
                        headerAlign: 'center', 
                        align: 'center',
                        renderCell: (params) => `₹${params.value.toLocaleString()}`
                      },
                      { field: 'customers', headerName: 'Customers', width: 120, headerAlign: 'center', align: 'center' },
                      { 
                        field: 'status', 
                        headerName: 'Status', 
                        width: 130, 
                        headerAlign: 'center', 
                        align: 'center',
                        renderCell: (params) => (
                          <Chip 
                            label={params.value} 
                            color={params.value === 'Completed' ? 'success' : 'warning'}
                            size="small"
                            variant="outlined"
                          />
                        )
                      }
                    ]}
                    pageSize={10}
                    rowsPerPageOptions={[5, 10, 20]}
                    disableSelectionOnClick
                    sx={{
                      '& .MuiDataGrid-columnHeaders': {
                        backgroundColor: alpha(theme.palette.primary.main, 0.05),
                        borderRadius: '1px',
                      },
                      '& .MuiDataGrid-cell': {
                        borderColor: alpha(theme.palette.divider, 0.1),
                      },
                      '& .MuiDataGrid-row:hover': {
                        backgroundColor: alpha(theme.palette.primary.main, 0.02),
                      }
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Settlement Details */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ borderRadius: '1px', boxShadow: theme.shadows[2] }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Settlement Details
                  </Typography>
                  <IconButton size="small">
                    <CreditCard />
                  </IconButton>
                </Box>
                
                <Box sx={{ height: 300, width: '100%' }}>
                  <DataGrid
                    rows={[
                      { 
                        id: 1, 
                        method: 'Cash', 
                        amount: Math.round(125000 * locationMultiplier), 
                        count: Math.round(245 * locationMultiplier),
                        status: 'Settled'
                      },
                      { 
                        id: 2, 
                        method: 'Card', 
                        amount: Math.round(285000 * locationMultiplier), 
                        count: Math.round(412 * locationMultiplier),
                        status: 'Settled'
                      },
                      { 
                        id: 3, 
                        method: 'UPI', 
                        amount: Math.round(65000 * locationMultiplier), 
                        count: Math.round(156 * locationMultiplier),
                        status: 'Pending'
                      },
                      { 
                        id: 4, 
                        method: 'Wallet', 
                        amount: Math.round(10000 * locationMultiplier), 
                        count: Math.round(28 * locationMultiplier),
                        status: 'Settled'
                      }
                    ]}
                    columns={[
                      { field: 'method', headerName: 'Method', width: 80, headerAlign: 'center', align: 'center' },
                      { 
                        field: 'amount', 
                        headerName: 'Amount', 
                        width: 90, 
                        headerAlign: 'center', 
                        align: 'center',
                        renderCell: (params) => `₹${Math.round(params.value / 1000)}K`
                      },
                      { field: 'count', headerName: 'Count', width: 70, headerAlign: 'center', align: 'center' },
                      { 
                        field: 'status', 
                        headerName: 'Status', 
                        width: 90, 
                        headerAlign: 'center', 
                        align: 'center',
                        renderCell: (params) => (
                          <Chip 
                            label={params.value} 
                            color={params.value === 'Settled' ? 'success' : 'warning'}
                            size="small"
                            variant="outlined"
                          />
                        )
                      }
                    ]}
                    pageSize={10}
                    rowsPerPageOptions={[5, 10]}
                    disableSelectionOnClick
                    hideFooter
                    sx={{
                      '& .MuiDataGrid-columnHeaders': {
                        backgroundColor: alpha(theme.palette.secondary.main, 0.05),
                        borderRadius: '1px',
                      },
                      '& .MuiDataGrid-cell': {
                        borderColor: alpha(theme.palette.divider, 0.1),
                        fontSize: '0.875rem'
                      },
                      '& .MuiDataGrid-row:hover': {
                        backgroundColor: alpha(theme.palette.secondary.main, 0.02),
                      }
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* All Dialog Components */}
        
        {/* Total Sales Dialog */}
        <Dialog 
          open={totalSalesDialogOpen} 
          onClose={() => setTotalSalesDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <AttachMoney sx={{ color: 'success.main' }} />
            Total Sales Details
          </DialogTitle>
          <DialogContent>
            <TableContainer component={Paper} sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: alpha(theme.palette.success.main, 0.1) }}>
                    <TableCell><strong>Product Category</strong></TableCell>
                    <TableCell align="right"><strong>Units Sold</strong></TableCell>
                    <TableCell align="right"><strong>Revenue</strong></TableCell>
                    <TableCell align="right"><strong>Growth</strong></TableCell>
                    <TableCell align="right"><strong>Margin</strong></TableCell>
                    <TableCell align="right"><strong>Target %</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Cotton Textiles</strong></TableCell>
                    <TableCell align="right">1,245</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹285,000</TableCell>
                    <TableCell align="right">+15.2%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>25%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>95%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Silk Fabrics</strong></TableCell>
                    <TableCell align="right">456</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹125,000</TableCell>
                    <TableCell align="right">+8.7%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>35%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>78%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Synthetic Blends</strong></TableCell>
                    <TableCell align="right">892</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹75,000</TableCell>
                    <TableCell align="right">+12.3%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>20%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>88%</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTotalSalesDialogOpen(false)} variant="outlined">
              Close
            </Button>
            <Button variant="contained" startIcon={<Assignment />}>
              Export Report
            </Button>
          </DialogActions>
        </Dialog>

        {/* Total Orders Dialog */}
        <Dialog 
          open={totalOrdersDialogOpen} 
          onClose={() => setTotalOrdersDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ShoppingCart sx={{ color: 'info.main' }} />
            Total Orders Analysis
          </DialogTitle>
          <DialogContent>
            <TableContainer component={Paper} sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: alpha(theme.palette.info.main, 0.1) }}>
                    <TableCell><strong>Order Type</strong></TableCell>
                    <TableCell align="right"><strong>Count</strong></TableCell>
                    <TableCell align="right"><strong>Value</strong></TableCell>
                    <TableCell align="right"><strong>Status</strong></TableCell>
                    <TableCell align="right"><strong>Processing Time</strong></TableCell>
                    <TableCell align="right"><strong>Priority</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Bulk Orders</strong></TableCell>
                    <TableCell align="right">124</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹325,000</TableCell>
                    <TableCell align="right">Processing</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>2-3 days</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.error.main, fontWeight: 600 }}>High</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Retail Orders</strong></TableCell>
                    <TableCell align="right">892</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹135,000</TableCell>
                    <TableCell align="right">Delivered</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>Same day</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>Medium</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Custom Orders</strong></TableCell>
                    <TableCell align="right">231</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹25,000</TableCell>
                    <TableCell align="right">In Production</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>5-7 days</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>Low</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTotalOrdersDialogOpen(false)} variant="outlined">
              Close
            </Button>
            <Button variant="contained" startIcon={<Assignment />}>
              Export Report
            </Button>
          </DialogActions>
        </Dialog>

        {/* Average Order Value Dialog */}
        <Dialog 
          open={avgOrderDialogOpen} 
          onClose={() => setAvgOrderDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <BusinessCenter sx={{ color: 'primary.main' }} />
            Average Order Value Analysis
          </DialogTitle>
          <DialogContent>
            <TableContainer component={Paper} sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.1) }}>
                    <TableCell><strong>Customer Segment</strong></TableCell>
                    <TableCell align="right"><strong>Orders</strong></TableCell>
                    <TableCell align="right"><strong>Avg Value</strong></TableCell>
                    <TableCell align="right"><strong>Trend</strong></TableCell>
                    <TableCell align="right"><strong>Satisfaction</strong></TableCell>
                    <TableCell align="right"><strong>Loyalty Score</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Premium Customers</strong></TableCell>
                    <TableCell align="right">145</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹1,250</TableCell>
                    <TableCell align="right">+5.8%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>Excellent</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>95%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Regular Customers</strong></TableCell>
                    <TableCell align="right">756</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹425</TableCell>
                    <TableCell align="right">-1.2%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>Good</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>78%</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>New Customers</strong></TableCell>
                    <TableCell align="right">346</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹185</TableCell>
                    <TableCell align="right">+12.5%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>Fair</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.error.main, fontWeight: 600 }}>45%</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAvgOrderDialogOpen(false)} variant="outlined">
              Close
            </Button>
            <Button variant="contained" startIcon={<Assignment />}>
              Export Report
            </Button>
          </DialogActions>
        </Dialog>

        {/* Total Customers Dialog */}
        <Dialog 
          open={totalCustomersDialogOpen} 
          onClose={() => setTotalCustomersDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <People sx={{ color: 'warning.main' }} />
            Customer Analytics
          </DialogTitle>
          <DialogContent>
            <TableContainer component={Paper} sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: alpha(theme.palette.warning.main, 0.1) }}>
                    <TableCell><strong>Customer Category</strong></TableCell>
                    <TableCell align="right"><strong>Count</strong></TableCell>
                    <TableCell align="right"><strong>Revenue Contribution</strong></TableCell>
                    <TableCell align="right"><strong>Activity</strong></TableCell>
                    <TableCell align="right"><strong>Retention Rate</strong></TableCell>
                    <TableCell align="right"><strong>Acquisition Cost</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell><strong>VIP Members</strong></TableCell>
                    <TableCell align="right">89</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹245,000</TableCell>
                    <TableCell align="right">Very High</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>98%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹125</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Regular Members</strong></TableCell>
                    <TableCell align="right">487</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹185,000</TableCell>
                    <TableCell align="right">High</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>85%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>₹89</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>New Visitors</strong></TableCell>
                    <TableCell align="right">316</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹55,000</TableCell>
                    <TableCell align="right">Medium</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.error.main, fontWeight: 600 }}>45%</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.error.main, fontWeight: 600 }}>₹245</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTotalCustomersDialogOpen(false)} variant="outlined">
              Close
            </Button>
            <Button variant="contained" startIcon={<Assignment />}>
              Export Report
            </Button>
          </DialogActions>
        </Dialog>

        {/* Total Returns Dialog */}
        <Dialog 
          open={totalReturnsDialogOpen} 
          onClose={() => setTotalReturnsDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Receipt sx={{ color: 'error.main' }} />
            Returns Analysis
          </DialogTitle>
          <DialogContent>
            <TableContainer component={Paper} sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: alpha(theme.palette.error.main, 0.1) }}>
                    <TableCell><strong>Return Category</strong></TableCell>
                    <TableCell align="right"><strong>Count</strong></TableCell>
                    <TableCell align="right"><strong>Value</strong></TableCell>
                    <TableCell align="right"><strong>Reason</strong></TableCell>
                    <TableCell align="right"><strong>Status</strong></TableCell>
                    <TableCell align="right"><strong>Refund</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Quality Issues</strong></TableCell>
                    <TableCell align="right">12</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.error.main, fontWeight: 600 }}>₹15,600</TableCell>
                    <TableCell align="right">Defective</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>Processed</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>₹15,600</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Size/Fit Issues</strong></TableCell>
                    <TableCell align="right">8</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.error.main, fontWeight: 600 }}>₹4,200</TableCell>
                    <TableCell align="right">Wrong Size</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>Processing</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>₹4,200</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Others</strong></TableCell>
                    <TableCell align="right">2</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.error.main, fontWeight: 600 }}>₹2,500</TableCell>
                    <TableCell align="right">Damaged</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>In Review</TableCell>
                    <TableCell align="right" sx={{ color: theme.palette.warning.main, fontWeight: 600 }}>₹0</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTotalReturnsDialogOpen(false)} variant="outlined">
              Close
            </Button>
            <Button variant="contained" startIcon={<Assignment />}>
              Export Report
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </LocalizationProvider>
  );
}

// Wrap DashboardsPage with Error Boundary
const DashboardsPageWithErrorBoundary = () => {
  return (
    <DashboardErrorBoundary>
      <DashboardsPage />
    </DashboardErrorBoundary>
  );
};

export default DashboardsPageWithErrorBoundary;
