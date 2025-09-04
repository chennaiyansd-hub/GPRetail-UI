import { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  InputAdornment,
  Button,
  Chip,
  IconButton,
  Badge
} from "@mui/material";
import {
  TrendingUp,
  TrendingDown,
  Receipt,
  AttachMoney,
  People,
  Inventory,
  Warehouse,
  CalendarToday,
  Search,
  Refresh,
  Wifi,
  WifiOff,
  Notifications,
  ShoppingCart,
  Store,
  Analytics,
  Business
} from "@mui/icons-material";

// Enhanced Metric Card Component using inline CSS
const MetricCard = ({ title, value, subtitle, icon: Icon, trend, change, iconColor = '#42a5f5', iconBgColor = '#e3f2fd' }) => (
  <Card sx={{
    height: '100%',
    borderRadius: 3,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
    border: '1px solid #f0f0f0',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      transform: 'translateY(-2px)',
    }
  }}>
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1, fontSize: '0.875rem', fontWeight: 500 }}>
            {title}
          </Typography>
          <Box sx={{ mb: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.2, mb: 0.5 }}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {change && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
              {trend === 'up' ? (
                <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
              ) : (
                <TrendingDown sx={{ fontSize: 16, color: 'error.main' }} />
              )}
              <Typography variant="caption" sx={{ fontWeight: 500, color: trend === 'up' ? 'success.main' : 'error.main', fontSize: '0.75rem' }}>
                {Math.abs(change)}% from last month
              </Typography>
            </Box>
          )}
        </Box>
        <Avatar sx={{ width: 48, height: 48, bgcolor: iconBgColor, color: iconColor }}>
          <Icon sx={{ fontSize: 24 }} />
        </Avatar>
      </Box>
    </CardContent>
  </Card>
);

// Settlement Table Component
const SettlementTable = ({ data }) => (
  <Card sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)' }}>
    <CardContent sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: '#2c2c2c' }}>
        Payment Method Settlement
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#666666' }}>Method</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#666666' }}>Amount</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#666666' }}>Percentage</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#666666' }}>Progress</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index} sx={{ '&:hover': { backgroundColor: '#f8fafc' } }}>
                <TableCell sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: row.amount < 0 ? '#ef4444' : '#10b981'
                    }} />
                    {row.type}
                  </Box>
                </TableCell>
                <TableCell align="right" sx={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: row.amount < 0 ? '#ef4444' : '#2c2c2c'
                }}>
                  ₹{Math.abs(row.amount).toLocaleString()}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: '0.875rem', fontWeight: 500, color: '#2c2c2c' }}>
                  {row.percentage}%
                </TableCell>
                <TableCell align="center">
                  <LinearProgress
                    variant="determinate"
                    value={Math.abs(row.percentage)}
                    sx={{
                      width: 60,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: '#f1f5f9',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: row.amount < 0 ? '#ef4444' : '#10b981',
                        borderRadius: 3
                      }
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </CardContent>
  </Card>
);

// Quick Action Card Component
const QuickActionCard = ({ title, description, icon: Icon, onClick }) => (
  <Card sx={{
    borderRadius: 3,
    border: '2px dashed #d1d5db',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
    '&:hover': { 
      borderColor: '#42a5f5', 
      backgroundColor: '#f8fafc',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px rgba(66, 165, 245, 0.15)'
    }
  }} onClick={onClick}>
    <CardContent sx={{ p: 4, textAlign: 'center' }}>
      <Icon sx={{ fontSize: 48, color: '#9ca3af', mb: 2 }} />
      <Typography variant="h6" sx={{ fontWeight: 500, mb: 1, color: '#2c2c2c' }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: '#666666' }}>
        {description}
      </Typography>
    </CardContent>
  </Card>
);

// Main Enhanced Figma Dashboard Component
export function EnhancedFigmaDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      setLastUpdateTime(new Date());
    }, 3000);
    return () => clearInterval(interval);
  }, [isLive]);

  const salesData = { totalSales: 576176.00, billCount: 1247, settlementStatus: 'Completed' };
  const settlementData = [
    { type: 'Cash', amount: 125000, percentage: 22 },
    { type: 'Card', amount: 180000, percentage: 31 },
    { type: 'UPI', amount: 150000, percentage: 26 },
    { type: 'Credit', amount: 85000, percentage: 15 },
    { type: 'Return', amount: -12000, percentage: -2 },
    { type: 'Discount', amount: -8000, percentage: -1 }
  ];

  const warehouseData = {
    stockValue: 2450000,
    warehouses: [
      { name: 'Main Warehouse', value: 1200000, percentage: 49 },
      { name: 'Store A', value: 650000, percentage: 27 },
      { name: 'Store B', value: 400000, percentage: 16 },
      { name: 'Store C', value: 200000, percentage: 8 }
    ]
  };

  const employeeData = {
    totalEmployees: 156,
    presentToday: 142,
    newJoiningToday: 2,
    newJoiningMonth: 8,
    birthdays: 3,
    anniversaries: 1
  };

  return (
    <Box sx={{ 
      p: 3, 
      backgroundColor: '#f8f9fa', 
      minHeight: '100vh',
      fontFamily: 'Roboto, Arial, sans-serif'
    }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ 
              fontWeight: 600, 
              color: '#2c2c2c', 
              mb: 0.5,
              fontSize: '2rem',
              lineHeight: 1.4
            }}>
              Multi-Store & Multi-Warehouse Dashboard
            </Typography>
            <Typography variant="body1" sx={{ 
              color: '#666666',
              fontSize: '1rem',
              lineHeight: 1.6
            }}>
              Professional MUI X components for comprehensive business analytics
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button 
              variant="outlined" 
              size="small" 
              startIcon={<Refresh />} 
              sx={{ 
                fontSize: '0.875rem',
                borderRadius: 2,
                textTransform: 'none',
                borderColor: '#e0e0e0',
                color: '#666666',
                '&:hover': {
                  borderColor: '#42a5f5',
                  backgroundColor: 'rgba(66, 165, 245, 0.04)'
                }
              }}
            >
              Refresh
            </Button>
            
            <TextField
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarToday sx={{ fontSize: 16, color: '#666666' }} />
                  </InputAdornment>
                )
              }}
              sx={{ 
                '& .MuiInputBase-root': { 
                  fontSize: '0.875rem',
                  borderRadius: 2,
                  backgroundColor: '#ffffff'
                }
              }}
            />
            
            <TextField
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ fontSize: 16, color: '#666666' }} />
                  </InputAdornment>
                )
              }}
              sx={{ 
                width: 200, 
                '& .MuiInputBase-root': { 
                  fontSize: '0.875rem',
                  borderRadius: 2,
                  backgroundColor: '#ffffff'
                }
              }}
            />
            
            <Button
              variant="text"
              size="small"
              onClick={() => setIsLive(!isLive)}
              startIcon={isLive ? <Wifi /> : <WifiOff />}
              sx={{ 
                color: isLive ? '#4caf50' : '#666666', 
                fontSize: '0.875rem',
                textTransform: 'none',
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: isLive ? 'rgba(76, 175, 80, 0.04)' : 'rgba(102, 102, 102, 0.04)'
                }
              }}
            >
              {isLive ? 'Live' : 'Offline'}
            </Button>
            
            <Chip
              label={`Updated: ${lastUpdateTime.toLocaleTimeString()}`}
              size="small"
              sx={{
                fontSize: '0.75rem',
                backgroundColor: '#e3f2fd',
                color: '#42a5f5',
                fontWeight: 500
              }}
            />

            <IconButton sx={{ color: '#666666' }}>
              <Badge badgeContent={3} color="error">
                <Notifications sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* Key Metrics Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Sales Summary"
            value={`₹${salesData.totalSales.toLocaleString()}`}
            subtitle={`${salesData.billCount} bills • ${salesData.settlementStatus}`}
            icon={Receipt}
            trend="up"
            change={12.5}
            iconColor="#1976d2"
            iconBgColor="#e3f2fd"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Settlement"
            value="₹575,976"
            subtitle="Total settled amount"
            icon={AttachMoney}
            trend="up"
            change={8.2}
            iconColor="#4caf50"
            iconBgColor="#e8f5e8"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Employee Summary"
            value={`${employeeData.presentToday}/${employeeData.totalEmployees}`}
            subtitle={`Present/Total • ${employeeData.newJoiningToday} new today`}
            icon={People}
            trend="up"
            change={3.8}
            iconColor="#ff9800"
            iconBgColor="#fff3e0"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Stock Value"
            value={`₹${(warehouseData.stockValue / 100000).toFixed(1)}L`}
            subtitle="Multi-warehouse inventory"
            icon={Inventory}
            trend="down"
            change={2.1}
            iconColor="#8b5cf6"
            iconBgColor="#f3e8ff"
          />
        </Grid>
      </Grid>

      {/* Warehouse Status & Settlement */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <SettlementTable data={settlementData} />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3, boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <Warehouse sx={{ color: '#10b981', fontSize: 24 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#2c2c2c' }}>
                  Warehouse Distribution
                </Typography>
              </Box>
              
              {warehouseData.warehouses.map((warehouse, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" sx={{ fontSize: '0.875rem', fontWeight: 500, color: '#2c2c2c' }}>
                      {warehouse.name}
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.75rem', color: '#666666' }}>
                      {warehouse.percentage}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={warehouse.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#f1f5f9',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#10b981',
                        borderRadius: 4
                      }
                    }}
                  />
                  <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666666', mt: 0.5, display: 'block' }}>
                    ₹{(warehouse.value / 100000).toFixed(1)}L
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Module Performance Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Warehouse Module"
            value="85%"
            subtitle="Utilization rate"
            icon={Warehouse}
            trend="up"
            change={4.2}
            iconColor="#3b82f6"
            iconBgColor="#dbeafe"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Store Module"
            value="127"
            subtitle="Active stores"
            icon={Store}
            trend="up"
            change={7.8}
            iconColor="#10b981"
            iconBgColor="#d1fae5"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Analytics Module"
            value="92.5%"
            subtitle="Data accuracy"
            icon={Analytics}
            trend="up"
            change={3.5}
            iconColor="#f59e0b"
            iconBgColor="#fef3c7"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Business Intelligence"
            value="18.2%"
            subtitle="Market share"
            icon={Business}
            trend="up"
            change={2.1}
            iconColor="#8b5cf6"
            iconBgColor="#f3e8ff"
          />
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5" sx={{ 
          fontWeight: 600, 
          color: '#2c2c2c', 
          mb: 3,
          fontSize: '1.5rem'
        }}>
          Quick Actions
        </Typography>
      </Box>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <QuickActionCard
            title="New Invoice"
            description="Create a new invoice for customers"
            icon={Receipt}
            onClick={() => console.log('New Invoice clicked')}
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={4}>
          <QuickActionCard
            title="New LR Entry"
            description="Add new Lorry Receipt entry"
            icon={Warehouse}
            onClick={() => console.log('New LR Entry clicked')}
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={4}>
          <QuickActionCard
            title="Add Customer"
            description="Register new customer profile"
            icon={People}
            onClick={() => console.log('Add Customer clicked')}
          />
        </Grid>
      </Grid>
    </Box>
  );
}