import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../../components/ui/card.jsx';
import { Badge } from '../../components/ui/badge.jsx';
import { Button } from '../../components/ui/button.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs.jsx';
import { Progress } from '../../components/ui/progress.jsx';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select.jsx';
import { Separator } from '../../components/ui/separator.jsx';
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
// Material UI Components and Icons
import {
  Card as MuiCard,
  CardContent as MuiCardContent,
  IconButton,
  Chip as MuiChip,
  Avatar,
  Box,
  Typography,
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
  ExpandMore,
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
} from '@mui/icons-material';
import { LocationSelector, mockLocations } from '../../components/LocationSelector.jsx';

// Live data simulation helpers
const generateRandomVariation = (baseValue, variationPercent = 5) => {
  const variation = baseValue * (variationPercent / 100);
  return baseValue + (Math.random() - 0.5) * 2 * variation;
};

const getTimeBasedMultiplier = () => {
  const hour = new Date().getHours();
  // Business hours multiplier (9 AM to 9 PM peak)
  if (hour >= 9 && hour <= 21) {
    return 1 + Math.sin((hour - 9) * Math.PI / 12) * 0.3;
  }
  return 0.2; // Low activity during off hours
};

// Enhanced mock data that changes based on selected location and time
const getLocationSpecificData = (location, liveUpdate = 0) => {
  const baseMultiplier = location ? 
    (location.type === 'store' ? 0.6 : location.type === 'warehouse' ? 1.2 : 1) : 1;
  
  const timeMultiplier = getTimeBasedMultiplier();
  const liveVariation = 1 + Math.sin(liveUpdate * 0.1) * 0.05; // Small periodic variation
  
  const finalMultiplier = baseMultiplier * timeMultiplier * liveVariation;
  
  return {
    totalBills: { 
      value: Math.floor(generateRandomVariation(576176 * finalMultiplier)), 
      count: Math.floor(generateRandomVariation(532 * finalMultiplier)), 
      unsettledCount: Math.floor(generateRandomVariation(532 * finalMultiplier * 0.8))
    },
    settlement: { value: Math.floor(generateRandomVariation(575976 * finalMultiplier)) },
    employees: { 
      present: location ? Math.floor(location.employees * (0.88 + Math.random() * 0.08)) : Math.floor(52 + Math.random() * 8), 
      total: location ? location.employees : 56 
    },
    stockValue: { 
      primary: Math.floor(generateRandomVariation(33997088.72 * finalMultiplier)), 
      secondary: Math.floor(generateRandomVariation(54781869.56 * finalMultiplier)) 
    },
    
    // Module metrics adjusted for location and live updates
    moduleMetrics: {
      warehouse: {
        stockValue: location?.type === 'warehouse' ? 
          Math.floor(generateRandomVariation(2500000 * finalMultiplier)) : 
          Math.floor(generateRandomVariation(8500000 * finalMultiplier)),
        lowStockItems: Math.max(5, Math.floor(generateRandomVariation(location?.type === 'warehouse' ? 12 * finalMultiplier : 45 * finalMultiplier))),
        utilizationRate: Math.min(100, Math.max(60, Math.floor(generateRandomVariation(location?.type === 'warehouse' ? location.utilization || 75 : 78)))),
        inboundOrders: Math.floor(generateRandomVariation(location?.type === 'warehouse' ? 15 * finalMultiplier : 52 * finalMultiplier))
      },
      crm: {
        newLeads: Math.floor(generateRandomVariation(location ? (50 + 20) * finalMultiplier : 127)),
        conversionRate: Math.min(25, Math.max(10, generateRandomVariation(location ? 20 : 15.8))),
        activeDeals: Math.floor(generateRandomVariation(location ? (30 + 10) * finalMultiplier : 89)),
        customerSatisfaction: Math.min(100, Math.max(80, generateRandomVariation(location ? 90 : 92.5)))
      },
      sales: {
        monthlyTarget: location?.type === 'store' ? 
          Math.floor(300000 * baseMultiplier) : 
          Math.floor(1200000 * baseMultiplier),
        achievement: Math.min(120, Math.max(70, Math.floor(generateRandomVariation(location?.type === 'store' ? 85 : 88)))),
        avgOrderValue: Math.floor(generateRandomVariation(location?.type === 'store' ? 2800 * finalMultiplier : 3200 * finalMultiplier)),
        newCustomers: Math.floor(generateRandomVariation(location ? (20 + 10) * finalMultiplier : 45))
      },
      finance: {
        totalReceivables: Math.floor(generateRandomVariation(425000 * finalMultiplier)),
        totalPayables: Math.floor(generateRandomVariation(285000 * finalMultiplier)),
        cashFlow: Math.floor(generateRandomVariation(180000 * finalMultiplier)),
        profitMargin: Math.min(35, Math.max(15, generateRandomVariation(location ? 25 : 24.5)))
      },
      hr: {
        totalEmployees: location ? location.employees : 78,
        presentToday: location ? Math.floor(location.employees * (0.88 + Math.random() * 0.08)) : Math.floor(78 * (0.88 + Math.random() * 0.08)),
        onLeave: location ? Math.floor(location.employees * (0.04 + Math.random() * 0.04)) : Math.floor(78 * (0.04 + Math.random() * 0.04)),
        avgProductivity: Math.min(100, Math.max(75, generateRandomVariation(location ? 85 : 87.5)))
      }
    },
    lastUpdated: new Date().toLocaleTimeString()
  };
};

// Live settlement data with real-time variations
const getSettlementData = (location, liveUpdate = 0) => {
  const multiplier = (location ? 0.7 : 1) * getTimeBasedMultiplier();
  const liveVariation = 1 + Math.sin(liveUpdate * 0.15) * 0.03;
  
  return [
    { 
      method: 'Cash', 
      chennai: Math.floor(generateRandomVariation(125000 * multiplier * liveVariation)), 
      madurai: Math.floor(generateRandomVariation(98000 * multiplier * liveVariation)), 
      total: Math.floor(generateRandomVariation(223000 * multiplier * liveVariation)), 
      color: '#22c55e',
      trend: Math.random() > 0.5 ? 'up' : 'down',
      change: Math.random() * 5
    },
    { 
      method: 'Card', 
      chennai: Math.floor(generateRandomVariation(185000 * multiplier * liveVariation)), 
      madurai: Math.floor(generateRandomVariation(142000 * multiplier * liveVariation)), 
      total: Math.floor(generateRandomVariation(327000 * multiplier * liveVariation)), 
      color: '#3b82f6',
      trend: Math.random() > 0.3 ? 'up' : 'down',
      change: Math.random() * 4
    },
    { 
      method: 'UPI', 
      chennai: Math.floor(generateRandomVariation(96000 * multiplier * liveVariation)), 
      madurai: Math.floor(generateRandomVariation(78000 * multiplier * liveVariation)), 
      total: Math.floor(generateRandomVariation(174000 * multiplier * liveVariation)), 
      color: '#a855f7',
      trend: Math.random() > 0.2 ? 'up' : 'down',
      change: Math.random() * 8
    },
    { 
      method: 'Credit', 
      chennai: Math.floor(generateRandomVariation(45000 * multiplier * liveVariation)), 
      madurai: Math.floor(generateRandomVariation(32000 * multiplier * liveVariation)), 
      total: Math.floor(generateRandomVariation(77000 * multiplier * liveVariation)), 
      color: '#f59e0b',
      trend: Math.random() > 0.4 ? 'up' : 'down',
      change: Math.random() * 3
    },
    { 
      method: 'Return', 
      chennai: -Math.floor(generateRandomVariation(8000 * multiplier * liveVariation)), 
      madurai: -Math.floor(generateRandomVariation(5000 * multiplier * liveVariation)), 
      total: -Math.floor(generateRandomVariation(13000 * multiplier * liveVariation)), 
      color: '#ef4444',
      trend: Math.random() > 0.6 ? 'down' : 'up',
      change: Math.random() * 2
    },
    { 
      method: 'Discount', 
      chennai: -Math.floor(generateRandomVariation(12000 * multiplier * liveVariation)), 
      madurai: -Math.floor(generateRandomVariation(8000 * multiplier * liveVariation)), 
      total: -Math.floor(generateRandomVariation(20000 * multiplier * liveVariation)), 
      color: '#64748b',
      trend: Math.random() > 0.5 ? 'down' : 'up',
      change: Math.random() * 1.5
    },
  ];
};

// Mock data for charts - now location-aware
const getHourlySalesData = (location) => {
  const multiplier = location ? (location.type === 'store' ? 0.7 : 1.3) : 1;
  return [
    { hour: '6 AM', billCount: Math.floor(12 * multiplier), salesValue: Math.floor(45000 * multiplier) },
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
    { date: 'Oct 18', salesValue: 4.2 * multiplier, units: 1.8 * multiplier },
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

// Enhanced Metric Card Component using Material UI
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

export default function FigmaDashboard({ onShowLRForm } = {}) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [dateRange, setDateRange] = useState('25/10/2021 – 25/10/2021');
  const [activeTab, setActiveTab] = useState('overview');
  const [liveUpdateCounter, setLiveUpdateCounter] = useState(0);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Live data updates
  useEffect(() => {
    if (!isLive) return;
    
    const interval = setInterval(() => {
      setLiveUpdateCounter(prev => prev + 1);
      setLastUpdateTime(new Date());
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [isLive]);

  // Manual refresh function
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    setLiveUpdateCounter(prev => prev + 1);
    setLastUpdateTime(new Date());
    setIsRefreshing(false);
  };

  // Get location-specific data with live updates
  const locationData = getLocationSpecificData(selectedLocation, liveUpdateCounter);
  const hourlySalesData = getHourlySalesData(selectedLocation);
  const dailyBusinessTrend = getDailyBusinessTrend(selectedLocation);
  const settlementData = getSettlementData(selectedLocation, liveUpdateCounter);

  const locationSummary = selectedLocation 
    ? `${selectedLocation.name} (${selectedLocation.city})` 
    : 'All Locations';

  const handleNewLREntry = () => {
    console.log('New LR Entry clicked from dashboard');
    if (onShowLRForm) {
      onShowLRForm(true);
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Business Intelligence Dashboard
            </h1>
            <p className="text-muted-foreground">
              Comprehensive business analytics and insights for {locationSummary}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Refresh Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2"
            >
              <Refresh className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </Button>

            {/* Date Range */}
            <div className="flex items-center gap-2 px-3 py-2 bg-white border rounded-lg">
              <CalendarToday className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{dateRange}</span>
            </div>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                placeholder="Search..." 
                className="pl-9 pr-4 py-2 bg-white border rounded-lg w-48 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            {/* Location Selector */}
            <LocationSelector 
              selectedLocation={selectedLocation}
              onLocationChange={setSelectedLocation}
            />
            
            {/* Live Status Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLive(!isLive)}
                className={`flex items-center gap-2 ${isLive ? 'text-green-600' : 'text-gray-600'}`}
              >
                {isLive ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
                {isLive ? 'Live' : 'Offline'}
              </Button>
              
              <Badge 
                variant="outline" 
                className={`${isLive ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-700 border-gray-200'}`}
              >
                <Activity className={`h-3 w-3 mr-1 ${isLive ? 'animate-pulse' : ''}`} />
                {isLive ? 'Live Data' : 'Paused'}
              </Badge>
            </div>

            {/* Last Update Time */}
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {lastUpdateTime.toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Location Info Banner */}
        {selectedLocation && (
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg p-2 ${
                    selectedLocation.type === 'store' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {selectedLocation.type === 'store' ? <Store className="h-5 w-5" /> : <Warehouse className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="font-medium">{selectedLocation.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <LocationOn className="h-3 w-3" />
                        {selectedLocation.address}, {selectedLocation.city}
                      </div>
                      <div className="flex items-center gap-1">
                        <People className="h-3 w-3" />
                        Manager: {selectedLocation.manager}
                      </div>
                      <div className="flex items-center gap-1">
                        <People className="h-3 w-3" />
                        {selectedLocation.employees} employees
                      </div>
                    </div>
                  </div>
                </div>
                <Badge variant={selectedLocation.status === 'active' ? 'default' : 'secondary'}>
                  {selectedLocation.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Tabbed Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="modules">Module Reports</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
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
          </div>

          {/* Charts Section */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {/* Sales Graph (Hourly) */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Hourly Sales Trend</h3>
                    <p className="text-sm text-muted-foreground">Today's sales performance by hour</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={hourlySalesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Bar yAxisId="left" dataKey="billCount" fill="#94a3b8" name="Bill Count" />
                        <Line yAxisId="right" type="monotone" dataKey="salesValue" stroke="#3b82f6" strokeWidth={3} name="Sales Value" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Trend */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Daily Business Trend</h3>
                    <p className="text-sm text-muted-foreground">Sales value and units over the last 10 days</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={dailyBusinessTrend}>
                        <defs>
                          <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="unitsGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="salesValue" stackId="1" stroke="#3b82f6" fill="url(#salesGradient)" name="Sales Value (M)" />
                        <Area type="monotone" dataKey="units" stackId="2" stroke="#10b981" fill="url(#unitsGradient)" name="Units (K)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Settlement Data */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">Payment Method Settlement</h3>
                  <p className="text-sm text-muted-foreground">Live settlement data by payment method</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Method</th>
                        <th className="text-right py-2">Chennai</th>
                        <th className="text-right py-2">Madurai</th>
                        <th className="text-right py-2">Total</th>
                        <th className="text-center py-2">Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {settlementData.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-3 h-3 rounded-full" 
                                style={{ backgroundColor: item.color }}
                              />
                              {item.method}
                            </div>
                          </td>
                          <td className="text-right py-3">₹{item.chennai.toLocaleString()}</td>
                          <td className="text-right py-3">₹{item.madurai.toLocaleString()}</td>
                          <td className="text-right py-3 font-semibold">₹{item.total.toLocaleString()}</td>
                          <td className="text-center py-3">
                            <div className="flex items-center justify-center gap-1">
                              {item.trend === 'up' ? (
                                <TrendingUp className="h-4 w-4 text-green-500" />
                              ) : (
                                <TrendingDown className="h-4 w-4 text-red-500" />
                              )}
                              <span className={`text-xs ${item.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                                {item.change.toFixed(1)}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Sales Growth"
              value={`${(locationData.moduleMetrics.sales.achievement).toFixed(1)}%`}
              subtitle={`Target: ₹${locationData.moduleMetrics.sales.monthlyTarget.toLocaleString()}`}
              icon={TrendingUp}
              trend="up"
              change={locationData.moduleMetrics.sales.achievement - 85}
              iconColor="bg-green-100 text-green-600"
            />
            <MetricCard
              title="Customer Satisfaction"
              value={`${locationData.moduleMetrics.crm.customerSatisfaction}%`}
              subtitle="Customer Feedback Score"
              icon={EmojiEvents}
              trend="up"
              change={2.5}
              iconColor="bg-orange-100 text-orange-600"
            />
            <MetricCard
              title="Warehouse Utilization"
              value={`${locationData.moduleMetrics.warehouse.utilizationRate}%`}
              subtitle="Storage Capacity Used"
              icon={Warehouse}
              trend="up"
              change={3.2}
              iconColor="bg-blue-100 text-blue-600"
            />
            <MetricCard
              title="Employee Productivity"
              value={`${locationData.moduleMetrics.hr.avgProductivity}%`}
              subtitle="Average Daily Performance"
              icon={People}
              trend="up"
              change={1.8}
              iconColor="bg-purple-100 text-purple-600"
            />
          </div>
        </TabsContent>

        {/* Module Reports Tab */}
        <TabsContent value="modules" className="space-y-6">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
            <MetricCard
              title="Warehouse Module"
              value={`₹${(locationData.moduleMetrics.warehouse.stockValue / 1000000).toFixed(1)}M`}
              subtitle={`${locationData.moduleMetrics.warehouse.lowStockItems} low stock items`}
              icon={Warehouse}
              trend="up"
              change={4.2}
              iconColor="bg-blue-100 text-blue-600"
            />
            <MetricCard
              title="CRM Module"
              value={`${locationData.moduleMetrics.crm.newLeads}`}
              subtitle={`${locationData.moduleMetrics.crm.conversionRate}% conversion rate`}
              icon={People}
              trend="up"
              change={7.8}
              iconColor="bg-green-100 text-green-600"
            />
            <MetricCard
              title="Sales Module"
              value={`${locationData.moduleMetrics.sales.newCustomers}`}
              subtitle={`₹${locationData.moduleMetrics.sales.avgOrderValue} avg order`}
              icon={ShoppingCart}
              trend="up"
              change={3.5}
              iconColor="bg-orange-100 text-orange-600"
            />
            <MetricCard
              title="Finance Module"
              value={`${locationData.moduleMetrics.finance.profitMargin}%`}
              subtitle="Profit margin this month"
              icon={AttachMoney}
              trend="up"
              change={2.1}
              iconColor="bg-green-100 text-green-600"
            />
            <MetricCard
              title="HR Module"
              value={`${locationData.moduleMetrics.hr.presentToday}/${locationData.moduleMetrics.hr.totalEmployees}`}
              subtitle={`${locationData.moduleMetrics.hr.avgProductivity}% productivity`}
              icon={PersonCheck}
              trend="up"
              change={1.5}
              iconColor="bg-purple-100 text-purple-600"
            />
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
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
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}