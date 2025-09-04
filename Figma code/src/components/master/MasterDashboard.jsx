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
  Inventory2,
  Business,
  Receipt,
  Category,
  Person,
  LocalShipping,
  Settings,
  Tune,
  FilterAlt,
  Loyalty,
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
} from "@mui/icons-material";

export function MasterDashboard({ themeSettings = { variant: 'best', mode: 'light' }, onBack }) {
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
  const masterStats = {
    totalRecords: 10247,
    activeRecords: 9784,
    inactiveRecords: 463,
    recentlyUpdated: 156,
    syncStatus: 'healthy',
    lastSync: '2 minutes ago',
    dataQuality: 96.8,
    integrationHealth: 98.2
  };

  const moduleStats = [
    { id: 'product', name: 'Products', total: 2847, active: 2695, inactive: 152, trend: '+12%', color: '#1976d2', icon: Inventory2 },
    { id: 'item', name: 'Items', total: 5694, active: 5456, inactive: 238, trend: '+8%', color: '#f57c00', icon: Category },
    { id: 'supplier', name: 'Suppliers', total: 789, active: 734, inactive: 55, trend: '+5%', color: '#388e3c', icon: Business },
    { id: 'product-attributes', name: 'Attributes', total: 342, active: 325, inactive: 17, trend: '+15%', color: '#e65100', icon: Tune },
    { id: 'brand', name: 'Brands', total: 156, active: 142, inactive: 14, trend: '+3%', color: '#7b1fa2', icon: Loyalty },
    { id: 'agent', name: 'Agents', total: 124, active: 118, inactive: 6, trend: '+7%', color: '#00796b', icon: Person },
    { id: 'attribute-filter', name: 'Filters', total: 89, active: 84, inactive: 5, trend: '+10%', color: '#6a1b9a', icon: FilterAlt },
    { id: 'transport', name: 'Transport', total: 67, active: 58, inactive: 9, trend: '+2%', color: '#5d4037', icon: LocalShipping },
    { id: 'tax', name: 'Tax Config', total: 28, active: 25, inactive: 3, trend: '0%', color: '#d32f2f', icon: Receipt },
    { id: 'configuration', name: 'Config', total: 195, active: 189, inactive: 6, trend: '+1%', color: '#455a64', icon: Settings },
  ];

  const recentActivities = [
    { id: 1, action: 'Product catalog updated', module: 'Product', time: '5 min ago', type: 'update', status: 'success' },
    { id: 2, action: 'New supplier added', module: 'Supplier', time: '12 min ago', type: 'create', status: 'success' },
    { id: 3, action: 'Tax rate configuration', module: 'Tax', time: '18 min ago', type: 'config', status: 'success' },
    { id: 4, action: 'Brand logo upload failed', module: 'Brand', time: '25 min ago', type: 'upload', status: 'error' },
    { id: 5, action: 'Agent territory updated', module: 'Agent', time: '32 min ago', type: 'update', status: 'success' },
    { id: 6, action: 'Attribute sync completed', module: 'Attributes', time: '45 min ago', type: 'sync', status: 'success' },
  ];

  const dataQualityMetrics = [
    { metric: 'Completeness', score: 94.5, status: 'good', color: '#4caf50' },
    { metric: 'Accuracy', score: 98.2, status: 'excellent', color: '#4caf50' },
    { metric: 'Consistency', score: 89.7, status: 'good', color: '#4caf50' },
    { metric: 'Validity', score: 96.8, status: 'excellent', color: '#4caf50' },
    { metric: 'Uniqueness', score: 87.3, status: 'warning', color: '#ff9800' },
    { metric: 'Timeliness', score: 92.1, status: 'good', color: '#4caf50' },
  ];

  const systemHealth = [
    { component: 'Database', status: 'healthy', uptime: '99.9%', latency: '12ms' },
    { component: 'API Gateway', status: 'healthy', uptime: '99.8%', latency: '8ms' },
    { component: 'Cache Layer', status: 'healthy', uptime: '99.9%', latency: '2ms' },
    { component: 'Search Engine', status: 'warning', uptime: '98.5%', latency: '45ms' },
    { component: 'File Storage', status: 'healthy', uptime: '99.7%', latency: '15ms' },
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
                  Master Data Dashboard
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: isDark ? '#cccccc' : '#666666',
                  }}
                >
                  Comprehensive overview of master data health and statistics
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
                {refreshing ? 'Syncing...' : 'Refresh'}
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
              <Sync sx={{ color: themeColors.accent }} />
            </Badge>
            <Typography variant="body2" sx={{ color: isDark ? '#ffffff' : '#2c2c2c' }}>
              System Status: <strong>Healthy</strong> • Last sync: {masterStats.lastSync} • Data Quality: {masterStats.dataQuality}%
            </Typography>
          </Box>
        </Box>
      </Fade>

      {/* Key Metrics */}
      <Grow in={true} timeout={1000} style={{ transitionDelay: '200ms' }}>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Total Records',
              masterStats.totalRecords.toLocaleString(),
              'Across all modules',
              <Assessment sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#1976d2',
              '+5.2%'
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Active Records',
              masterStats.activeRecords.toLocaleString(),
              'Currently in use',
              <CheckCircle sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#4caf50',
              '+3.8%'
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Data Quality',
              `${masterStats.dataQuality}%`,
              'Overall quality score',
              <Speed sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#ff9800',
              '+0.5%'
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderStatCard(
              'Integration Health',
              `${masterStats.integrationHealth}%`,
              'System connectivity',
              <Analytics sx={{ fontSize: 24, color: '#ffffff' }} />,
              '#6a1b9a',
              '+1.2%'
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
          <Tab label="Data Quality" />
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
            <Grid container spacing={3}>
              {dataQualityMetrics.map((metric, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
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
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="h6" sx={{ color: isDark ? '#ffffff' : '#2c2c2c' }}>
                          {metric.metric}
                        </Typography>
                        <Chip
                          label={metric.status}
                          size="small"
                          sx={{
                            backgroundColor: alpha(metric.color, 0.1),
                            color: metric.color,
                            textTransform: 'capitalize',
                            borderRadius: isAdvanced ? '2px' : isBest ? '8px' : '4px',
                          }}
                        />
                      </Box>
                      
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: 700,
                          color: metric.color,
                          mb: 1,
                        }}
                      >
                        {metric.score}%
                      </Typography>
                      
                      <LinearProgress
                        variant="determinate"
                        value={metric.score}
                        sx={{
                          height: 6,
                          borderRadius: isAdvanced ? '0px' : isBest ? '6px' : '3px',
                          backgroundColor: alpha(metric.color, 0.1),
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: metric.color,
                            borderRadius: isAdvanced ? '0px' : isBest ? '6px' : '3px',
                          },
                        }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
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
                    <TableCell sx={{ fontWeight: 600 }}>Latency</TableCell>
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
                      <TableCell>{component.latency}</TableCell>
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
                        backgroundColor: activity.status === 'success' ? '#4caf50' : '#f44336',
                      }}
                    >
                      {activity.status === 'success' ? 
                        <CheckCircle sx={{ fontSize: 16 }} /> : 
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