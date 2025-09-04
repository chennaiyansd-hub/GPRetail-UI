import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { LocationSelector, Location, mockLocations } from './LocationSelector';
import { 
  Calendar,
  Search,
  Filter,
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  Users, 
  ShoppingCart,
  AlertTriangle,
  CheckCircle,
  Store,
  Warehouse,
  CreditCard,
  UserCheck,
  BarChart3,
  Clock,
  Target,
  Zap,
  Receipt,
  Banknote,
  Building,
  Star,
  Trophy,
  MapPin,
  Activity,
  Archive,
  Truck,
  Award,
  Building2,
  CheckCircle2
} from 'lucide-react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, BarChart, RadialBarChart, RadialBar } from 'recharts';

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

// Mock data for the dashboard - now location-aware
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
  const locationName = location ? location.city : 'All';
  
  return [
    { method: 'Cash', chennai: Math.floor(125000 * multiplier), madurai: Math.floor(98000 * multiplier), total: Math.floor(223000 * multiplier), color: '#22c55e' },
    { method: 'Card', chennai: Math.floor(185000 * multiplier), madurai: Math.floor(142000 * multiplier), total: Math.floor(327000 * multiplier), color: '#3b82f6' },
    { method: 'UPI', chennai: Math.floor(96000 * multiplier), madurai: Math.floor(78000 * multiplier), total: Math.floor(174000 * multiplier), color: '#8b5cf6' },
    { method: 'Credit', chennai: Math.floor(45000 * multiplier), madurai: Math.floor(32000 * multiplier), total: Math.floor(77000 * multiplier), color: '#f59e0b' },
    { method: 'Return', chennai: Math.floor(-8000 * multiplier), madurai: Math.floor(-5000 * multiplier), total: Math.floor(-13000 * multiplier), color: '#ef4444' },
    { method: 'Discount', chennai: Math.floor(-12000 * multiplier), madurai: Math.floor(-8000 * multiplier), total: Math.floor(-20000 * multiplier), color: '#64748b' },
  ];
};

const getDailySalesBreakup = (location: Location | null) => {
  if (location) {
    // Show only data for the selected location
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

export function ComprehensiveDashboard() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [dateRange, setDateRange] = useState('25/10/2021 – 25/10/2021');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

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

  const MetricCard = ({ 
    title, 
    primaryValue, 
    secondaryValue, 
    icon: Icon, 
    trend, 
    subtitle,
    color = "default"
  }: {
    title: string;
    primaryValue: string;
    secondaryValue?: string;
    icon: any;
    trend?: 'up' | 'down' | 'neutral';
    subtitle?: string;
    color?: string;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">₹{primaryValue}</div>
        {secondaryValue && (
          <div className="text-sm text-green-600 font-medium">₹{secondaryValue}</div>
        )}
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );

  // Quick stats cards
  const StatsCard = ({ title, value, change, icon: Icon, trend, prefix = '', suffix = '' }: {
    title: string;
    value: number | string;
    change: number;
    icon: any;
    trend: 'up' | 'down';
    prefix?: string;
    suffix?: string;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}</div>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          {trend === 'up' ? (
            <TrendingUp className="h-3 w-3 text-green-500" />
          ) : (
            <TrendingDown className="h-3 w-3 text-red-500" />
          )}
          {Math.abs(change)}% from last month
        </p>
      </CardContent>
    </Card>
  );

  // Module performance cards
  const ModuleCard = ({ title, metrics, icon: Icon, color }: {
    title: string;
    metrics: Array<{ label: string; value: string | number; suffix?: string }>;
    icon: any;
    color: string;
  }) => (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-4 h-4" />
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {metrics.map((metric, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{metric.label}</span>
            <span className="font-medium">
              {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
              {metric.suffix || ''}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header & Navigation */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Business Intelligence Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive business analytics and insights for {locationSummary}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Date Range Selector */}
          <div className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">{dateRange}</span>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          
          <LocationSelector 
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            showAll={true}
          />
          
          <Badge variant="outline" className="gap-2">
            <Clock className="w-3 h-3" />
            Live Data
          </Badge>
        </div>
      </div>

      {/* Location Info Banner */}
      {selectedLocation && (
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${
                  selectedLocation.type === 'store' 
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400' 
                    : 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                }`}>
                  {selectedLocation.type === 'store' ? <Store className="w-5 h-5" /> : <Warehouse className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-medium">{selectedLocation.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {selectedLocation.address}, {selectedLocation.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <UserCheck className="w-3 h-3" />
                      Manager: {selectedLocation.manager}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {selectedLocation.employees} employees
                    </span>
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

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="modules">Module Reports</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Bills</CardTitle>
                <Receipt className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{locationData.totalBills.value.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {locationData.totalBills.count} bills ({locationData.totalBills.unsettledCount} Unsettled)
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Settlement</CardTitle>
                <Banknote className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{locationData.settlement.value.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Employees</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {locationData.employees.present}/{locationData.employees.total}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Present/Total</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Stock Value</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{locationData.stockValue.primary.toLocaleString()}</div>
                <div className="text-sm text-green-600 font-medium">₹{locationData.stockValue.secondary.toLocaleString()}</div>
              </CardContent>
            </Card>
          </div>

          {/* Graphs & Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hourly Sales Graph */}
            <Card>
              <CardHeader>
                <CardTitle>Sales Graph (Hourly)</CardTitle>
                <CardDescription>Bill count and sales value throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={hourlySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="hour" 
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis yAxisId="bills" orientation="left" />
                    <YAxis yAxisId="sales" orientation="right" />
                    <Tooltip 
                      formatter={(value, name) => [
                        name === 'billCount' ? `${value} Bills` : `₹${value.toLocaleString()}`,
                        name === 'billCount' ? 'Bill Count' : 'Sales Value'
                      ]}
                      labelFormatter={(label, payload) => {
                        const data = payload?.[0]?.payload;
                        return data ? `Time: ${data.time}, Bill Value: ₹${data.salesValue.toLocaleString()}, Bill Count: ${data.billCount}` : label;
                      }}
                    />
                    <Bar yAxisId="bills" dataKey="billCount" fill="hsl(var(--chart-1))" name="billCount" />
                    <Line yAxisId="sales" type="monotone" dataKey="salesValue" stroke="hsl(var(--chart-2))" strokeWidth={3} name="salesValue" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Daily Business Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Business Trend (Daily)</CardTitle>
                <CardDescription>Daily sales value (Lakhs) and units (Crores)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={dailyBusinessTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis yAxisId="sales" orientation="left" label={{ value: 'Lakhs', angle: -90, position: 'insideLeft' }} />
                    <YAxis yAxisId="units" orientation="right" label={{ value: 'Crores', angle: 90, position: 'insideRight' }} />
                    <Tooltip 
                      formatter={(value, name) => [
                        name === 'salesValue' ? `₹${value.toFixed(1)}L` : `${value.toFixed(1)}Cr`,
                        name === 'salesValue' ? 'Sales Value' : 'Units'
                      ]}
                    />
                    <Bar yAxisId="sales" dataKey="salesValue" fill="hsl(var(--chart-1))" />
                    <Bar yAxisId="sales" dataKey="units" fill="hsl(var(--chart-2))" />
                    <Line yAxisId="units" type="monotone" dataKey="units" stroke="hsl(var(--chart-3))" strokeWidth={3} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Daily Sales Summary & Settlement Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Daily Sales Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Sales Summary</CardTitle>
                <CardDescription>Today Sale: ₹{locationData.totalBills.value.toLocaleString()} ({locationData.totalBills.count} bills)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-2 text-sm font-medium text-muted-foreground border-b pb-2">
                    <div>Company Name</div>
                    <div>Location</div>
                    <div>Count</div>
                    <div>Quantity</div>
                    <div>Value</div>
                  </div>
                  {dailySalesBreakup.map((item, index) => (
                    <div key={index} className="grid grid-cols-5 gap-2 text-sm">
                      <div className="font-medium">{item.company}</div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </div>
                      <div>{item.count}</div>
                      <div>{item.quantity}</div>
                      <div className="font-medium">₹{item.value.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Settlement Details */}
            <Card>
              <CardHeader>
                <CardTitle>Settlement Details</CardTitle>
                <CardDescription>Payment method breakdown by location</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-4 gap-2 text-sm font-medium text-muted-foreground border-b pb-2">
                    <div>Method</div>
                    <div>Chennai</div>
                    <div>Madurai</div>
                    <div>Total</div>
                  </div>
                  {settlementData.map((item, index) => (
                    <div key={index} className="grid grid-cols-4 gap-2 text-sm items-center">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        {item.method}
                      </div>
                      <div className={`font-medium ${item.chennai < 0 ? 'text-red-600' : ''}`}>
                        ₹{Math.abs(item.chennai).toLocaleString()}
                      </div>
                      <div className={`font-medium ${item.madurai < 0 ? 'text-red-600' : ''}`}>
                        ₹{Math.abs(item.madurai).toLocaleString()}
                      </div>
                      <div className={`font-medium ${item.total < 0 ? 'text-red-600' : ''}`}>
                        ₹{Math.abs(item.total).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          {/* Performance Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Revenue Growth"
              value={locationData.moduleMetrics.finance.profitMargin}
              change={12.5}
              icon={DollarSign}
              trend="up"
              suffix="%"
            />
            <StatsCard
              title="Customer Satisfaction"
              value={locationData.moduleMetrics.crm.customerSatisfaction}
              change={8.2}
              icon={Users}
              trend="up"
              suffix="%"
            />
            <StatsCard
              title="Efficiency Rate"
              value={locationData.moduleMetrics.warehouse.utilizationRate}
              change={3.8}
              icon={Target}
              trend="up"
              suffix="%"
            />
            <StatsCard
              title="Employee Productivity"
              value={locationData.moduleMetrics.hr.avgProductivity}
              change={-2.1}
              icon={Zap}
              trend="down"
              suffix="%"
            />
          </div>

          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Sales Target Achievement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Monthly Target</span>
                    <span className="font-medium">₹{locationData.moduleMetrics.sales.monthlyTarget.toLocaleString()}</span>
                  </div>
                  <Progress value={locationData.moduleMetrics.sales.achievement} className="h-3" />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Achievement</span>
                    <span className="font-medium">{locationData.moduleMetrics.sales.achievement}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  Operational Efficiency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {locationData.moduleMetrics.warehouse.utilizationRate}%
                    </div>
                    <p className="text-sm text-muted-foreground">Overall Efficiency</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Warehouse Utilization</span>
                      <span>{locationData.moduleMetrics.warehouse.utilizationRate}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Staff Productivity</span>
                      <span>{locationData.moduleMetrics.hr.avgProductivity}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="modules" className="space-y-6">
          {/* Module Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ModuleCard
              title="Warehouse"
              icon={Warehouse}
              color="bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400"
              metrics={[
                { label: 'Stock Value', value: `₹${locationData.moduleMetrics.warehouse.stockValue.toLocaleString()}` },
                { label: 'Low Stock Items', value: locationData.moduleMetrics.warehouse.lowStockItems },
                { label: 'Utilization Rate', value: locationData.moduleMetrics.warehouse.utilizationRate, suffix: '%' },
                { label: 'Inbound Orders', value: locationData.moduleMetrics.warehouse.inboundOrders }
              ]}
            />

            <ModuleCard
              title="CRM"
              icon={Users}
              color="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400"
              metrics={[
                { label: 'New Leads', value: locationData.moduleMetrics.crm.newLeads },
                { label: 'Conversion Rate', value: locationData.moduleMetrics.crm.conversionRate, suffix: '%' },
                { label: 'Active Deals', value: locationData.moduleMetrics.crm.activeDeals },
                { label: 'Satisfaction', value: locationData.moduleMetrics.crm.customerSatisfaction, suffix: '%' }
              ]}
            />

            <ModuleCard
              title="Sales"
              icon={ShoppingCart}
              color="bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400"
              metrics={[
                { label: 'Target Achievement', value: locationData.moduleMetrics.sales.achievement, suffix: '%' },
                { label: 'Avg Order Value', value: `₹${locationData.moduleMetrics.sales.avgOrderValue.toLocaleString()}` },
                { label: 'New Customers', value: locationData.moduleMetrics.sales.newCustomers },
                { label: 'Monthly Target', value: `₹${locationData.moduleMetrics.sales.monthlyTarget.toLocaleString()}` }
              ]}
            />

            <ModuleCard
              title="Finance"
              icon={CreditCard}
              color="bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-400"
              metrics={[
                { label: 'Receivables', value: `₹${locationData.moduleMetrics.finance.totalReceivables.toLocaleString()}` },
                { label: 'Payables', value: `₹${locationData.moduleMetrics.finance.totalPayables.toLocaleString()}` },
                { label: 'Cash Flow', value: `₹${locationData.moduleMetrics.finance.cashFlow.toLocaleString()}` },
                { label: 'Profit Margin', value: locationData.moduleMetrics.finance.profitMargin, suffix: '%' }
              ]}
            />

            <ModuleCard
              title="HR"
              icon={UserCheck}
              color="bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400"
              metrics={[
                { label: 'Total Employees', value: locationData.moduleMetrics.hr.totalEmployees },
                { label: 'Present Today', value: locationData.moduleMetrics.hr.presentToday },
                { label: 'On Leave', value: locationData.moduleMetrics.hr.onLeave },
                { label: 'Productivity', value: locationData.moduleMetrics.hr.avgProductivity, suffix: '%' }
              ]}
            />

            <ModuleCard
              title="Analytics"
              icon={BarChart3}
              color="bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-400"
              metrics={[
                { label: 'Reports Generated', value: 156 },
                { label: 'Data Accuracy', value: 98.5, suffix: '%' },
                { label: 'Automated Alerts', value: 23 },
                { label: 'Dashboards Active', value: 12 }
              ]}
            />
          </div>

          {/* Additional Module Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Warehouse Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Warehouse className="w-5 h-5" />
                  Warehouse Activities
                </CardTitle>
                <CardDescription>Total warehouse activities: {warehouseActivities.reduce((sum, item) => sum + item.count, 0)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {warehouseActivities.map((activity, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: activity.color }}
                          ></div>
                          <span className="font-medium">{activity.status}</span>
                        </div>
                        <Badge variant="secondary">{activity.count}</Badge>
                      </div>
                      <Progress value={activity.percentage} className="h-2" />
                      <div className="text-xs text-muted-foreground text-right">
                        {activity.percentage}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stock Value (Location Wise) */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Stock Value (Location Wise)
                </CardTitle>
                <CardDescription>Stock and sale value by location</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stockValueByLocation.map((location, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          location.type === 'warehouse' 
                            ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' 
                            : 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400'
                        }`}>
                          {location.type === 'warehouse' ? <Warehouse className="w-4 h-4" /> : <Store className="w-4 h-4" />}
                        </div>
                        <div>
                          <h4 className="font-medium">{location.location}</h4>
                          <p className="text-sm text-muted-foreground">
                            {location.type === 'warehouse' ? 'Warehouse' : 'Store'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{location.stockValue.toLocaleString()}</div>
                        <div className="text-sm text-green-600">₹{location.saleValue.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">Stock / Sale</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Advanced Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Fast Moving Products */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-500" />
                  Fast Moving Products
                </CardTitle>
                <CardDescription>Top products by sale quantity & value</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {fastMovingProducts.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-sm font-medium dark:bg-orange-900 dark:text-orange-400">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium">{product.name}</h4>
                          <p className="text-sm text-muted-foreground">{product.product}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Qty: {product.quantity}</span>
                          {product.trend === 'up' ? (
                            <TrendingUp className="w-4 h-4 text-green-500" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                        <div className="text-sm text-green-600">₹{product.value.toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Salesperson Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  {selectedLocation?.type === 'warehouse' ? 'Warehouse Team' : 'Salesperson Performance'}
                </CardTitle>
                <CardDescription>Top performing sales representatives</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {salespersonData.map((person, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                          person.rank === 1 
                            ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-400' 
                            : person.rank === 2
                            ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                            : person.rank === 3
                            ? 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {person.rank === 1 ? <Award className="w-4 h-4" /> : person.rank}
                        </div>
                        <div>
                          <h4 className="font-medium">{person.name}</h4>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            {person.location}
                            {person.note && <span> - {person.note}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {person.note ? (
                          <div className="text-sm text-muted-foreground">Management Role</div>
                        ) : (
                          <>
                            <div className="font-medium">Qty: {person.quantity}</div>
                            <div className="text-sm text-green-600">₹{person.value.toLocaleString()}</div>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location Comparison Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Location Performance Comparison</CardTitle>
              <CardDescription>Performance metrics across all locations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={mockLocations.filter(l => l.status === 'active').map(location => ({
                  name: location.name.split(' ')[0],
                  revenue: location.type === 'store' ? (location.revenue || 0) / 1000 : 0,
                  employees: location.employees,
                  utilization: location.type === 'warehouse' ? location.utilization : 0,
                  type: location.type
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'revenue' ? `₹${(value * 1000).toLocaleString()}` : value,
                      name === 'revenue' ? 'Revenue' : name === 'employees' ? 'Employees' : 'Utilization %'
                    ]}
                  />
                  <Bar dataKey="revenue" fill="hsl(var(--chart-1))" name="revenue" />
                  <Bar dataKey="employees" fill="hsl(var(--chart-2))" name="employees" />
                  <Bar dataKey="utilization" fill="hsl(var(--chart-3))" name="utilization" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}