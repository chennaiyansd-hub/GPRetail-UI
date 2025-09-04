import { useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Button,
  Chip,
  Stack,
  LinearProgress,
  Avatar,
  Divider,
  useMediaQuery,
  alpha,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Badge,
  Tooltip,
  CircularProgress,
  Fade,
  Grow,
  Slide,
} from "@mui/material";
import {
  ArrowBack,
  TrendingUp,
  TrendingDown,
  Assessment,
  Speed,
  Storefront,
  Inventory,
  PointOfSale,
  People,
  MonetizationOn,
  CheckCircle,
  Warning,
  Error,
  Schedule,
  Refresh,
  Download,
  Upload,
  Sync,
  Notifications,
  Analytics,
  LocalOffer,
  ShoppingCart,
  Group,
} from "@mui/icons-material";

export function StoreDashboard({ themeSettings = { variant: 'best', mode: 'light' }, onBack }) {
  const [currentTab, setCurrentTab] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isDark = themeSettings.mode === 'dark';
  const isAdvanced = themeSettings.variant === 'advanced';
  const isBest = themeSettings.variant === 'best';

  // Theme-specific colors
  const getThemeColors = () => {
    if (isAdvanced) {
      return {
        background: isDark ? '#0a0a0a' : '#fafafa',
        cardBg: isDark ? '#1a1a1a' : '#ffffff',
        accent: isDark ? '#00e5ff' : '#1a237e',
        neon: '#00e5ff',
        cyber: '#ff6d00',
        tech: '#3f51b5'
      };
    } else if (isBest) {
      return {
        background: isDark ? '#1a0d1f' : '#f8f5ff',
        cardBg: isDark ? '#2d1b30' : '#ffffff',
        accent: isDark ? '#ba68c8' : '#6a1b9a',
        diamond: '#e1bee7',
        luxury: '#ad1457',
        premium: '#4a148c'
      };
    } else {
      return {
        background: isDark ? '#121212' : '#f5f5f5',
        cardBg: isDark ? '#1e1e1e' : '#ffffff',
        accent: isDark ? '#90caf9' : '#1976d2'
      };
    }
  };

  const themeColors = getThemeColors();

  // Mock data for dashboard
  const storeStats = {
    totalSales: 156750,
    todaysSales: 12450,
    totalCustomers: 2847,
    activeStores: 24,
    inventoryValue: 847650,
    staffMembers: 156,
    avgTransactionValue: 87.50,
    conversionRate: 67.8
  };

  const moduleStats = [
    { id: 'locations', name: 'Store Locations', total: 24, active: 22, inactive: 2, trend: '+2%', color: '#1976d2', icon: Storefront },
    { id: 'inventory', name: 'Inventory', total: 15647, active: 14892, inactive: 755, trend: '+5%', color: '#7b1fa2', icon: Inventory },
    { id: 'pos', name: 'POS Systems', total: 12, active: 11, inactive: 1, trend: '+8%', color: '#f57c00', icon: PointOfSale },
    { id: 'staff', name: 'Staff', total: 156, active: 142, inactive: 14, trend: '+3%', color: '#d32f2f', icon: People },
    { id: 'analytics', name: 'Analytics', total: 87, active: 84, inactive: 3, trend: '+12%', color: '#388e3c', icon: Analytics },
    { id: 'promotions', name: 'Promotions', total: 45, active: 38, inactive: 7, trend: '+15%', color: '#00796b', icon: LocalOffer },
    { id: 'cash', name: 'Cash Management', total: 89, active: 87, inactive: 2, trend: '+4%', color: '#455a64', icon: MonetizationOn },
    { id: 'display', name: 'Product Display', total: 234, active: 221, inactive: 13, trend: '+6%', color: '#e65100', icon: ShoppingCart },
  ];

  const recentActivities = [
    { id: 1, action: 'New sale completed', module: 'POS System', time: '2 min ago', type: 'sale', status: 'success' },
    { id: 2, action: 'Staff member clocked in', module: 'Staff Management', time: '8 min ago', type: 'checkin', status: 'success' },
    { id: 3, action: 'Inventory alert triggered', module: 'Inventory', time: '15 min ago', type: 'alert', status: 'warning' },
    { id: 4, action: 'New promotion activated', module: 'Promotions', time: '22 min ago', type: 'promotion', status: 'success' },
    { id: 5, action: 'Customer loyalty points awarded', module: 'Customer Management', time: '28 min ago', type: 'loyalty', status: 'success' },
    { id: 6, action: 'Daily cash reconciliation', module: 'Cash Management', time: '35 min ago', type: 'finance', status: 'success' },
  ];

  const storePerformance = [
    { store: 'Main Street Store', sales: 45600, customers: 324, performance: 94.5, status: 'excellent', color: '#4caf50' },
    { store: 'Mall Location', sales: 38950, customers: 287, performance: 89.2, status: 'good', color: '#4caf50' },
    { store: 'Downtown Branch', sales: 35420, customers: 268, performance: 85.7, status: 'good', color: '#4caf50' },
    { store: 'Suburb Store', sales: 24380, customers: 189, performance: 78.3, status: 'fair', color: '#ff9800' },
    { store: 'New Location', sales: 12400, customers: 95, performance: 65.2, status: 'needs attention', color: '#f44336' },
  ];

  const systemHealth = [
    { component: 'POS Systems', status: 'healthy', uptime: '99.9%', transactions: '12,847' },
    { component: 'Inventory System', status: 'healthy', uptime: '99.7%', updates: '2,456' },
    { component: 'Payment Gateway', status: 'healthy', uptime: '99.8%', processed: '8,923' },
    { component: 'Staff Portal', status: 'warning', uptime: '98.2%', logins: '156' },
    { component: 'Customer App', status: 'healthy', uptime: '99.6%', users: '4,785' },
  ];

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const renderStatCard = (title, value, subtitle, icon, color, trend) => (
    <Card
      sx={{
        height: '100%',
        background: isBest && !isDark ? 
          'linear-gradient(145deg, #ffffff 0%, rgba(248, 245, 255, 0.5) 100%)' : 
          themeColors.cardBg,
        border: isAdvanced ? 
          `1px solid ${isDark ? themeColors.tech : themeColors.neon}` :
          isBest ?
          `1px solid ${themeColors.diamond}` :
          `1px solid ${isDark ? '#333' : '#e0e0e0'}`,
        borderRadius: isAdvanced ? '2px' : isBest ? '20px' : '12px',
        boxShadow: isBest ? 
          `0 8px 32px ${alpha(color, 0.15)}` :
          isAdvanced ?
          `2px 2px 0px ${isDark ? themeColors.tech : themeColors.neon}` :
          '0 2px 12px rgba(0,0,0,0.08)',
        backdropFilter: isBest ? 'blur(20px)' : 'none',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: isBest ? 'translateY(-4px)' : isAdvanced ? 'translate(2px, 2px)' : 'translateY(-2px)',
          boxShadow: isBest ?
            `0 16px 48px ${alpha(color, 0.25)}` :
            isAdvanced ?
            `6px 6px 0px ${isDark ? themeColors.cyber : themeColors.tech}` :
            `0 8px 30px ${alpha(color, 0.2)}`,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: isAdvanced ? '4px' : isBest ? '12px' : '8px',
              background: `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.7)} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </Box>
          {trend && (
            <Chip
              label={trend}
              size="small"
              color={trend.startsWith('+') ? 'success' : trend.startsWith('-') ? 'error' : 'default'}
              sx={{
                fontWeight: 600,
                borderRadius: isAdvanced ? '2px' : isBest ? '10px' : '4px',
              }}
            />
          )}
        </Box>
        
        <Typography
          variant="h4"
          sx={{
            fontWeight: isBest ? 400 : 700,
            color: isDark ? '#ffffff' : '#2c2c2c',
            mb: 1,
            fontFamily: isBest ? '"Playfair Display", serif' : isAdvanced ? '"JetBrains Mono", monospace' : 'inherit',
          }}
        >
          {value}
        </Typography>
        
        <Typography
          variant="h6"
          sx={{
            fontWeight: 500,
            color: isDark ? '#ffffff' : '#2c2c2c',
            mb: 0.5,
          }}
        >
          {title}
        </Typography>
        
        <Typography
          variant="body2"
          sx={{
            color: isDark ? '#cccccc' : '#666666',
          }}
        >
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );

  const renderModuleCard = (module) => (
    <Card
      key={module.id}
      sx={{
        background: isBest && !isDark ? 
          'linear-gradient(145deg, #ffffff 0%, rgba(248, 245, 255, 0.5) 100%)' : 
          themeColors.cardBg,
        border: isAdvanced ? 
          `1px solid ${isDark ? themeColors.tech : themeColors.neon}` :
          isBest ?
          `1px solid ${themeColors.diamond}` :
          `1px solid ${isDark ? '#333' : '#e0e0e0'}`,
        borderRadius: isAdvanced ? '2px' : isBest ? '16px' : '8px',
        backdropFilter: isBest ? 'blur(20px)' : 'none',
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: isAdvanced ? '2px' : isBest ? '8px' : '6px',
                backgroundColor: module.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <module.icon sx={{ fontSize: 18, color: '#ffffff' }} />
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: isDark ? '#ffffff' : '#2c2c2c' }}>
                {module.name}
              </Typography>
              <Typography variant="caption" sx={{ color: isDark ? '#cccccc' : '#666666' }}>
                {module.total.toLocaleString()} records
              </Typography>
            </Box>
          </Box>
          <Chip
            label={module.trend}
            size="small"
            color={module.trend.startsWith('+') ? 'success' : 'default'}
            sx={{ fontWeight: 600, borderRadius: isAdvanced ? '2px' : isBest ? '8px' : '4px' }}
          />
        </Box>
        
        <LinearProgress
          variant="determinate"
          value={(module.active / module.total) * 100}
          sx={{
            height: 4,
            borderRadius: isAdvanced ? '0px' : isBest ? '4px' : '2px',
            backgroundColor: alpha(module.color, 0.1),
            '& .MuiLinearProgress-bar': {
              backgroundColor: module.color,
              borderRadius: isAdvanced ? '0px' : isBest ? '4px' : '2px',
            },
          }}
        />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <Typography variant="caption" sx={{ color: '#4caf50', fontWeight: 500 }}>
            Active: {module.active.toLocaleString()}
          </Typography>
          <Typography variant="caption" sx={{ color: '#f44336', fontWeight: 500 }}>
            Inactive: {module.inactive.toLocaleString()}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header */}
      <Fade in={true} timeout={800}>
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton 
                onClick={onBack}
                sx={{
                  background: alpha(themeColors.accent, 0.1),
                  borderRadius: isAdvanced ? '2px' : isBest ? '12px' : '8px',
                  '&:hover': {
                    background: alpha(themeColors.accent, 0.2),
                  },
                }}
              >
                <ArrowBack sx={{ color: themeColors.accent }} />
              </IconButton>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: isBest ? 400 : 600,
                    color: isDark ? '#ffffff' : '#2c2c2c',
                    mb: 1,
                    fontFamily: isBest ? '"Playfair Display", serif' : isAdvanced ? '"JetBrains Mono", monospace' : 'inherit',
                  }}
                >
                  Store Management Dashboard
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: isDark ? '#cccccc' : '#666666',
                  }}
                >
                  Real-time overview of all store operations and performance metrics
                </Typography>
              </Box>
            </Box>
            
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                startIcon={refreshing ? <CircularProgress size={16} /> : <Refresh />}
                onClick={handleRefresh}
                disabled={refreshing}
                sx={{
                  borderRadius: isAdvanced ? '2px' : isBest ? '12px' : '8px',
                  borderColor: themeColors.accent,
                  color: themeColors.accent,
                }}
              >
                {refreshing ? 'Updating...' : 'Refresh'}
              </Button>
              <Button
                variant="contained"
                startIcon={<Download />}
                sx={{
                  background: isBest ? 
                    'linear-gradient(135deg, #6a1b9a 0%, #ad1457 100%)' : 
                    themeColors.accent,
                  borderRadius: isAdvanced ? '2px' : isBest ? '12px' : '8px',
                }}
              >
                Export
              </Button>
            </Stack>
          </Box>

          {/* Status Bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              p: 2,
              background: alpha(themeColors.accent, 0.05),
              borderRadius: isAdvanced ? '2px' : isBest ? '16px' : '8px',
              border: `1px solid ${alpha(themeColors.accent, 0.1)}`,
            }}
          >
            <Badge color="success" variant="dot">
              <Storefront sx={{ color: themeColors.accent }} />
            </Badge>
            <Typography variant="body2" sx={{ color: isDark ? '#ffffff' : '#2c2c2c' }}>
              All Stores Operational • {storeStats.activeStores} locations active • Today's sales: ${storeStats.todaysSales.toLocaleString()}
            </Typography>
          </Box>
        </Box>
      </Fade>

      {/* Key Metrics */}
      <Grow in={true} timeout={1000} style={{ transitionDelay: '200ms' }}>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Total Sales',
              `$${storeStats.totalSales.toLocaleString()}`,
              'This month',
              <MonetizationOn sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#4caf50',
              '+12.5%'
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Active Customers',
              storeStats.totalCustomers.toLocaleString(),
              'Registered members',
              <Group sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#1976d2',
              '+8.3%'
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Inventory Value',
              `$${storeStats.inventoryValue.toLocaleString()}`,
              'Current stock value',
              <Inventory sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#ff9800',
              '+2.1%'
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Conversion Rate',
              `${storeStats.conversionRate}%`,
              'Visitor to customer',
              <TrendingUp sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#6a1b9a',
              '+3.7%'
            )}
          </Grid>
        </Grid>
      </Grow>

      {/* Tabs */}
      <Box sx={{ mb: 3 }}>
        <Tabs
          value={currentTab}
          onChange={(e, newValue) => setCurrentTab(newValue)}
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              borderRadius: isAdvanced ? '2px 2px 0 0' : isBest ? '12px 12px 0 0' : '8px 8px 0 0',
            },
            '& .Mui-selected': {
              color: themeColors.accent,
            },
            '& .MuiTabs-indicator': {
              backgroundColor: themeColors.accent,
              height: isAdvanced ? 4 : isBest ? 3 : 2,
            },
          }}
        >
          <Tab label="Module Overview" />
          <Tab label="Store Performance" />
          <Tab label="System Health" />
          <Tab label="Recent Activity" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      <Fade in={true} key={currentTab} timeout={600}>
        <Box>
          {currentTab === 0 && (
            <Grid container spacing={2}>
              {moduleStats.map((module) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={module.id}>
                  {renderModuleCard(module)}
                </Grid>
              ))}
            </Grid>
          )}

          {currentTab === 1 && (
            <TableContainer
              component={Paper}
              sx={{
                background: themeColors.cardBg,
                border: isAdvanced ? 
                  `1px solid ${isDark ? themeColors.tech : themeColors.neon}` :
                  isBest ?
                  `1px solid ${themeColors.diamond}` :
                  `1px solid ${isDark ? '#333' : '#e0e0e0'}`,
                borderRadius: isAdvanced ? '2px' : isBest ? '16px' : '8px',
                backdropFilter: isBest ? 'blur(20px)' : 'none',
              }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Store Location</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Sales</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Customers</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Performance</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {storePerformance.map((store, index) => (
                    <TableRow key={index}>
                      <TableCell>{store.store}</TableCell>
                      <TableCell>${store.sales.toLocaleString()}</TableCell>
                      <TableCell>{store.customers}</TableCell>
                      <TableCell>{store.performance}%</TableCell>
                      <TableCell>
                        <Chip
                          label={store.status}
                          size="small"
                          sx={{
                            backgroundColor: alpha(store.color, 0.1),
                            color: store.color,
                            textTransform: 'capitalize',
                            borderRadius: isAdvanced ? '2px' : isBest ? '8px' : '4px',
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {currentTab === 2 && (
            <TableContainer
              component={Paper}
              sx={{
                background: themeColors.cardBg,
                border: isAdvanced ? 
                  `1px solid ${isDark ? themeColors.tech : themeColors.neon}` :
                  isBest ?
                  `1px solid ${themeColors.diamond}` :
                  `1px solid ${isDark ? '#333' : '#e0e0e0'}`,
                borderRadius: isAdvanced ? '2px' : isBest ? '16px' : '8px',
                backdropFilter: isBest ? 'blur(20px)' : 'none',
              }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Component</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Uptime</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Activity</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {systemHealth.map((component, index) => (
                    <TableRow key={index}>
                      <TableCell>{component.component}</TableCell>
                      <TableCell>
                        <Chip
                          label={component.status}
                          size="small"
                          color={component.status === 'healthy' ? 'success' : 'warning'}
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </TableCell>
                      <TableCell>{component.uptime}</TableCell>
                      <TableCell>
                        {component.transactions && `${component.transactions} transactions`}
                        {component.updates && `${component.updates} updates`}
                        {component.processed && `${component.processed} processed`}
                        {component.logins && `${component.logins} logins`}
                        {component.users && `${component.users} active users`}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {currentTab === 3 && (
            <List
              sx={{
                background: themeColors.cardBg,
                border: isAdvanced ? 
                  `1px solid ${isDark ? themeColors.tech : themeColors.neon}` :
                  isBest ?
                  `1px solid ${themeColors.diamond}` :
                  `1px solid ${isDark ? '#333' : '#e0e0e0'}`,
                borderRadius: isAdvanced ? '2px' : isBest ? '16px' : '8px',
                backdropFilter: isBest ? 'blur(20px)' : 'none',
                p: 1,
              }}
            >
              {recentActivities.map((activity, index) => (
                <ListItem
                  key={activity.id}
                  sx={{
                    borderRadius: isAdvanced ? '2px' : isBest ? '12px' : '8px',
                    mb: 1,
                    '&:hover': {
                      backgroundColor: alpha(themeColors.accent, 0.05),
                    },
                  }}
                >
                  <ListItemIcon>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        backgroundColor: activity.status === 'success' ? '#4caf50' : 
                                        activity.status === 'warning' ? '#ff9800' : '#f44336',
                      }}
                    >
                      {activity.status === 'success' ? 
                        <CheckCircle sx={{ fontSize: 16 }} /> : 
                        activity.status === 'warning' ?
                        <Warning sx={{ fontSize: 16 }} /> :
                        <Error sx={{ fontSize: 16 }} />
                      }
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText
                    primary={activity.action}
                    secondary={`${activity.module} • ${activity.time}`}
                    primaryTypographyProps={{
                      sx: { color: isDark ? '#ffffff' : '#2c2c2c' }
                    }}
                  />
                  <ListItemSecondaryAction>
                    <Chip
                      label={activity.type}
                      size="small"
                      variant="outlined"
                      sx={{
                        textTransform: 'capitalize',
                        borderRadius: isAdvanced ? '2px' : isBest ? '8px' : '4px',
                      }}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          )}
        </Box>
      </Fade>
    </Box>
  );
}