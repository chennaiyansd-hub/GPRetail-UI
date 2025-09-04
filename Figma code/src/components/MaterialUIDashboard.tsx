import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
  Paper,
  Avatar,
  LinearProgress,
  Divider,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Popover,
  Button,
  Stack
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Store as StoreIcon,
  Warehouse as WarehouseIcon,
  TrendingUp,
  TrendingDown,
  AttachMoney,
  Inventory,
  People,
  ShoppingCart,
  Receipt,
  AccountBalance,
  LocationOn,
  CalendarToday,
  Search,
  LiveTv,
  CheckCircle,
  BarChart,
  EmojiEvents,
  FlashOn,
  Business,
  CreditCard,
  PersonAdd as PersonCheck,
  Analytics,
  Build,
  Settings,
  ArrowDropDown
} from '@mui/icons-material';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ComposedChart, PieChart, Pie, Cell } from 'recharts';
import { LocationSelector, Location, mockLocations } from './LocationSelector';

// Enhanced mock data that changes based on selected location
const getLocationSpecificData = (location: Location | null) => {
  const baseMultiplier = location ? 
    (location.type === 'store' ? 0.6 : location.type === 'warehouse' ? 1.2 : 1) : 1;
  
  return {
    // Key metrics adjusted for location
    totalBills: { 
      value: Math.floor(576176 * baseMultiplier), 
      count: Math.floor(532 * baseMultiplier), 
      unsettledCount: Math.floor(532 * baseMultiplier * 0.8) 
    },
    settlement: { value: Math.floor(575976 * baseMultiplier) },
    employees: { 
      present: location ? Math.floor(location.employees * 0.92) : 52, 
      total: location ? location.employees : 56 
    },
    stockValue: { 
      primary: Math.floor(33997088.72 * baseMultiplier), 
      secondary: Math.floor(54781869.56 * baseMultiplier) 
    },
    
    // Module metrics adjusted for location
    moduleMetrics: {
      warehouse: {
        stockValue: location?.type === 'warehouse' ? Math.floor(2500000 * baseMultiplier) : Math.floor(8500000 * baseMultiplier),
        lowStockItems: location?.type === 'warehouse' ? Math.floor(12 * baseMultiplier) : Math.floor(45 * baseMultiplier),
        utilizationRate: location?.type === 'warehouse' ? location.utilization || 75 : 78,
        inboundOrders: location?.type === 'warehouse' ? Math.floor(15 * baseMultiplier) : Math.floor(52 * baseMultiplier)
      },
      crm: {
        newLeads: location ? Math.floor((Math.random() * 50 + 20) * baseMultiplier) : 127,
        conversionRate: location ? Math.floor((Math.random() * 20 + 10)) : 15.8,
        activeDeals: location ? Math.floor((Math.random() * 30 + 10) * baseMultiplier) : 89,
        customerSatisfaction: location ? Math.floor(Math.random() * 10 + 85) : 92.5
      },
      sales: {
        monthlyTarget: location?.type === 'store' ? Math.floor(300000 * baseMultiplier) : Math.floor(1200000 * baseMultiplier),
        achievement: location?.type === 'store' ? 85 : 88,
        avgOrderValue: location?.type === 'store' ? Math.floor(2800 * baseMultiplier) : Math.floor(3200 * baseMultiplier),
        newCustomers: location ? Math.floor((Math.random() * 20 + 10) * baseMultiplier) : 45
      },
      finance: {
        totalReceivables: Math.floor(425000 * baseMultiplier),
        totalPayables: Math.floor(285000 * baseMultiplier),
        cashFlow: Math.floor(180000 * baseMultiplier),
        profitMargin: location ? Math.floor(Math.random() * 10 + 20) : 24.5
      },
      hr: {
        totalEmployees: location ? location.employees : 78,
        presentToday: location ? Math.floor(location.employees * 0.92) : Math.floor(78 * 0.92),
        onLeave: location ? Math.floor(location.employees * 0.08) : Math.floor(78 * 0.08),
        avgProductivity: location ? Math.floor(Math.random() * 15 + 80) : 87.5
      }
    }
  };
};

// Mock data for charts - now location-aware
const getHourlySalesData = (location: Location | null) => {
  const multiplier = location ? (location.type === 'store' ? 0.7 : 1.3) : 1;
  return [
    { hour: '6 AM', billCount: Math.floor(12 * multiplier), salesValue: Math.floor(45000 * multiplier), time: '06:00' },
    { hour: '7 AM', billCount: Math.floor(18 * multiplier), salesValue: Math.floor(68000 * multiplier), time: '07:00' },
    { hour: '8 AM', billCount: Math.floor(25 * multiplier), salesValue: Math.floor(95000 * multiplier), time: '08:00' },
    { hour: '9 AM', billCount: Math.floor(32 * multiplier), salesValue: Math.floor(125000 * multiplier), time: '09:00' },
    { hour: '10 AM', billCount: Math.floor(45 * multiplier), salesValue: Math.floor(175000 * multiplier), time: '10:00' },
    { hour: '11 AM', billCount: Math.floor(52 * multiplier), salesValue: Math.floor(198000 * multiplier), time: '11:00' },
    { hour: '12 PM', billCount: Math.floor(68 * multiplier), salesValue: Math.floor(258000 * multiplier), time: '12:00' },
    { hour: '1 PM', billCount: Math.floor(75 * multiplier), salesValue: Math.floor(285000 * multiplier), time: '13:00' },
    { hour: '2 PM', billCount: Math.floor(58 * multiplier), salesValue: Math.floor(215000 * multiplier), time: '14:00' },
    { hour: '3 PM', billCount: Math.floor(42 * multiplier), salesValue: Math.floor(165000 * multiplier), time: '15:00' },
    { hour: '4 PM', billCount: Math.floor(38 * multiplier), salesValue: Math.floor(148000 * multiplier), time: '16:00' },
    { hour: '5 PM', billCount: Math.floor(55 * multiplier), salesValue: Math.floor(208000 * multiplier), time: '17:00' },
    { hour: '6 PM', billCount: Math.floor(72 * multiplier), salesValue: Math.floor(275000 * multiplier), time: '18:00' },
    { hour: '7 PM', billCount: Math.floor(68 * multiplier), salesValue: Math.floor(265000 * multiplier), time: '19:00' },
    { hour: '8 PM', billCount: Math.floor(45 * multiplier), salesValue: Math.floor(185000 * multiplier), time: '20:00' },
    { hour: '9 PM', billCount: Math.floor(28 * multiplier), salesValue: Math.floor(115000 * multiplier), time: '21:00' },
    { hour: '10 PM', billCount: Math.floor(15 * multiplier), salesValue: Math.floor(68000 * multiplier), time: '22:00' },
    { hour: '11 PM', billCount: Math.floor(8 * multiplier), salesValue: Math.floor(35000 * multiplier), time: '23:00' },
  ];
};

const getDailyBusinessTrend = (location: Location | null) => {
  const multiplier = location ? (location.type === 'store' ? 0.8 : 1.2) : 1;
  return [
    { date: 'Oct 12', salesValue: 4.2 * multiplier, units: 1.8 * multiplier, formattedDate: '12/10/2021' },
    { date: 'Oct 13', salesValue: 3.8 * multiplier, units: 1.6 * multiplier, formattedDate: '13/10/2021' },
    { date: 'Oct 14', salesValue: 4.5 * multiplier, units: 2.1 * multiplier, formattedDate: '14/10/2021' },
    { date: 'Oct 15', salesValue: 5.2 * multiplier, units: 2.4 * multiplier, formattedDate: '15/10/2021' },
    { date: 'Oct 16', salesValue: 4.8 * multiplier, units: 2.2 * multiplier, formattedDate: '16/10/2021' },
    { date: 'Oct 17', salesValue: 5.8 * multiplier, units: 2.8 * multiplier, formattedDate: '17/10/2021' },
    { date: 'Oct 18', salesValue: 6.2 * multiplier, units: 3.1 * multiplier, formattedDate: '18/10/2021' },
    { date: 'Oct 19', salesValue: 5.5 * multiplier, units: 2.7 * multiplier, formattedDate: '19/10/2021' },
    { date: 'Oct 20', salesValue: 4.9 * multiplier, units: 2.3 * multiplier, formattedDate: '20/10/2021' },
    { date: 'Oct 21', salesValue: 5.3 * multiplier, units: 2.5 * multiplier, formattedDate: '21/10/2021' },
    { date: 'Oct 22', salesValue: 6.0 * multiplier, units: 2.9 * multiplier, formattedDate: '22/10/2021' },
    { date: 'Oct 23', salesValue: 5.7 * multiplier, units: 2.8 * multiplier, formattedDate: '23/10/2021' },
    { date: 'Oct 24', salesValue: 6.5 * multiplier, units: 3.2 * multiplier, formattedDate: '24/10/2021' },
    { date: 'Oct 25', salesValue: 5.8 * multiplier, units: 2.9 * multiplier, formattedDate: '25/10/2021' },
    { date: 'Oct 26', salesValue: 6.8 * multiplier, units: 3.4 * multiplier, formattedDate: '26/10/2021' },
    { date: 'Oct 27', salesValue: 7.2 * multiplier, units: 3.6 * multiplier, formattedDate: '27/10/2021' },
  ];
};

const getSettlementData = (location: Location | null) => {
  const multiplier = location ? 0.7 : 1;
  return [
    { method: 'Cash', chennai: Math.floor(125000 * multiplier), madurai: Math.floor(98000 * multiplier), total: Math.floor(223000 * multiplier), color: '#4caf50' },
    { method: 'Card', chennai: Math.floor(185000 * multiplier), madurai: Math.floor(142000 * multiplier), total: Math.floor(327000 * multiplier), color: '#2196f3' },
    { method: 'UPI', chennai: Math.floor(96000 * multiplier), madurai: Math.floor(78000 * multiplier), total: Math.floor(174000 * multiplier), color: '#9c27b0' },
    { method: 'Credit', chennai: Math.floor(45000 * multiplier), madurai: Math.floor(32000 * multiplier), total: Math.floor(77000 * multiplier), color: '#ff9800' },
    { method: 'Return', chennai: Math.floor(-8000 * multiplier), madurai: Math.floor(-5000 * multiplier), total: Math.floor(-13000 * multiplier), color: '#f44336' },
    { method: 'Discount', chennai: Math.floor(-12000 * multiplier), madurai: Math.floor(-8000 * multiplier), total: Math.floor(-20000 * multiplier), color: '#9e9e9e' },
  ];
};

const getDailySalesBreakup = (location: Location | null) => {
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
  { status: 'Invoice Preparation', count: 85, color: '#ff9800', percentage: 34 },
  { status: 'Barcode Generating', count: 92, color: '#2196f3', percentage: 37 },
  { status: 'Completed', count: 73, color: '#4caf50', percentage: 29 },
];

const getStockValueByLocation = (location: Location | null) => {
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
    { location: 'Warehouse', stockValue: 15895000, saleValue: 2850000, type: 'warehouse' },
    { location: 'Madurai', stockValue: 8950000, saleValue: 1650000, type: 'store' },
    { location: 'Chennai', stockValue: 12450000, saleValue: 2250000, type: 'store' },
  ];
};

const fastMovingProducts = [
  { name: 'Amreen Boutique', product: 'Saree-1', quantity: 145, value: 285000, trend: 'up' },
  { name: 'Silk Center', product: 'Designer Lehenga', quantity: 98, value: 195000, trend: 'up' },
  { name: 'Fashion Palace', product: 'Cotton Kurti', quantity: 125, value: 165000, trend: 'up' },
  { name: 'Textile World', product: 'Silk Dupatta', quantity: 87, value: 142000, trend: 'down' },
  { name: 'Designer Hub', product: 'Party Wear', quantity: 76, value: 125000, trend: 'up' },
];

const getSalespersonData = (location: Location | null) => {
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

// Custom Material UI Location Selector
function MaterialLocationSelector({ selectedLocation, onLocationChange }: {
  selectedLocation: Location | null;
  onLocationChange: (location: Location | null) => void;
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLocationSelect = (location: Location | null) => {
    onLocationChange(location);
    handleClose();
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <Button
        variant="outlined"
        onClick={handleClick}
        endIcon={<ArrowDropDown sx={{ fontSize: '1rem' }} />}
        startIcon={selectedLocation ? 
          (selectedLocation.type === 'store' ? <StoreIcon sx={{ fontSize: '1rem' }} /> : <WarehouseIcon sx={{ fontSize: '1rem' }} />) : 
          <Business sx={{ fontSize: '1rem' }} />
        }
        sx={{ 
          minWidth: 240, 
          height: '36px',
          justifyContent: 'space-between', 
          textTransform: 'none',
          fontSize: '0.875rem'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
            {selectedLocation ? selectedLocation.name : 'All Locations'}
          </Typography>
          {selectedLocation && (
            <Chip label={selectedLocation.id} size="small" variant="outlined" sx={{ fontSize: '0.625rem', height: '20px' }} />
          )}
        </Box>
      </Button>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <Box sx={{ width: 480, p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>Select Location</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip label={`${mockLocations.filter(l => l.type === 'store').length} Stores`} size="small" variant="outlined" sx={{ fontSize: '0.625rem', height: '20px' }} />
              <Chip label={`${mockLocations.filter(l => l.type === 'warehouse').length} Warehouses`} size="small" variant="outlined" sx={{ fontSize: '0.625rem', height: '20px' }} />
            </Box>
          </Box>

          <List dense>
            <ListItem button onClick={() => handleLocationSelect(null)} sx={{ py: 1 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Business sx={{ fontSize: '1rem' }} />
              </ListItemIcon>
              <ListItemText 
                primary={
                  <Typography variant="body2" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>All Locations</Typography>
                }
                secondary={
                  <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>View consolidated data across all stores and warehouses</Typography>
                }
              />
              {!selectedLocation && <CheckCircle color="success" sx={{ fontSize: '1rem' }} />}
            </ListItem>
            <Divider sx={{ my: 1 }} />

            <Typography variant="subtitle2" sx={{ px: 2, py: 0.5, color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600 }}>
              Stores ({mockLocations.filter(l => l.type === 'store').length})
            </Typography>
            {mockLocations.filter(l => l.type === 'store').map((location) => (
              <ListItem key={location.id} button onClick={() => handleLocationSelect(location)} sx={{ py: 1 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <StoreIcon color="primary" sx={{ fontSize: '1rem' }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>{location.name}</Typography>
                      <Chip 
                        label={location.status} 
                        size="small" 
                        color={location.status === 'active' ? 'success' : 'default'}
                        sx={{ fontSize: '0.625rem', height: '18px' }}
                      />
                    </Box>
                  }
                  secondary={
                    <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                      {location.city}, {location.state} • {location.employees} employees
                    </Typography>
                  }
                />
                {location.revenue && (
                  <Typography variant="body2" color="success.main" sx={{ fontSize: '0.75rem', fontWeight: 500, mr: 1 }}>
                    ₹{location.revenue.toLocaleString()}
                  </Typography>
                )}
                {selectedLocation?.id === location.id && <CheckCircle color="success" sx={{ fontSize: '1rem' }} />}
              </ListItem>
            ))}

            <Typography variant="subtitle2" sx={{ px: 2, py: 0.5, color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600 }}>
              Warehouses ({mockLocations.filter(l => l.type === 'warehouse').length})
            </Typography>
            {mockLocations.filter(l => l.type === 'warehouse').map((location) => (
              <ListItem key={location.id} button onClick={() => handleLocationSelect(location)} sx={{ py: 1 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <WarehouseIcon color="success" sx={{ fontSize: '1rem' }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>{location.name}</Typography>
                      <Chip 
                        label={location.status} 
                        size="small" 
                        color={location.status === 'active' ? 'success' : 'default'}
                        sx={{ fontSize: '0.625rem', height: '18px' }}
                      />
                    </Box>
                  }
                  secondary={
                    <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                      {location.city}, {location.state} • {location.employees} employees
                    </Typography>
                  }
                />
                {location.utilization && (
                  <Typography variant="body2" color="success.main" sx={{ fontSize: '0.75rem', fontWeight: 500, mr: 1 }}>
                    {location.utilization}%
                  </Typography>
                )}
                {selectedLocation?.id === location.id && <CheckCircle color="success" sx={{ fontSize: '1rem' }} />}
              </ListItem>
            ))}
          </List>
        </Box>
      </Popover>
    </>
  );
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

export function MaterialUIDashboard() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [dateRange, setDateRange] = useState('25/10/2021 – 25/10/2021');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState(0);

  // Get location-specific data
  const locationData = getLocationSpecificData(selectedLocation);
  const hourlySalesData = getHourlySalesData(selectedLocation);
  const dailyBusinessTrend = getDailyBusinessTrend(selectedLocation);
  const settlementData = getSettlementData(selectedLocation);
  const dailySalesBreakup = getDailySalesBreakup(selectedLocation);
  const stockValueByLocation = getStockValueByLocation(selectedLocation);
  const salespersonData = getSalespersonData(selectedLocation);

  const locationSummary = selectedLocation 
    ? `${selectedLocation.name} (${selectedLocation.city})` 
    : 'All Locations';

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  // Metric Card Component with proper sizing
  const MetricCard = ({ 
    title, 
    value, 
    subtitle, 
    icon: Icon, 
    trend, 
    change,
    color = 'primary'
  }: {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: any;
    trend?: 'up' | 'down';
    change?: number;
    color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning';
  }) => (
    <Card elevation={1} sx={{ height: '100%' }}>
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
            {title}
          </Typography>
          <Avatar sx={{ bgcolor: `${color}.main`, width: 32, height: 32 }}>
            <Icon sx={{ fontSize: '1rem' }} />
          </Avatar>
        </Box>
        <Typography variant="h4" component="div" sx={{ fontSize: '1.25rem', fontWeight: 600, mb: 0.5 }}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 1 }}>
            {subtitle}
          </Typography>
        )}
        {change && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {trend === 'up' ? (
              <TrendingUp sx={{ mr: 0.5, fontSize: '1rem', color: 'success.main' }} />
            ) : (
              <TrendingDown sx={{ mr: 0.5, fontSize: '1rem', color: 'error.main' }} />
            )}
            <Typography 
              variant="body2" 
              sx={{ 
                fontSize: '0.75rem',
                color: trend === 'up' ? 'success.main' : 'error.main',
                fontWeight: 500
              }}
            >
              {Math.abs(change)}% from last month
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 2 }}>
      {/* Header - More compact */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h2" component="h1" sx={{ mb: 0.5, fontSize: '1.5rem', fontWeight: 600 }}>
              Business Intelligence Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
              Comprehensive business analytics and insights for {locationSummary}
            </Typography>
          </Box>
          
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems="center">
            {/* Date Range - Smaller */}
            <Paper elevation={0} sx={{ px: 1.5, py: 0.75, display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'grey.50', border: '1px solid', borderColor: 'grey.200' }}>
              <CalendarToday sx={{ fontSize: '0.875rem', color: 'text.secondary' }} />
              <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>{dateRange}</Typography>
            </Paper>
            
            {/* Search - Smaller */}
            <TextField
              size="small"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ fontSize: '1rem' }} />
                  </InputAdornment>
                ),
              }}
              sx={{ 
                width: 200,
                '& .MuiOutlinedInput-root': {
                  fontSize: '0.875rem',
                  height: '36px',
                }
              }}
            />
            
            {/* Location Selector - Smaller */}
            <MaterialLocationSelector 
              selectedLocation={selectedLocation}
              onLocationChange={setSelectedLocation}
            />
            
            {/* Live Data Indicator - Smaller */}
            <Chip 
              icon={<LiveTv sx={{ fontSize: '0.875rem' }} />} 
              label="Live Data" 
              variant="outlined" 
              color="success"
              size="small"
              sx={{ fontSize: '0.75rem', height: '28px' }}
            />
          </Stack>
        </Box>

        {/* Location Info Banner - More compact */}
        {selectedLocation && (
          <Paper elevation={1} sx={{ p: 2, bgcolor: 'grey.50', borderLeft: 3, borderColor: 'primary.main' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ 
                  bgcolor: selectedLocation.type === 'store' ? 'primary.main' : 'success.main',
                  width: 36,
                  height: 36
                }}>
                  {selectedLocation.type === 'store' ? <StoreIcon sx={{ fontSize: '1.125rem' }} /> : <WarehouseIcon sx={{ fontSize: '1.125rem' }} />}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>{selectedLocation.name}</Typography>
                  <Stack direction="row" spacing={2} sx={{ mt: 0.25 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <LocationOn sx={{ fontSize: '0.75rem', color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                        {selectedLocation.address}, {selectedLocation.city}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <PersonCheck sx={{ fontSize: '0.75rem', color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                        Manager: {selectedLocation.manager}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <People sx={{ fontSize: '0.75rem', color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                        {selectedLocation.employees} employees
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Box>
              <Chip 
                label={selectedLocation.status}
                color={selectedLocation.status === 'active' ? 'success' : 'default'}
                size="small"
                sx={{ fontSize: '0.75rem' }}
              />
            </Box>
          </Paper>
        )}
      </Box>

      {/* Main Content Tabs - More compact */}
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange} aria-label="dashboard tabs" sx={{ minHeight: '42px' }}>
            <Tab label="Overview" sx={{ minHeight: '42px', fontSize: '0.875rem' }} />
            <Tab label="Performance" sx={{ minHeight: '42px', fontSize: '0.875rem' }} />
            <Tab label="Module Reports" sx={{ minHeight: '42px', fontSize: '0.875rem' }} />
            <Tab label="Analytics" sx={{ minHeight: '42px', fontSize: '0.875rem' }} />
          </Tabs>
        </Box>

        <TabPanel value={activeTab} index={0}>
          {/* Key Metrics Cards - Smaller spacing */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Bills"
                value={`₹${locationData.totalBills.value.toLocaleString()}`}
                subtitle={`${locationData.totalBills.count} bills (${locationData.totalBills.unsettledCount} Unsettled)`}
                icon={Receipt}
                trend="up"
                change={12.5}
                color="primary"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Settlement"
                value={`₹${locationData.settlement.value.toLocaleString()}`}
                icon={AccountBalance}
                trend="up"
                change={8.2}
                color="success"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Employees"
                value={`${locationData.employees.present}/${locationData.employees.total}`}
                subtitle="Present/Total"
                icon={People}
                trend="up"
                change={3.8}
                color="warning"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Stock Value"
                value={`₹${locationData.stockValue.primary.toLocaleString()}`}
                subtitle={`₹${locationData.stockValue.secondary.toLocaleString()}`}
                icon={Inventory}
                trend="down"
                change={2.1}
                color="secondary"
              />
            </Grid>
          </Grid>

          {/* Charts - Smaller spacing */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mb: 0.5 }}>
                    Sales Graph (Hourly)
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Bill count and sales value throughout the day
                  </Typography>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={hourlySalesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="hour" 
                          angle={-45}
                          textAnchor="end"
                          height={80}
                          fontSize={11}
                        />
                        <YAxis yAxisId="bills" orientation="left" fontSize={11} />
                        <YAxis yAxisId="sales" orientation="right" fontSize={11} />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'billCount' ? `${value} Bills` : `₹${value.toLocaleString()}`,
                            name === 'billCount' ? 'Bill Count' : 'Sales Value'
                          ]}
                          contentStyle={{ fontSize: '0.75rem' }}
                        />
                        <Bar yAxisId="bills" dataKey="billCount" fill="#2196f3" name="billCount" />
                        <Line yAxisId="sales" type="monotone" dataKey="salesValue" stroke="#f44336" strokeWidth={3} name="salesValue" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mb: 0.5 }}>
                    Business Trend (Daily)
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Daily sales value (Lakhs) and units (Crores)
                  </Typography>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={dailyBusinessTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" fontSize={11} />
                        <YAxis yAxisId="sales" orientation="left" fontSize={11} />
                        <YAxis yAxisId="units" orientation="right" fontSize={11} />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'salesValue' ? `₹${value.toFixed(1)}L` : `${value.toFixed(1)}Cr`,
                            name === 'salesValue' ? 'Sales Value' : 'Units'
                          ]}
                          contentStyle={{ fontSize: '0.75rem' }}
                        />
                        <Bar yAxisId="sales" dataKey="salesValue" fill="#4caf50" />
                        <Bar yAxisId="sales" dataKey="units" fill="#ff9800" />
                        <Line yAxisId="units" type="monotone" dataKey="units" stroke="#9c27b0" strokeWidth={3} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Sales Summary and Settlement - Smaller spacing */}
          <Grid container spacing={2}>
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mb: 0.5 }}>
                    Daily Sales Summary
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Today Sale: ₹{locationData.totalBills.value.toLocaleString()} ({locationData.totalBills.count} bills)
                  </Typography>
                  <Box>
                    <Grid container spacing={1} sx={{ mb: 1, fontWeight: 600, fontSize: '0.75rem' }}>
                      <Grid item xs={3}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Company</Typography></Grid>
                      <Grid item xs={2}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Location</Typography></Grid>
                      <Grid item xs={2}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Count</Typography></Grid>
                      <Grid item xs={2}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Quantity</Typography></Grid>
                      <Grid item xs={3}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Value</Typography></Grid>
                    </Grid>
                    <Divider sx={{ mb: 1.5 }} />
                    {dailySalesBreakup.map((item, index) => (
                      <Grid container spacing={1} key={index} sx={{ mb: 1 }}>
                        <Grid item xs={3}>
                          <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>{item.company}</Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <LocationOn sx={{ fontSize: '0.75rem' }} />
                            <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>{item.location}</Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>{item.count}</Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>{item.quantity}</Typography>
                        </Grid>
                        <Grid item xs={3}>
                          <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                            ₹{item.value.toLocaleString()}
                          </Typography>
                        </Grid>
                      </Grid>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mb: 0.5 }}>
                    Settlement Details
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Payment method breakdown by location
                  </Typography>
                  <Box>
                    <Grid container spacing={1} sx={{ mb: 1 }}>
                      <Grid item xs={3}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Method</Typography></Grid>
                      <Grid item xs={3}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Chennai</Typography></Grid>
                      <Grid item xs={3}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Madurai</Typography></Grid>
                      <Grid item xs={3}><Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Total</Typography></Grid>
                    </Grid>
                    <Divider sx={{ mb: 1.5 }} />
                    {settlementData.map((item, index) => (
                      <Grid container spacing={1} key={index} sx={{ mb: 1 }}>
                        <Grid item xs={3}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box 
                              sx={{ 
                                width: 8, 
                                height: 8, 
                                borderRadius: '50%', 
                                backgroundColor: item.color 
                              }} 
                            />
                            <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>{item.method}</Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={3}>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              fontSize: '0.75rem',
                              fontWeight: 500,
                              color: item.chennai < 0 ? 'error.main' : 'text.primary'
                            }}
                          >
                            ₹{Math.abs(item.chennai).toLocaleString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={3}>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              fontSize: '0.75rem',
                              fontWeight: 500,
                              color: item.madurai < 0 ? 'error.main' : 'text.primary'
                            }}
                          >
                            ₹{Math.abs(item.madurai).toLocaleString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={3}>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              fontSize: '0.75rem',
                              fontWeight: 500,
                              color: item.total < 0 ? 'error.main' : 'text.primary'
                            }}
                          >
                            ₹{Math.abs(item.total).toLocaleString()}
                          </Typography>
                        </Grid>
                      </Grid>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={activeTab} index={1}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Revenue Growth"
                value={`${locationData.moduleMetrics.finance.profitMargin}%`}
                icon={AttachMoney}
                trend="up"
                change={12.5}
                color="success"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Customer Satisfaction"
                value={`${locationData.moduleMetrics.crm.customerSatisfaction}%`}
                icon={People}
                trend="up"
                change={8.2}
                color="primary"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Efficiency Rate"
                value={`${locationData.moduleMetrics.warehouse.utilizationRate}%`}
                icon={FlashOn}
                trend="up"
                change={3.8}
                color="warning"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Employee Productivity"
                value={`${locationData.moduleMetrics.hr.avgProductivity}%`}
                icon={EmojiEvents}
                trend="down"
                change={2.1}
                color="secondary"
              />
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={activeTab} index={2}>
          <Grid container spacing={2}>
            {[
              { 
                title: 'Warehouse', 
                icon: WarehouseIcon, 
                color: 'success.main',
                metrics: [
                  { label: 'Stock Value', value: `₹${locationData.moduleMetrics.warehouse.stockValue.toLocaleString()}` },
                  { label: 'Low Stock Items', value: locationData.moduleMetrics.warehouse.lowStockItems },
                  { label: 'Utilization Rate', value: `${locationData.moduleMetrics.warehouse.utilizationRate}%` },
                  { label: 'Inbound Orders', value: locationData.moduleMetrics.warehouse.inboundOrders }
                ]
              },
              { 
                title: 'CRM', 
                icon: People, 
                color: 'primary.main',
                metrics: [
                  { label: 'New Leads', value: locationData.moduleMetrics.crm.newLeads },
                  { label: 'Conversion Rate', value: `${locationData.moduleMetrics.crm.conversionRate}%` },
                  { label: 'Active Deals', value: locationData.moduleMetrics.crm.activeDeals },
                  { label: 'Satisfaction', value: `${locationData.moduleMetrics.crm.customerSatisfaction}%` }
                ]
              },
              { 
                title: 'Sales', 
                icon: ShoppingCart, 
                color: 'secondary.main',
                metrics: [
                  { label: 'Target Achievement', value: `${locationData.moduleMetrics.sales.achievement}%` },
                  { label: 'Avg Order Value', value: `₹${locationData.moduleMetrics.sales.avgOrderValue.toLocaleString()}` },
                  { label: 'New Customers', value: locationData.moduleMetrics.sales.newCustomers },
                  { label: 'Monthly Target', value: `₹${locationData.moduleMetrics.sales.monthlyTarget.toLocaleString()}` }
                ]
              },
              { 
                title: 'Finance', 
                icon: CreditCard, 
                color: 'warning.main',
                metrics: [
                  { label: 'Receivables', value: `₹${locationData.moduleMetrics.finance.totalReceivables.toLocaleString()}` },
                  { label: 'Payables', value: `₹${locationData.moduleMetrics.finance.totalPayables.toLocaleString()}` },
                  { label: 'Cash Flow', value: `₹${locationData.moduleMetrics.finance.cashFlow.toLocaleString()}` },
                  { label: 'Profit Margin', value: `${locationData.moduleMetrics.finance.profitMargin}%` }
                ]
              },
              { 
                title: 'HR', 
                icon: PersonCheck, 
                color: 'error.main',
                metrics: [
                  { label: 'Total Employees', value: locationData.moduleMetrics.hr.totalEmployees },
                  { label: 'Present Today', value: locationData.moduleMetrics.hr.presentToday },
                  { label: 'On Leave', value: locationData.moduleMetrics.hr.onLeave },
                  { label: 'Productivity', value: `${locationData.moduleMetrics.hr.avgProductivity}%` }
                ]
              },
              { 
                title: 'Analytics', 
                icon: Analytics, 
                color: 'info.main',
                metrics: [
                  { label: 'Reports Generated', value: 156 },
                  { label: 'Data Accuracy', value: '98.5%' },
                  { label: 'Automated Alerts', value: 23 },
                  { label: 'Dashboards Active', value: 12 }
                ]
              }
            ].map((module, index) => (
              <Grid item xs={12} md={6} lg={4} key={index}>
                <Card elevation={1}>
                  <CardContent sx={{ p: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                      <Avatar sx={{ bgcolor: module.color, width: 28, height: 28 }}>
                        <module.icon sx={{ fontSize: '0.875rem' }} />
                      </Avatar>
                      <Typography variant="h6" sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{module.title}</Typography>
                    </Box>
                    <Box>
                      {module.metrics.map((metric, metricIndex) => (
                        <Box key={metricIndex} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                            {metric.label}
                          </Typography>
                          <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
                            {metric.value}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Additional Module Sections - Compact */}
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                    <WarehouseIcon sx={{ fontSize: '1rem' }} />
                    <Typography variant="h6" sx={{ fontSize: '0.875rem', fontWeight: 600 }}>Warehouse Activities</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Total warehouse activities: {warehouseActivities.reduce((sum, item) => sum + item.count, 0)}
                  </Typography>
                  <Box>
                    {warehouseActivities.map((activity, index) => (
                      <Box key={index} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box 
                              sx={{ 
                                width: 8, 
                                height: 8, 
                                borderRadius: '50%', 
                                backgroundColor: activity.color 
                              }} 
                            />
                            <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
                              {activity.status}
                            </Typography>
                          </Box>
                          <Chip label={activity.count} size="small" variant="outlined" sx={{ fontSize: '0.625rem', height: '20px' }} />
                        </Box>
                        <LinearProgress 
                          variant="determinate" 
                          value={activity.percentage} 
                          sx={{ height: 6, borderRadius: 3 }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'right', mt: 0.25, fontSize: '0.625rem' }}>
                          {activity.percentage}%
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                    <Business sx={{ fontSize: '1rem' }} />
                    <Typography variant="h6" sx={{ fontSize: '0.875rem', fontWeight: 600 }}>Stock Value (Location Wise)</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Stock and sale value by location
                  </Typography>
                  <Box>
                    {stockValueByLocation.map((location, index) => (
                      <Paper key={index} elevation={0} sx={{ p: 1.5, mb: 1.5, bgcolor: 'grey.50', border: '1px solid', borderColor: 'grey.200' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ 
                              bgcolor: location.type === 'warehouse' ? 'success.main' : 'primary.main',
                              width: 28,
                              height: 28
                            }}>
                              {location.type === 'warehouse' ? <WarehouseIcon sx={{ fontSize: '0.875rem' }} /> : <StoreIcon sx={{ fontSize: '0.875rem' }} />}
                            </Avatar>
                            <Box>
                              <Typography variant="body1" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                                {location.location}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.625rem' }}>
                                {location.type === 'warehouse' ? 'Warehouse' : 'Store'}
                              </Typography>
                            </Box>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="body1" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                              ₹{location.stockValue.toLocaleString()}
                            </Typography>
                            <Typography variant="body2" color="success.main" sx={{ fontSize: '0.625rem' }}>
                              ₹{location.saleValue.toLocaleString()}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.625rem' }}>
                              Stock / Sale
                            </Typography>
                          </Box>
                        </Box>
                      </Paper>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={activeTab} index={3}>
          <Grid container spacing={2}>
            {/* Fast Moving Products - Compact */}
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                    <FlashOn color="warning" sx={{ fontSize: '1rem' }} />
                    <Typography variant="h6" sx={{ fontSize: '0.875rem', fontWeight: 600 }}>Fast Moving Products</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Top products by sale quantity & value
                  </Typography>
                  <Box>
                    {fastMovingProducts.map((product, index) => (
                      <Paper key={index} elevation={0} sx={{ p: 1.5, mb: 1.5, bgcolor: 'grey.50', border: '1px solid', borderColor: 'grey.200' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ bgcolor: 'warning.main', width: 28, height: 28 }}>
                              <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                                {index + 1}
                              </Typography>
                            </Avatar>
                            <Box>
                              <Typography variant="body1" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                                {product.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.625rem' }}>
                                {product.product}
                              </Typography>
                            </Box>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <Typography variant="body1" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                                Qty: {product.quantity}
                              </Typography>
                              {product.trend === 'up' ? (
                                <TrendingUp color="success" sx={{ fontSize: '0.875rem' }} />
                              ) : (
                                <TrendingDown color="error" sx={{ fontSize: '0.875rem' }} />
                              )}
                            </Box>
                            <Typography variant="body2" color="success.main" sx={{ fontSize: '0.625rem' }}>
                              ₹{product.value.toLocaleString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Paper>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Salesperson Performance - Compact */}
            <Grid item xs={12} lg={6}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                    <EmojiEvents color="warning" sx={{ fontSize: '1rem' }} />
                    <Typography variant="h6" sx={{ fontSize: '0.875rem', fontWeight: 600 }}>
                      {selectedLocation?.type === 'warehouse' ? 'Warehouse Team' : 'Salesperson Performance'}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Top performing sales representatives
                  </Typography>
                  <Box>
                    {salespersonData.map((person, index) => (
                      <Paper key={index} elevation={0} sx={{ p: 1.5, mb: 1.5, bgcolor: 'grey.50', border: '1px solid', borderColor: 'grey.200' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ 
                              bgcolor: person.rank === 1 ? 'warning.main' : 
                                      person.rank === 2 ? 'grey.400' :
                                      person.rank === 3 ? 'warning.light' : 'grey.300',
                              width: 28,
                              height: 28
                            }}>
                              {person.rank === 1 ? (
                                <EmojiEvents sx={{ fontSize: '0.875rem' }} />
                              ) : (
                                <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                                  {person.rank}
                                </Typography>
                              )}
                            </Avatar>
                            <Box>
                              <Typography variant="body1" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                                {person.name}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <LocationOn sx={{ fontSize: '0.625rem', color: 'text.secondary' }} />
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.625rem' }}>
                                  {person.location}
                                  {person.note && ` - ${person.note}`}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            {person.note ? (
                              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.625rem' }}>
                                Management Role
                              </Typography>
                            ) : (
                              <>
                                <Typography variant="body1" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                                  Qty: {person.quantity}
                                </Typography>
                                <Typography variant="body2" color="success.main" sx={{ fontSize: '0.625rem' }}>
                                  ₹{person.value.toLocaleString()}
                                </Typography>
                              </>
                            )}
                          </Box>
                        </Box>
                      </Paper>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Location Comparison Chart - Compact */}
            <Grid item xs={12}>
              <Card elevation={1}>
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 0.5 }}>
                    Location Performance Comparison
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mb: 2 }}>
                    Performance metrics across all locations
                  </Typography>
                  <Box sx={{ height: 350 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mockLocations.filter(l => l.status === 'active').map(location => ({
                        name: location.name.split(' ')[0],
                        revenue: location.type === 'store' ? (location.revenue || 0) / 1000 : 0,
                        employees: location.employees,
                        utilization: location.type === 'warehouse' ? location.utilization : 0,
                        type: location.type
                      }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" fontSize={11} />
                        <YAxis fontSize={11} />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'revenue' ? `₹${(value * 1000).toLocaleString()}` : value,
                            name === 'revenue' ? 'Revenue' : name === 'employees' ? 'Employees' : 'Utilization %'
                          ]}
                          contentStyle={{ fontSize: '0.75rem' }}
                        />
                        <Bar dataKey="revenue" fill="#2196f3" name="revenue" />
                        <Bar dataKey="employees" fill="#4caf50" name="employees" />
                        <Bar dataKey="utilization" fill="#ff9800" name="utilization" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
      </Box>
    </Box>
  );
}