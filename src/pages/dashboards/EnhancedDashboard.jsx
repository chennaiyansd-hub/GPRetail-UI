import React, { useState, useEffect } from 'react';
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
import {
  Card as MuiCard,
  CardContent as MuiCardContent,
  IconButton,
  Chip as MuiChip,
  Avatar,
  Box,
  Typography,
  Button,
  Badge,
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
  Speed as Flash,
  EmojiEvents,
  Business,
  Settings as SettingsIcon,
  MonetizationOn as DollarSign,
  Schedule as Clock,
  Warning,
  Wifi,
  WifiOff,
  Refresh,
  Handshake,
  ExpandMore,
} from '@mui/icons-material';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs.jsx';
import { LocationSelector, mockLocations } from '../../components/LocationSelector.jsx';

// Live data simulation helpers
const generateRandomVariation = (baseValue, variationPercent = 5) => {
  const variation = baseValue * (variationPercent / 100);
  return baseValue + (Math.random() - 0.5) * 2 * variation;
};

const getTimeBasedMultiplier = () => {
  const hour = new Date().getHours();
  if (hour >= 9 && hour <= 21) {
    return 1 + Math.sin((hour - 9) * Math.PI / 12) * 0.3;
  }
  return 0.2;
};

const getLocationSpecificData = (location, liveUpdate = 0) => {
  const baseMultiplier = location ? 
    (location.type === 'store' ? 0.6 : location.type === 'warehouse' ? 1.2 : 1) : 1;
  
  const timeMultiplier = getTimeBasedMultiplier();
  const liveVariation = 1 + Math.sin(liveUpdate * 0.1) * 0.05;
  
  const finalMultiplier = baseMultiplier * timeMultiplier * liveVariation;
  
  return {
    totalBills: { 
      value: Math.floor(generateRandomVariation(576176 * finalMultiplier)), 
      count: Math.floor(generateRandomVariation(532 * finalMultiplier)), 
      unsettledCount: Math.floor(generateRandomVariation(425 * finalMultiplier))
    },
    settlement: { value: Math.floor(generateRandomVariation(575976 * finalMultiplier)) },
    employees: { 
      present: location ? Math.floor(location.employees * (0.88 + Math.random() * 0.08)) : Math.floor(52 + Math.random() * 8), 
      total: location ? location.employees : 56 
    },
    stockValue: { 
      primary: Math.floor(generateRandomVariation(33997088 * finalMultiplier)), 
      secondary: Math.floor(generateRandomVariation(54781869 * finalMultiplier)) 
    },
  };
};

const getHourlySalesData = (location) => {
  const multiplier = location ? (location.type === 'store' ? 0.7 : 1.3) : 1;
  return [
    { hour: '7 AM', billCount: Math.floor(18 * multiplier), salesValue: Math.floor(68000 * multiplier) },
    { hour: '8 AM', billCount: Math.floor(25 * multiplier), salesValue: Math.floor(95000 * multiplier) },
    { hour: '9 AM', billCount: Math.floor(32 * multiplier), salesValue: Math.floor(125000 * multiplier) },
    { hour: '10 AM', billCount: Math.floor(45 * multiplier), salesValue: Math.floor(175000 * multiplier) },
    { hour: '11 AM', billCount: Math.floor(52 * multiplier), salesValue: Math.floor(198000 * multiplier) },
    { hour: '12 PM', billCount: Math.floor(68 * multiplier), salesValue: Math.floor(258000 * multiplier) },
    { hour: '1 PM', billCount: Math.floor(75 * multiplier), salesValue: Math.floor(285000 * multiplier) },
    { hour: '2 PM', billCount: Math.floor(58 * multiplier), salesValue: Math.floor(215000 * multiplier) },
    { hour: '3 PM', billCount: Math.floor(42 * multiplier), salesValue: Math.floor(165000 * multiplier) },
    { hour: '4 PM', billCount: Math.floor(38 * multiplier), salesValue: Math.floor(148000 * multiplier) },
    { hour: '5 PM', billCount: Math.floor(55 * multiplier), salesValue: Math.floor(208000 * multiplier) },
    { hour: '6 PM', billCount: Math.floor(72 * multiplier), salesValue: Math.floor(275000 * multiplier) },
    { hour: '7 PM', billCount: Math.floor(68 * multiplier), salesValue: Math.floor(265000 * multiplier) },
    { hour: '8 PM', billCount: Math.floor(45 * multiplier), salesValue: Math.floor(185000 * multiplier) },
    { hour: '9 PM', billCount: Math.floor(28 * multiplier), salesValue: Math.floor(115000 * multiplier) },
    { hour: '10 PM', billCount: Math.floor(15 * multiplier), salesValue: Math.floor(68000 * multiplier) },
    { hour: '11 PM', billCount: Math.floor(8 * multiplier), salesValue: Math.floor(35000 * multiplier) },
  ];
};

const getDailyBusinessTrend = (location) => {
  const multiplier = location ? (location.type === 'store' ? 0.8 : 1.2) : 1;
  return [
    { date: 'Oct 19', salesValue: 3.8 * multiplier, units: 1.6 * multiplier },
    { date: 'Oct 20', salesValue: 4.5 * multiplier, units: 2.1 * multiplier },
    { date: 'Oct 21', salesValue: 5.2 * multiplier, units: 2.4 * multiplier },
    { date: 'Oct 22', salesValue: 4.8 * multiplier, units: 2.2 * multiplier },
    { date: 'Oct 23', salesValue: 5.8 * multiplier, units: 2.8 * multiplier },
    { date: 'Oct 24', salesValue: 6.2 * multiplier, units: 3.1 * multiplier },
    { date: 'Oct 25', salesValue: 5.5 * multiplier, units: 2.7 * multiplier },
    { date: 'Oct 26', salesValue: 4.9 * multiplier, units: 2.3 * multiplier },
    { date: 'Oct 27', salesValue: 5.3 * multiplier, units: 2.5 * multiplier },
  ];
};

// Header Component
const HeaderBar = ({ title, subtitle, user, notifications }) => (
  <Box sx={{ 
    bgcolor: 'white', 
    borderBottom: '1px solid #e5e7eb', 
    px: 3, 
    py: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Business sx={{ fontSize: 32, color: 'primary.main' }} />
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {subtitle}
        </Typography>
      </Box>
    </Box>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <IconButton>
        <Badge badgeContent={notifications} color="error">
          <Activity />
        </Badge>
      </IconButton>
      <Avatar sx={{ bgcolor: 'primary.main' }}>
        {user?.charAt(0) || 'U'}
      </Avatar>
    </Box>
  </Box>
);

// Filter Bar Component
const FilterBar = ({ 
  dateRange, 
  searchValue, 
  onSearchChange, 
  selectedLocation, 
  onLocationChange, 
  isLive, 
  onLiveToggle,
  onRefresh,
  isRefreshing,
  lastUpdateTime
}) => (
  <Box sx={{ 
    bgcolor: 'white', 
    p: 3, 
    borderRadius: 2, 
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    flexWrap: 'wrap'
  }}>
    <Button
      variant="outlined"
      startIcon={<CalendarToday />}
      sx={{ 
        minWidth: 180,
        borderColor: '#e3f2fd',
        color: '#1976d2',
        '&:hover': { borderColor: '#1976d2', bgcolor: '#e3f2fd' }
      }}
    >
      {dateRange}
    </Button>
    
    <Button
      variant="contained"
      size="small"
      sx={{ 
        minWidth: 'auto',
        px: 2,
        bgcolor: '#1976d2',
        '&:hover': { bgcolor: '#1565c0' }
      }}
    >
      <Search sx={{ fontSize: 18 }} />
    </Button>
    
    <select
      value={selectedLocation?.id || ''}
      onChange={(e) => {
        const location = mockLocations.find(loc => loc.id === e.target.value);
        onLocationChange(location || null);
      }}
      style={{
        padding: '8px 12px',
        border: '1px solid #e5e7eb',
        borderRadius: '6px',
        fontSize: '14px',
        minWidth: '150px',
        outline: 'none',
        backgroundColor: 'white'
      }}
    >
      <option value="">All Locations</option>
      {mockLocations.map(location => (
        <option key={location.id} value={location.id}>
          {location.name} - {location.city}
        </option>
      ))}
    </select>
    
    <Box sx={{ flex: 1 }} />
    
    <Button
      variant={isLive ? 'contained' : 'outlined'}
      size="small"
      onClick={onLiveToggle}
      startIcon={isLive ? <Wifi /> : <WifiOff />}
      sx={{ minWidth: 100 }}
    >
      {isLive ? 'Live' : 'Offline'}
    </Button>
    
    <Button
      variant="outlined"
      size="small"
      onClick={onRefresh}
      disabled={isRefreshing}
      startIcon={<Refresh sx={{ animation: isRefreshing ? 'spin 1s linear infinite' : 'none' }} />}
    >
      Refresh
    </Button>
    
    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Clock sx={{ fontSize: 12 }} />
      {lastUpdateTime.toLocaleTimeString()}
    </Typography>
  </Box>
);

// Daily Sales Summary Data
const dailySalesData = [
  { company: 'GPRetail Chennai', location: 'T.Nagar', count: 145, quantity: '2,450 pcs', value: '₹3,45,000' },
  { company: 'GPRetail Madurai', location: 'Main Branch', count: 98, quantity: '1,680 pcs', value: '₹2,15,000' },
  { company: 'GPRetail Coimbatore', location: 'RS Puram', count: 76, quantity: '1,290 pcs', value: '₹1,85,000' },
  { company: 'GPRetail Salem', location: 'Junction', count: 54, quantity: '890 pcs', value: '₹1,25,000' },
  { company: 'GPRetail Trichy', location: 'Central', count: 42, quantity: '720 pcs', value: '₹95,000' }
];

// Settlement Data
const settlementData = [
  { method: 'Cash', chennai: '₹1,25,000', madurai: '₹98,000', total: '₹2,23,000', color: '#22c55e' },
  { method: 'Card', chennai: '₹1,85,000', madurai: '₹1,42,000', total: '₹3,27,000', color: '#3b82f6' },
  { method: 'UPI', chennai: '₹96,000', madurai: '₹78,000', total: '₹1,74,000', color: '#a855f7' },
  { method: 'Credit', chennai: '₹45,000', madurai: '₹32,000', total: '₹77,000', color: '#f59e0b' },
  { method: 'Return', chennai: '-₹8,000', madurai: '-₹5,000', total: '-₹13,000', color: '#ef4444' },
  { method: 'Discount', chennai: '-₹12,000', madurai: '-₹8,000', total: '-₹20,000', color: '#64748b' },
];

// Data Table Component
const DataTable = ({ title, columns, rows, colorCodedColumns = [] }) => (
  <MuiCard sx={{ height: '100%' }}>
    <MuiCardContent sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        {title}
      </Typography>
      <Box sx={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
              {columns.map((col, idx) => (
                <th key={idx} style={{ 
                  textAlign: col.align || 'left', 
                  padding: '12px 8px', 
                  fontWeight: 600,
                  color: '#374151'
                }}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} style={{ 
                borderBottom: '1px solid #f3f4f6',
                backgroundColor: row.isTotal ? '#f8f9fa' : 'transparent',
                borderTop: row.isTotal ? '2px solid #007bff' : 'none'
              }}>
                {columns.map((col, colIdx) => {
                  const value = row[col.key];
                  const isColorCoded = colorCodedColumns.includes(col.key);
                  const isNegative = typeof value === 'string' && value.includes('-');
                  
                  return (
                    <td key={colIdx} style={{ 
                      textAlign: col.align || 'left', 
                      padding: '12px 8px',
                      color: isColorCoded ? (isNegative ? '#ef4444' : '#10b981') : '#374151',
                      fontWeight: (col.key === 'total' || row.isTotal) ? 600 : 400
                    }}>
                      {col.key === 'method' && row.color ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: row.color }} />
                          {value}
                        </Box>
                      ) : (row.isTotal && col.key !== 'method' ? <strong>{value}</strong> : value)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </MuiCardContent>
  </MuiCard>
);

// Enhanced Metric Card Component
const MetricCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  change,
  iconColor = 'bg-gray-100 text-gray-600'
}) => (
  <MuiCard 
    sx={{ 
      height: '100%',
      borderRadius: 2,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
      border: '1px solid #f0f0f0',
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        transform: 'translateY(-2px)',
      }
    }}
  >
    <MuiCardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Box sx={{ flex: 1 }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'text.secondary',
              mb: 1,
              fontSize: '0.875rem',
              fontWeight: 500
            }}
          >
            {title}
          </Typography>
          
          <Box sx={{ mb: 1 }}>
            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: 600,
                fontSize: '1.5rem',
                lineHeight: 1.2,
                mb: 0.5
              }}
            >
              {typeof value === 'number' ? value.toLocaleString() : value}
            </Typography>
            
            {subtitle && (
              <Typography 
                variant="caption" 
                sx={{ 
                  color: 'text.secondary',
                  fontSize: '0.75rem'
                }}
              >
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
              <Typography 
                variant="caption" 
                sx={{ 
                  fontWeight: 500,
                  color: trend === 'up' ? 'success.main' : 'error.main',
                  fontSize: '0.75rem'
                }}
              >
                {Math.abs(change)}% from last month
              </Typography>
            </Box>
          )}
        </Box>
        
        <Avatar
          sx={{
            width: 48,
            height: 48,
            bgcolor: iconColor === 'bg-gray-100 text-gray-600' ? 'grey.100' :
                     iconColor === 'bg-green-100 text-green-600' ? 'success.light' :
                     iconColor === 'bg-orange-100 text-orange-600' ? 'warning.light' :
                     iconColor === 'bg-blue-100 text-blue-600' ? 'info.light' :
                     iconColor === 'bg-purple-100 text-purple-600' ? 'secondary.light' :
                     iconColor === 'bg-slate-100 text-slate-600' ? 'grey.200' : 'primary.light',
            color: iconColor === 'bg-gray-100 text-gray-600' ? 'grey.600' :
                   iconColor === 'bg-green-100 text-green-600' ? 'success.main' :
                   iconColor === 'bg-orange-100 text-orange-600' ? 'warning.main' :
                   iconColor === 'bg-blue-100 text-blue-600' ? 'info.main' :
                   iconColor === 'bg-purple-100 text-purple-600' ? 'secondary.main' :
                   iconColor === 'bg-slate-100 text-slate-600' ? 'grey.700' : 'primary.main',
          }}
        >
          <Icon sx={{ fontSize: 24 }} />
        </Avatar>
      </Box>
    </MuiCardContent>
  </MuiCard>
);

export default function EnhancedDashboard() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [dateRange, setDateRange] = useState('25/10/2021 – 25/10/2021');
  const [activeTab, setActiveTab] = useState('overview');
  const [liveUpdateCounter, setLiveUpdateCounter] = useState(0);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    if (!isLive) return;
    
    const interval = setInterval(() => {
      setLiveUpdateCounter(prev => prev + 1);
      setLastUpdateTime(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLiveUpdateCounter(prev => prev + 1);
    setLastUpdateTime(new Date());
    setIsRefreshing(false);
  };

  const locationData = getLocationSpecificData(selectedLocation, liveUpdateCounter);
  const hourlySalesData = getHourlySalesData(selectedLocation);
  const dailyBusinessTrend = getDailyBusinessTrend(selectedLocation);

  const locationSummary = selectedLocation 
    ? `${selectedLocation.name} (${selectedLocation.city})` 
    : 'All Locations';

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <HeaderBar 
        title="DASHBOARDS"
        subtitle="Dashboards Sub Menus Page"
        user="Admin User"
        notifications={3}
      />
      
      <Box sx={{ p: 3, maxWidth: '1400px', mx: 'auto' }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
            Business Intelligence Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Comprehensive business analytics and insights for {locationSummary}
          </Typography>
        </Box>
        
        <FilterBar 
          dateRange={dateRange}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
          isLive={isLive}
          onLiveToggle={() => setIsLive(!isLive)}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
          lastUpdateTime={lastUpdateTime}
        />
        
        <Tabs value={activeTab} onValueChange={setActiveTab} sx={{ mt: 3 }}>
          <TabsList sx={{ 
            display: 'flex',
            width: '100%',
            maxWidth: '600px',
            mx: 'auto',
            background: '#f5f5f5',
            borderRadius: '20px',
            p: '6px',
            gap: 0
          }}>
            <TabsTrigger value="overview" sx={{ 
              flex: 1,
              color: '#000',
              fontWeight: 500,
              borderRadius: '16px',
              py: 1.5,
              transition: 'all 0.2s ease',
              background: 'transparent',
              '&:hover': { 
                color: '#333',
                background: 'rgba(0,0,0,0.05)'
              },
              '&[data-state="active"]': {
                background: '#fff',
                color: '#000',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }
            }}>Overview</TabsTrigger>
            <TabsTrigger value="performance" sx={{ 
              flex: 1,
              color: '#000',
              fontWeight: 500,
              borderRadius: '16px',
              py: 1.5,
              transition: 'all 0.2s ease',
              background: 'transparent',
              '&:hover': { 
                color: '#333',
                background: 'rgba(0,0,0,0.05)'
              },
              '&[data-state="active"]': {
                background: '#fff',
                color: '#000',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }
            }}>Performance</TabsTrigger>
            <TabsTrigger value="modules" sx={{ 
              flex: 1,
              color: '#000',
              fontWeight: 500,
              borderRadius: '16px',
              py: 1.5,
              transition: 'all 0.2s ease',
              background: 'transparent',
              '&:hover': { 
                color: '#333',
                background: 'rgba(0,0,0,0.05)'
              },
              '&[data-state="active"]': {
                background: '#fff',
                color: '#000',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }
            }}>Module Reports</TabsTrigger>
            <TabsTrigger value="analytics" sx={{ 
              flex: 1,
              color: '#000',
              fontWeight: 500,
              borderRadius: '16px',
              py: 1.5,
              transition: 'all 0.2s ease',
              background: 'transparent',
              '&:hover': { 
                color: '#333',
                background: 'rgba(0,0,0,0.05)'
              },
              '&[data-state="active"]': {
                background: '#fff',
                color: '#000',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }
            }}>Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" sx={{ mt: 3 }}>
            {/* Section 1: Overview Cards */}
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, mb: 4 }}>
              <MetricCard
                title="Total Bills"
                value={`₹${locationData.totalBills.value.toLocaleString()}`}
                subtitle={`${locationData.totalBills.count} bills (${locationData.totalBills.unsettledCount} Unsettled)`}
                icon={Receipt}
                trend="up"
                change={12.5}
                iconColor="bg-gray-100 text-gray-600"
              />
              <MetricCard
                title="Settlement"
                value={`₹${locationData.settlement.value.toLocaleString()}`}
                icon={AttachMoney}
                trend="up"
                change={8.2}
                iconColor="bg-green-100 text-green-600"
              />
              <MetricCard
                title="Employees"
                value={`${locationData.employees.present}/${locationData.employees.total}`}
                subtitle="Present/Total"
                icon={People}
                trend="up"
                change={3.8}
                iconColor="bg-orange-100 text-orange-600"
              />
              <MetricCard
                title="Stock Value"
                value={`₹${locationData.stockValue.primary.toLocaleString()}`}
                subtitle={`₹${locationData.stockValue.secondary.toLocaleString()}`}
                icon={Inventory}
                trend="down"
                change={2.1}
                iconColor="bg-slate-100 text-slate-600"
              />
            </Box>

            {/* Section 2: Charts */}
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, mb: 4 }}>
              <MuiCard>
                <MuiCardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Sales Graph (Hourly)</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Today's sales performance by hour</Typography>
                  </Box>
                  <Box sx={{ height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={hourlySalesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="hour" fontSize={12} />
                        <YAxis yAxisId="left" fontSize={12} />
                        <YAxis yAxisId="right" orientation="right" fontSize={12} />
                        <Tooltip />
                        <Bar yAxisId="left" dataKey="billCount" fill="url(#billCountGradient)" name="Bill Count" />
                        <Line yAxisId="right" type="monotone" dataKey="salesValue" stroke="#e74c3c" strokeWidth={4} name="Sales Value" dot={{ fill: '#e74c3c', strokeWidth: 2, r: 6 }} />
                        <defs>
                          <linearGradient id="billCountGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#667eea" stopOpacity={0.8}/>
                            <stop offset="100%" stopColor="#764ba2" stopOpacity={0.6}/>
                          </linearGradient>
                        </defs>
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </MuiCardContent>
              </MuiCard>

              <MuiCard>
                <MuiCardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Business Trend (Daily)</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Sales value and units over the last 10 days</Typography>
                  </Box>
                  <Box sx={{ height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={dailyBusinessTrend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" fontSize={12} />
                        <YAxis yAxisId="left" fontSize={12} label={{ value: 'Sales (Lakhs)', angle: -90, position: 'insideLeft' }} />
                        <YAxis yAxisId="right" orientation="right" fontSize={12} label={{ value: 'Units (Crores)', angle: 90, position: 'insideRight' }} />
                        <Tooltip />
                        <Bar yAxisId="left" dataKey="salesValue" fill="url(#salesGradient)" name="Sales (Lakhs)" />
                        <Bar yAxisId="left" dataKey="units" fill="url(#unitsGradient)" name="Units" />
                        <Line yAxisId="right" type="monotone" dataKey="salesValue" stroke="#e74c3c" strokeWidth={3} name="Trend" dot={{ fill: '#e74c3c', strokeWidth: 2, r: 5 }} />
                        <defs>
                          <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2ecc71" stopOpacity={0.8}/>
                            <stop offset="100%" stopColor="#27ae60" stopOpacity={0.6}/>
                          </linearGradient>
                          <linearGradient id="unitsGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f39c12" stopOpacity={0.8}/>
                            <stop offset="100%" stopColor="#e67e22" stopOpacity={0.6}/>
                          </linearGradient>
                        </defs>
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </MuiCardContent>
              </MuiCard>
            </Box>

            {/* Section 3: Tables */}
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, mb: 4 }}>
              <DataTable 
                title="Daily Sales Summary"
                columns={[
                  { key: 'company', label: 'Company', align: 'left' },
                  { key: 'location', label: 'Location', align: 'left' },
                  { key: 'count', label: 'Count', align: 'right' },
                  { key: 'quantity', label: 'Quantity', align: 'right' },
                  { key: 'value', label: 'Value', align: 'right' }
                ]}
                rows={[
                  ...dailySalesData,
                  { company: 'Total', location: '-', count: 415, quantity: '7,030 pcs', value: '₹9,65,000', isTotal: true }
                ]}
              />
              
              <DataTable 
                title="Settlement Details"
                columns={[
                  { key: 'method', label: 'Method', align: 'left' },
                  { key: 'chennai', label: 'Chennai', align: 'right' },
                  { key: 'madurai', label: 'Madurai', align: 'right' },
                  { key: 'total', label: 'Total', align: 'right' }
                ]}
                rows={[
                  ...settlementData,
                  { method: 'Total', chennai: '₹4,46,000', madurai: '₹3,37,000', total: '₹7,83,000', color: '#007bff', isTotal: true }
                ]}
                colorCodedColumns={['chennai', 'madurai', 'total']}
              />
            </Box>

            {/* Section 4: Additional Dashboard Sections */}
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, mb: 4 }}>
              {/* Fast Moving Section */}
              <MuiCard sx={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 3, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' } }}>
                <MuiCardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Avatar sx={{ bgcolor: 'linear-gradient(135deg, #795548 0%, #8d6e63 100%)', width: 48, height: 48 }}>
                      <Inventory sx={{ fontSize: 24 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#2c3e50', fontSize: '1.1rem' }}>Fast Moving Section</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ overflowX: 'auto', overflowY: 'auto', maxHeight: 300, borderRadius: 2, border: '1px solid #e8eaf6' }}>
                    <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', borderBottom: '2px solid #dee2e6' }}>
                          <th style={{ textAlign: 'left', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Name</th>
                          <th style={{ textAlign: 'right', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Sale Qty</th>
                          <th style={{ textAlign: 'right', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Cotton Shirts</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>245</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹4,85,000</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Silk Sarees</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>189</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹7,56,000</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Denim Jeans</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>156</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹3,12,000</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Formal Pants</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>134</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹2,68,000</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Kurta Sets</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>112</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹2,24,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </Box>
                </MuiCardContent>
              </MuiCard>

              {/* Sales Person of the Day */}
              <MuiCard sx={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 3, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' } }}>
                <MuiCardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Avatar sx={{ bgcolor: 'linear-gradient(135deg, #607d8b 0%, #78909c 100%)', width: 48, height: 48 }}>
                      <People sx={{ fontSize: 24 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#2c3e50', fontSize: '1.1rem' }}>Sales Person of the Day</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ overflowX: 'auto', overflowY: 'auto', maxHeight: 300, borderRadius: 2, border: '1px solid #e8eaf6' }}>
                    <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', borderBottom: '2px solid #dee2e6' }}>
                          <th style={{ textAlign: 'left', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Name</th>
                          <th style={{ textAlign: 'right', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Sale Qty</th>
                          <th style={{ textAlign: 'right', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Rajesh Kumar</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>89</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹2,45,000</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Priya Sharma</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>76</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹1,98,000</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Amit Singh</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>65</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹1,76,000</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Kavya Reddy</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>58</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹1,52,000</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Suresh Babu</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 500, color: '#28a745' }}>45</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>₹1,35,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </Box>
                </MuiCardContent>
              </MuiCard>

              {/* Employees Summary */}
              <MuiCard sx={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 3, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' } }}>
                <MuiCardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Avatar sx={{ bgcolor: 'linear-gradient(135deg, #e91e63 0%, #f06292 100%)', width: 48, height: 48 }}>
                      <People sx={{ fontSize: 24 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#2c3e50', fontSize: '1.1rem' }}>Employees Summary</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ overflowX: 'auto', overflowY: 'auto', maxHeight: 300, borderRadius: 2, border: '1px solid #e8eaf6' }}>
                    <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', borderBottom: '2px solid #dee2e6' }}>
                          <th style={{ textAlign: 'left', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Description</th>
                          <th style={{ textAlign: 'right', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Count</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Birthday Today</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#dc3545' }}>3</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Marriage Anniversary</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#28a745' }}>2</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>New Joinings</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>5</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>On Leave</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#ffc107' }}>6</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Resignations</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#dc3545' }}>1</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Work Anniversary</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#17a2b8' }}>4</td>
                        </tr>
                      </tbody>
                    </table>
                  </Box>
                </MuiCardContent>
              </MuiCard>

              {/* Section-wise Employees */}
              <MuiCard sx={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 3, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' } }}>
                <MuiCardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Avatar sx={{ bgcolor: 'linear-gradient(135deg, #3f51b5 0%, #5c6bc0 100%)', width: 48, height: 48 }}>
                      <People sx={{ fontSize: 24 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#2c3e50', fontSize: '1.1rem' }}>Section Wise Employees</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ overflowX: 'auto', overflowY: 'auto', maxHeight: 300, borderRadius: 2, border: '1px solid #e8eaf6' }}>
                    <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', borderBottom: '2px solid #dee2e6' }}>
                          <th style={{ textAlign: 'left', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Name</th>
                          <th style={{ textAlign: 'right', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Total</th>
                          <th style={{ textAlign: 'right', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>Leave</th>
                          <th style={{ textAlign: 'center', padding: '12px 8px', fontWeight: 600, color: '#495057' }}>+</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Sales Department</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>25</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#dc3545' }}>3</td>
                          <td style={{ textAlign: 'center', padding: '10px 8px' }}>
                            <IconButton size="small" sx={{ color: '#28a745' }}>
                              <ExpandMore sx={{ fontSize: 16 }} />
                            </IconButton>
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Warehouse</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>18</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#dc3545' }}>2</td>
                          <td style={{ textAlign: 'center', padding: '10px 8px' }}>
                            <IconButton size="small" sx={{ color: '#28a745' }}>
                              <ExpandMore sx={{ fontSize: 16 }} />
                            </IconButton>
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>Accounts</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>8</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#dc3545' }}>1</td>
                          <td style={{ textAlign: 'center', padding: '10px 8px' }}>
                            <IconButton size="small" sx={{ color: '#28a745' }}>
                              <ExpandMore sx={{ fontSize: 16 }} />
                            </IconButton>
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #f1f3f4' }}>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>HR Department</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>5</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#dc3545' }}>0</td>
                          <td style={{ textAlign: 'center', padding: '10px 8px' }}>
                            <IconButton size="small" sx={{ color: '#28a745' }}>
                              <ExpandMore sx={{ fontSize: 16 }} />
                            </IconButton>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '10px 8px', color: '#2c3e50' }}>IT Support</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#007bff' }}>4</td>
                          <td style={{ textAlign: 'right', padding: '10px 8px', fontWeight: 600, color: '#dc3545' }}>1</td>
                          <td style={{ textAlign: 'center', padding: '10px 8px' }}>
                            <IconButton size="small" sx={{ color: '#28a745' }}>
                              <ExpandMore sx={{ fontSize: 16 }} />
                            </IconButton>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </Box>
                </MuiCardContent>
              </MuiCard>
            </Box>


          </TabsContent>

          <TabsContent value="performance" sx={{ mt: 3 }}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
              <MetricCard
                title="Sales Growth"
                value="88.5%"
                subtitle="Target Achievement"
                icon={TrendingUp}
                trend="up"
                change={5.2}
                iconColor="bg-green-100 text-green-600"
              />
              <MetricCard
                title="Customer Satisfaction"
                value="92%"
                subtitle="Customer Feedback Score"
                icon={EmojiEvents}
                trend="up"
                change={2.5}
                iconColor="bg-orange-100 text-orange-600"
              />
              <MetricCard
                title="Warehouse Utilization"
                value="78%"
                subtitle="Storage Capacity Used"
                icon={Warehouse}
                trend="up"
                change={3.2}
                iconColor="bg-blue-100 text-blue-600"
              />
              <MetricCard
                title="Employee Productivity"
                value="87%"
                subtitle="Average Daily Performance"
                icon={People}
                trend="up"
                change={1.8}
                iconColor="bg-purple-100 text-purple-600"
              />
            </Box>
          </TabsContent>

          <TabsContent value="modules" sx={{ mt: 3 }}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' } }}>
              <MetricCard
                title="Warehouse Module"
                value="₹8.5M"
                subtitle="45 low stock items"
                icon={Warehouse}
                trend="up"
                change={4.2}
                iconColor="bg-blue-100 text-blue-600"
              />
              <MetricCard
                title="CRM Module"
                value="127"
                subtitle="15.8% conversion rate"
                icon={People}
                trend="up"
                change={7.8}
                iconColor="bg-green-100 text-green-600"
              />
              <MetricCard
                title="Sales Module"
                value="45"
                subtitle="₹3200 avg order"
                icon={ShoppingCart}
                trend="up"
                change={3.5}
                iconColor="bg-orange-100 text-orange-600"
              />
              <MetricCard
                title="Finance Module"
                value="24.5%"
                subtitle="Profit margin this month"
                icon={AttachMoney}
                trend="up"
                change={2.1}
                iconColor="bg-green-100 text-green-600"
              />
              <MetricCard
                title="HR Module"
                value="52/56"
                subtitle="87.5% productivity"
                icon={PersonCheck}
                trend="up"
                change={1.5}
                iconColor="bg-purple-100 text-purple-600"
              />
            </Box>
          </TabsContent>

          <TabsContent value="analytics" sx={{ mt: 3 }}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
              <MetricCard
                title="Revenue Growth Rate"
                value="24.8%"
                subtitle="Year-over-year growth"
                icon={TrendingUp}
                trend="up"
                change={5.2}
                iconColor="bg-green-100 text-green-600"
              />
              <MetricCard
                title="Customer Lifetime Value"
                value="₹45,250"
                subtitle="Average customer value"
                icon={People}
                trend="up"
                change={8.7}
                iconColor="bg-blue-100 text-blue-600"
              />
              <MetricCard
                title="Inventory Turnover"
                value="8.5x"
                subtitle="Annual turnover ratio"
                icon={Inventory}
                trend="up"
                change={12.3}
                iconColor="bg-orange-100 text-orange-600"
              />
              <MetricCard
                title="Market Share"
                value="18.2%"
                subtitle="Regional market position"
                icon={Business}
                trend="up"
                change={3.4}
                iconColor="bg-purple-100 text-purple-600"
              />
            </Box>

          </TabsContent>

          <TabsContent value="performance" sx={{ mt: 3 }}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
              <MetricCard title="Sales Growth" value="88.5%" subtitle="Target Achievement" icon={TrendingUp} trend="up" change={5.2} iconColor="bg-green-100 text-green-600" />
              <MetricCard title="Customer Satisfaction" value="92%" subtitle="Customer Feedback Score" icon={EmojiEvents} trend="up" change={2.5} iconColor="bg-orange-100 text-orange-600" />
              <MetricCard title="Warehouse Utilization" value="78%" subtitle="Storage Capacity Used" icon={Warehouse} trend="up" change={3.2} iconColor="bg-blue-100 text-blue-600" />
              <MetricCard title="Employee Productivity" value="87%" subtitle="Average Daily Performance" icon={People} trend="up" change={1.8} iconColor="bg-purple-100 text-purple-600" />
            </Box>
          </TabsContent>

          <TabsContent value="modules" sx={{ mt: 3 }}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' } }}>
              <MetricCard title="Warehouse Module" value="₹8.5M" subtitle="45 low stock items" icon={Warehouse} trend="up" change={4.2} iconColor="bg-blue-100 text-blue-600" />
              <MetricCard title="CRM Module" value="127" subtitle="15.8% conversion rate" icon={People} trend="up" change={7.8} iconColor="bg-green-100 text-green-600" />
              <MetricCard title="Sales Module" value="45" subtitle="₹3200 avg order" icon={ShoppingCart} trend="up" change={3.5} iconColor="bg-orange-100 text-orange-600" />
              <MetricCard title="Finance Module" value="24.5%" subtitle="Profit margin this month" icon={AttachMoney} trend="up" change={2.1} iconColor="bg-green-100 text-green-600" />
              <MetricCard title="HR Module" value="52/56" subtitle="87.5% productivity" icon={PersonCheck} trend="up" change={1.5} iconColor="bg-purple-100 text-purple-600" />
            </Box>
          </TabsContent>

          <TabsContent value="analytics" sx={{ mt: 3 }}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
              <MetricCard title="Revenue Growth Rate" value="24.8%" subtitle="Year-over-year growth" icon={TrendingUp} trend="up" change={5.2} iconColor="bg-green-100 text-green-600" />
              <MetricCard title="Customer Lifetime Value" value="₹45,250" subtitle="Average customer value" icon={People} trend="up" change={8.7} iconColor="bg-blue-100 text-blue-600" />
              <MetricCard title="Inventory Turnover" value="8.5x" subtitle="Annual turnover ratio" icon={Inventory} trend="up" change={12.3} iconColor="bg-orange-100 text-orange-600" />
              <MetricCard title="Market Share" value="18.2%" subtitle="Regional market position" icon={Business} trend="up" change={3.4} iconColor="bg-purple-100 text-purple-600" />
            </Box>
          </TabsContent>
        </Tabs>
      </Box>
    </Box>
  );
}