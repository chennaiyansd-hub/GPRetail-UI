import { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Button } from './ui/button.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { Progress } from './ui/progress.jsx';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select.jsx';
import { Separator } from './ui/separator.jsx';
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
  Flash,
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
import { LocationSelector, mockLocations } from './LocationSelector.jsx';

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

const getDailySalesBreakup = (location) => {
  if (location) {
    return [
      { company: `${location.name} Main`, location: location.city, count: Math.floor(125 * 0.8), quantity: Math.floor(485 * 0.8), value: Math.floor(285000 * 0.8) },
      { company: `${location.name} Outlet`, location: location.city, count: Math.floor(98 * 0.6), quantity: Math.floor(365 * 0.6), value: Math.floor(198000 * 0.6) },
      { company: `${location.name} Express`, location: location.city, count: Math.floor(87 * 0.5), quantity: Math.floor(298 * 0.5), value: Math.floor(165000 * 0.5) },
    ];
  }
  
  return [
    { company: 'Amreen Boutique', location: 'Chennai', count: 125, quantity: 485, value: 285000 },
    { company: 'Fashion Palace', location: 'Madurai', count: 98, quantity: 365, value: 198000 },
    { company: 'Silk Center', location: 'Chennai', count: 87, quantity: 298, value: 165000 },
    { company: 'Designer Hub', location: 'Madurai', count: 76, quantity: 245, value: 142000 },
    { company: 'Textile World', location: 'Chennai', count: 65, quantity: 198, value: 125000 },
  ];
};

const warehouseActivities = [
  { status: 'Invoice Preparation', count: 85, color: '#f59e0b', percentage: 34 },
  { status: 'Barcode Generating', count: 92, color: '#3b82f6', percentage: 37 },
  { status: 'Completed', count: 73, color: '#22c55e', percentage: 29 },
];

const getStockValueByLocation = (location) => {
  if (location) {
    return [
      { 
        location: location.name, 
        stockValue: location.type === 'warehouse' ? 15895000 : 8950000, 
        saleValue: location.type === 'warehouse' ? 2850000 : 1650000, 
        type: location.type 
      }
    ];
  }
  
  return [
    { location: 'Main Warehouse', stockValue: 15895000, saleValue: 2850000, type: 'warehouse' },
    { location: 'Madurai Store', stockValue: 8950000, saleValue: 1650000, type: 'store' },
    { location: 'Chennai Store', stockValue: 12450000, saleValue: 2250000, type: 'store' },
  ];
};

const fastMovingProducts = [
  { name: 'Amreen Boutique', product: 'Saree-1', quantity: 145, value: 285000, trend: 'up' },
  { name: 'Silk Center', product: 'Designer Lehenga', quantity: 98, value: 195000, trend: 'up' },
  { name: 'Fashion Palace', product: 'Cotton Kurti', quantity: 125, value: 165000, trend: 'up' },
  { name: 'Textile World', product: 'Silk Dupatta', quantity: 87, value: 142000, trend: 'down' },
  { name: 'Designer Hub', product: 'Party Wear', quantity: 76, value: 125000, trend: 'up' },
];

const getSalespersonData = (location) => {
  if (location && location.type === 'store') {
    return [
      { name: location.manager, quantity: 145, value: 285000, location: location.city, rank: 1 },
      { name: 'Assistant Manager', quantity: 98, value: 198000, location: location.city, rank: 2 },
      { name: 'Senior Sales Rep', quantity: 76, value: 142000, location: location.city, rank: 3 },
    ];
  } else if (location && location.type === 'warehouse') {
    return [
      { name: location.manager, quantity: 0, value: 0, location: location.city, rank: 1, note: 'Warehouse Manager' },
    ];
  }
  
  return [
    { name: 'Rajesh Kumar', quantity: 145, value: 285000, location: 'Chennai', rank: 1 },
    { name: 'Priya Sharma', quantity: 132, value: 265000, location: 'Madurai', rank: 2 },
    { name: 'Ahmed Ali', quantity: 118, value: 245000, location: 'Chennai', rank: 3 },
    { name: 'Sneha Patel', quantity: 98, value: 198000, location: 'Madurai', rank: 4 },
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

export function CleanProfessionalDashboard({ onShowLRForm } = {}) {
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
  const dailySalesBreakup = getDailySalesBreakup(selectedLocation);
  const settlementData = getSettlementData(selectedLocation, liveUpdateCounter);
  const stockValueByLocation = getStockValueByLocation(selectedLocation);
  const salespersonData = getSalespersonData(selectedLocation);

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

        {/* Overview Tab - Keep Unchanged */}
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

          {/* Quick Actions */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 cursor-pointer transition-colors">
              <CardContent className="p-6 text-center">
                <div className="space-y-2">
                  <Receipt className="h-12 w-12 text-gray-400 mx-auto" />
                  <h3 className="font-medium">New Invoice</h3>
                  <p className="text-sm text-muted-foreground">Create a new invoice</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 cursor-pointer transition-colors" onClick={handleNewLREntry}>
              <CardContent className="p-6 text-center">
                <div className="space-y-2">
                  <Warehouse className="h-12 w-12 text-gray-400 mx-auto" />
                  <h3 className="font-medium">New LR Entry</h3>
                  <p className="text-sm text-muted-foreground">Add new LR entry</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 cursor-pointer transition-colors">
              <CardContent className="p-6 text-center">
                <div className="space-y-2">
                  <People className="h-12 w-12 text-gray-400 mx-auto" />
                  <h3 className="font-medium">Add Customer</h3>
                  <p className="text-sm text-muted-foreground">Register new customer</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab - Enhanced */}
        <TabsContent value="performance" className="space-y-6">
          {/* Performance KPIs */}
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

          {/* Performance Charts Section */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {/* Sales Performance Trend */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Sales Performance Trend</h3>
                    <p className="text-sm text-muted-foreground">Monthly sales achievement vs targets</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[
                        { month: 'Jan', target: 100, achieved: 85, revenue: 450000 },
                        { month: 'Feb', target: 100, achieved: 92, revenue: 520000 },
                        { month: 'Mar', target: 100, achieved: 78, revenue: 390000 },
                        { month: 'Apr', target: 100, achieved: 95, revenue: 570000 },
                        { month: 'May', target: 100, achieved: 88, revenue: 495000 },
                        { month: 'Jun', target: 100, achieved: 102, revenue: 612000 },
                        { month: 'Jul', target: 100, achieved: 96, revenue: 576000 },
                        { month: 'Aug', target: 100, achieved: 89, revenue: 534000 },
                        { month: 'Sep', target: 100, achieved: 105, revenue: 630000 },
                        { month: 'Oct', target: 100, achieved: 93, revenue: 558000 }
                      ]}>
                        <defs>
                          <linearGradient id="achievedGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => [
                          name === 'achieved' ? `${value}%` : `₹${value.toLocaleString()}`,
                          name === 'achieved' ? 'Achievement %' : name === 'target' ? 'Target %' : 'Revenue'
                        ]} />
                        <Area type="monotone" dataKey="achieved" stroke="#3b82f6" fill="url(#achievedGradient)" />
                        <Line type="monotone" dataKey="target" stroke="#ef4444" strokeDasharray="5 5" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer & Lead Conversion */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Customer & Lead Analytics</h3>
                    <p className="text-sm text-muted-foreground">Lead conversion and customer acquisition</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={[
                        { month: 'Jan', leads: 45, conversions: 12, customers: 28 },
                        { month: 'Feb', leads: 52, conversions: 15, customers: 32 },
                        { month: 'Mar', leads: 38, conversions: 9, customers: 24 },
                        { month: 'Apr', leads: 65, conversions: 18, customers: 41 },
                        { month: 'May', leads: 48, conversions: 13, customers: 29 },
                        { month: 'Jun', leads: 72, conversions: 21, customers: 48 },
                        { month: 'Jul', leads: 58, conversions: 16, customers: 35 },
                        { month: 'Aug', leads: 41, conversions: 11, customers: 26 },
                        { month: 'Sep', leads: 69, conversions: 19, customers: 43 },
                        { month: 'Oct', leads: 55, conversions: 14, customers: 33 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="leads" fill="#93c5fd" name="New Leads" />
                        <Bar dataKey="conversions" fill="#22c55e" name="Conversions" />
                        <Line type="monotone" dataKey="customers" stroke="#f59e0b" strokeWidth={3} name="Total Customers" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Department Performance Grid */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Sales Department</h4>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Monthly Target</span>
                    <span className="font-medium">₹{locationData.moduleMetrics.sales.monthlyTarget.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Achievement</span>
                    <span className="font-medium text-green-600">{locationData.moduleMetrics.sales.achievement}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Avg Order Value</span>
                    <span className="font-medium">₹{locationData.moduleMetrics.sales.avgOrderValue.toLocaleString()}</span>
                  </div>
                  <Progress value={locationData.moduleMetrics.sales.achievement} className="mt-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Warehouse Operations</h4>
                  <Warehouse className="h-5 w-5 text-blue-500" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Stock Value</span>
                    <span className="font-medium">₹{locationData.moduleMetrics.warehouse.stockValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Utilization</span>
                    <span className="font-medium text-blue-600">{locationData.moduleMetrics.warehouse.utilizationRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Low Stock Items</span>
                    <span className="font-medium text-orange-600">{locationData.moduleMetrics.warehouse.lowStockItems}</span>
                  </div>
                  <Progress value={locationData.moduleMetrics.warehouse.utilizationRate} className="mt-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Finance Overview</h4>
                  <AttachMoney className="h-5 w-5 text-green-500" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Cash Flow</span>
                    <span className="font-medium text-green-600">₹{locationData.moduleMetrics.finance.cashFlow.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Profit Margin</span>
                    <span className="font-medium">{locationData.moduleMetrics.finance.profitMargin}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Receivables</span>
                    <span className="font-medium">₹{locationData.moduleMetrics.finance.totalReceivables.toLocaleString()}</span>
                  </div>
                  <Progress value={locationData.moduleMetrics.finance.profitMargin * 3} className="mt-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Module Reports Tab - Enhanced */}
        <TabsContent value="modules" className="space-y-6">
          {/* Module Performance Summary */}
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

          {/* Module Usage Analytics */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Module Usage Distribution</h3>
                    <p className="text-sm text-muted-foreground">Daily transaction volume by module</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Sales Module', value: 35, fill: '#3b82f6' },
                            { name: 'Warehouse Module', value: 25, fill: '#10b981' },
                            { name: 'CRM Module', value: 20, fill: '#f59e0b' },
                            { name: 'Finance Module', value: 12, fill: '#8b5cf6' },
                            { name: 'HR Module', value: 8, fill: '#ef4444' }
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Module Performance Comparison</h3>
                    <p className="text-sm text-muted-foreground">Efficiency ratings across modules</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { module: 'Warehouse', efficiency: locationData.moduleMetrics.warehouse.utilizationRate, satisfaction: 88 },
                        { module: 'CRM', efficiency: locationData.moduleMetrics.crm.customerSatisfaction, satisfaction: 92 },
                        { module: 'Sales', efficiency: locationData.moduleMetrics.sales.achievement, satisfaction: 85 },
                        { module: 'Finance', efficiency: locationData.moduleMetrics.finance.profitMargin * 3, satisfaction: 90 },
                        { module: 'HR', efficiency: locationData.moduleMetrics.hr.avgProductivity, satisfaction: 87 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="module" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="efficiency" fill="#3b82f6" name="Efficiency %" />
                        <Bar dataKey="satisfaction" fill="#10b981" name="User Satisfaction %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Module Reports Table */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">Detailed Module Reports</h3>
                  <p className="text-sm text-muted-foreground">Comprehensive performance metrics for each module</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold">Module</th>
                        <th className="text-left p-3 font-semibold">Key Metric</th>
                        <th className="text-left p-3 font-semibold">Current Value</th>
                        <th className="text-left p-3 font-semibold">Target</th>
                        <th className="text-left p-3 font-semibold">Status</th>
                        <th className="text-left p-3 font-semibold">Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 flex items-center gap-2">
                          <Warehouse className="h-4 w-4 text-blue-500" />
                          <span className="font-medium">Warehouse</span>
                        </td>
                        <td className="p-3">Stock Value</td>
                        <td className="p-3">₹{locationData.moduleMetrics.warehouse.stockValue.toLocaleString()}</td>
                        <td className="p-3">₹10,000,000</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">On Track</Badge>
                        </td>
                        <td className="p-3">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 flex items-center gap-2">
                          <People className="h-4 w-4 text-green-500" />
                          <span className="font-medium">CRM</span>
                        </td>
                        <td className="p-3">Lead Conversion</td>
                        <td className="p-3">{locationData.moduleMetrics.crm.conversionRate}%</td>
                        <td className="p-3">20%</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">Exceeding</Badge>
                        </td>
                        <td className="p-3">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 flex items-center gap-2">
                          <ShoppingCart className="h-4 w-4 text-orange-500" />
                          <span className="font-medium">Sales</span>
                        </td>
                        <td className="p-3">Monthly Achievement</td>
                        <td className="p-3">{locationData.moduleMetrics.sales.achievement}%</td>
                        <td className="p-3">100%</td>
                        <td className="p-3">
                          <Badge variant="default" className={locationData.moduleMetrics.sales.achievement >= 100 ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                            {locationData.moduleMetrics.sales.achievement >= 100 ? "Achieved" : "In Progress"}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 flex items-center gap-2">
                          <AttachMoney className="h-4 w-4 text-green-500" />
                          <span className="font-medium">Finance</span>
                        </td>
                        <td className="p-3">Profit Margin</td>
                        <td className="p-3">{locationData.moduleMetrics.finance.profitMargin}%</td>
                        <td className="p-3">25%</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">On Track</Badge>
                        </td>
                        <td className="p-3">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 flex items-center gap-2">
                          <PersonCheck className="h-4 w-4 text-purple-500" />
                          <span className="font-medium">HR</span>
                        </td>
                        <td className="p-3">Productivity</td>
                        <td className="p-3">{locationData.moduleMetrics.hr.avgProductivity}%</td>
                        <td className="p-3">85%</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">Exceeding</Badge>
                        </td>
                        <td className="p-3">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab - Enhanced */}
        <TabsContent value="analytics" className="space-y-6">
          {/* Advanced Analytics KPIs */}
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

          {/* Advanced Analytics Charts */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {/* Revenue Forecasting */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Revenue Forecasting</h3>
                    <p className="text-sm text-muted-foreground">Predicted vs actual revenue trends</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={[
                        { month: 'Jan', actual: 450000, predicted: 440000, trend: 460000 },
                        { month: 'Feb', actual: 520000, predicted: 510000, trend: 535000 },
                        { month: 'Mar', actual: 390000, predicted: 420000, trend: 415000 },
                        { month: 'Apr', actual: 570000, predicted: 560000, trend: 580000 },
                        { month: 'May', actual: 495000, predicted: 485000, trend: 505000 },
                        { month: 'Jun', actual: 612000, predicted: 600000, trend: 625000 },
                        { month: 'Jul', actual: 576000, predicted: 570000, trend: 590000 },
                        { month: 'Aug', actual: 534000, predicted: 540000, trend: 545000 },
                        { month: 'Sep', actual: 630000, predicted: 625000, trend: 640000 },
                        { month: 'Oct', actual: null, predicted: 610000, trend: 620000 },
                        { month: 'Nov', actual: null, predicted: 650000, trend: 665000 },
                        { month: 'Dec', actual: null, predicted: 680000, trend: 695000 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => `₹${value?.toLocaleString()}`} />
                        <Area type="monotone" dataKey="actual" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Actual Revenue" />
                        <Line type="monotone" dataKey="predicted" stroke="#ef4444" strokeDasharray="5 5" name="Predicted Revenue" />
                        <Line type="monotone" dataKey="trend" stroke="#10b981" strokeWidth={2} name="Trend Line" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Segmentation Analysis */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Customer Segmentation</h3>
                    <p className="text-sm text-muted-foreground">Revenue contribution by customer segments</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Premium Customers', value: 45, revenue: 2850000, fill: '#3b82f6' },
                            { name: 'Regular Customers', value: 35, revenue: 1950000, fill: '#10b981' },
                            { name: 'New Customers', value: 15, revenue: 750000, fill: '#f59e0b' },
                            { name: 'Occasional Buyers', value: 5, revenue: 250000, fill: '#8b5cf6' }
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({name, value}) => `${name}: ${value}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                        </Pie>
                        <Tooltip formatter={(value, name, props) => [
                          `${value}% (₹${props.payload.revenue.toLocaleString()})`,
                          name
                        ]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Business Intelligence Insights */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Flash className="h-5 w-5 text-yellow-500" />
                    <h4 className="font-semibold">Key Insights</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                      <p className="text-sm font-medium text-green-800">Sales Performance</p>
                      <p className="text-xs text-green-600 mt-1">Sales are exceeding targets by 12% this month</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                      <p className="text-sm font-medium text-blue-800">Customer Growth</p>
                      <p className="text-xs text-blue-600 mt-1">New customer acquisition up 18% from last quarter</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-orange-400">
                      <p className="text-sm font-medium text-orange-800">Inventory Alert</p>
                      <p className="text-xs text-orange-600 mt-1">{locationData.moduleMetrics.warehouse.lowStockItems} items need restocking</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <GpsFixed className="h-5 w-5 text-blue-500" />
                    <h4 className="font-semibold">Predictions</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium">Next Month Revenue</p>
                      <p className="text-lg font-bold text-green-600">₹6.5M</p>
                      <p className="text-xs text-gray-600">Based on current trends</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium">Customer Churn Risk</p>
                      <p className="text-lg font-bold text-orange-600">8.2%</p>
                      <p className="text-xs text-gray-600">Requires attention</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium">Optimal Inventory Level</p>
                      <p className="text-lg font-bold text-blue-600">₹12.5M</p>
                      <p className="text-xs text-gray-600">Recommended stock value</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Warning className="h-5 w-5 text-red-500" />
                    <h4 className="font-semibold">Action Items</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-red-800">Critical</p>
                        <p className="text-xs text-red-600">Resolve payment delays from 3 major clients</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-yellow-800">High Priority</p>
                        <p className="text-xs text-yellow-600">Review pricing strategy for premium segment</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-blue-800">Medium Priority</p>
                        <p className="text-xs text-blue-600">Optimize warehouse layout for better efficiency</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Comparative Analytics Table */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">Comparative Analytics</h3>
                  <p className="text-sm text-muted-foreground">Year-over-year comparison of key metrics</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold">Metric</th>
                        <th className="text-left p-3 font-semibold">Current Year</th>
                        <th className="text-left p-3 font-semibold">Previous Year</th>
                        <th className="text-left p-3 font-semibold">Growth</th>
                        <th className="text-left p-3 font-semibold">Industry Avg</th>
                        <th className="text-left p-3 font-semibold">Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">Total Revenue</td>
                        <td className="p-3">₹58.5M</td>
                        <td className="p-3">₹46.8M</td>
                        <td className="p-3 text-green-600 font-medium">+25.0%</td>
                        <td className="p-3">₹42.0M</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">Above Average</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">Customer Acquisition</td>
                        <td className="p-3">1,245</td>
                        <td className="p-3">985</td>
                        <td className="p-3 text-green-600 font-medium">+26.4%</td>
                        <td className="p-3">950</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">Excellent</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">Average Order Value</td>
                        <td className="p-3">₹3,250</td>
                        <td className="p-3">₹2,890</td>
                        <td className="p-3 text-green-600 font-medium">+12.5%</td>
                        <td className="p-3">₹2,750</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">Above Average</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">Customer Retention</td>
                        <td className="p-3">91.8%</td>
                        <td className="p-3">89.2%</td>
                        <td className="p-3 text-green-600 font-medium">+2.6%</td>
                        <td className="p-3">85.5%</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">Excellent</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">Inventory Turnover</td>
                        <td className="p-3">8.5x</td>
                        <td className="p-3">7.2x</td>
                        <td className="p-3 text-green-600 font-medium">+18.1%</td>
                        <td className="p-3">6.8x</td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-100 text-green-800">Above Average</Badge>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}