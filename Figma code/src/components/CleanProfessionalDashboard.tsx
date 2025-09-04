import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Separator } from './ui/separator';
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
  TrendingUp,
  TrendingDown,
  Receipt,
  Banknote,
  Users,
  Package,
  Store,
  Warehouse,
  MapPin,
  Calendar,
  Search,
  ChevronDown,
  Activity,
  ShoppingCart,
  CreditCard,
  UserCheck,
  BarChart3,
  Target,
  Zap,
  Award,
  Building,
  Settings,
  DollarSign,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { LocationSelector, Location, mockLocations } from './LocationSelector';

interface DashboardProps {
  onShowLRForm?: (show: boolean) => void;
}

// Enhanced mock data that changes based on selected location
const getLocationSpecificData = (location: Location | null) => {
  const baseMultiplier = location ? 
    (location.type === 'store' ? 0.6 : location.type === 'warehouse' ? 1.2 : 1) : 1;
  
  return {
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

const getDailyBusinessTrend = (location: Location | null) => {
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

const getSettlementData = (location: Location | null) => {
  const multiplier = location ? 0.7 : 1;
  return [
    { method: 'Cash', chennai: Math.floor(125000 * multiplier), madurai: Math.floor(98000 * multiplier), total: Math.floor(223000 * multiplier), color: '#22c55e' },
    { method: 'Card', chennai: Math.floor(185000 * multiplier), madurai: Math.floor(142000 * multiplier), total: Math.floor(327000 * multiplier), color: '#3b82f6' },
    { method: 'UPI', chennai: Math.floor(96000 * multiplier), madurai: Math.floor(78000 * multiplier), total: Math.floor(174000 * multiplier), color: '#a855f7' },
    { method: 'Credit', chennai: Math.floor(45000 * multiplier), madurai: Math.floor(32000 * multiplier), total: Math.floor(77000 * multiplier), color: '#f59e0b' },
    { method: 'Return', chennai: Math.floor(-8000 * multiplier), madurai: Math.floor(-5000 * multiplier), total: Math.floor(-13000 * multiplier), color: '#ef4444' },
    { method: 'Discount', chennai: Math.floor(-12000 * multiplier), madurai: Math.floor(-8000 * multiplier), total: Math.floor(-20000 * multiplier), color: '#64748b' },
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

export function CleanProfessionalDashboard({ onShowLRForm }: DashboardProps = {}) {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [dateRange, setDateRange] = useState('25/10/2021 – 25/10/2021');
  const [activeTab, setActiveTab] = useState('overview');

  // Get location-specific data
  const locationData = getLocationSpecificData(selectedLocation);
  const hourlySalesData = getHourlySalesData(selectedLocation);
  const dailyBusinessTrend = getDailyBusinessTrend(selectedLocation);
  const dailySalesBreakup = getDailySalesBreakup(selectedLocation);
  const settlementData = getSettlementData(selectedLocation);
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

  // Metric Card Component with clean design
  const MetricCard = ({ 
    title, 
    value, 
    subtitle, 
    icon: Icon, 
    trend, 
    change,
    iconColor = 'bg-gray-100 text-gray-600'
  }: {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: any;
    trend?: 'up' | 'down';
    change?: number;
    iconColor?: string;
  }) => (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              {title}
            </p>
            <div className="space-y-1">
              <p className="text-2xl font-semibold tracking-tight">
                {typeof value === 'number' ? value.toLocaleString() : value}
              </p>
              {subtitle && (
                <p className="text-sm text-muted-foreground">
                  {subtitle}
                </p>
              )}
              {change && (
                <div className="flex items-center gap-1">
                  {trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                  <span className={`text-sm font-medium ${
                    trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {Math.abs(change)}% from last month
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className={`rounded-lg p-3 ${iconColor}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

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
            {/* Date Range */}
            <div className="flex items-center gap-2 px-3 py-2 bg-white border rounded-lg">
              <Calendar className="h-4 w-4 text-muted-foreground" />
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
            
            {/* Live Data Indicator */}
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Activity className="h-3 w-3 mr-1" />
              Live Data
            </Badge>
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
                        <MapPin className="h-3 w-3" />
                        {selectedLocation.address}, {selectedLocation.city}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        Manager: {selectedLocation.manager}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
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
              icon={Banknote}
              trend="up"
              change={8.2}
              iconColor="bg-green-100 text-green-600"
            />
            <MetricCard
              title="Employees"
              value={`${locationData.employees.present}/${locationData.employees.total}`}
              subtitle="Present/Total"
              icon={Users}
              trend="up"
              change={3.8}
              iconColor="bg-orange-100 text-orange-600"
            />
            <MetricCard
              title="Stock Value"
              value={`₹${locationData.stockValue.primary.toLocaleString()}`}
              subtitle={`₹${locationData.stockValue.secondary.toLocaleString()}`}
              icon={Package}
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
                    <h3 className="font-medium">Sales Graph (Hourly)</h3>
                    <p className="text-sm text-muted-foreground">
                      Bill count and sales value throughout the day
                    </p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={hourlySalesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="hour" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                          angle={-45}
                          textAnchor="end"
                          height={60}
                        />
                        <YAxis 
                          yAxisId="bills" 
                          orientation="left" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                        />
                        <YAxis 
                          yAxisId="sales" 
                          orientation="right" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'billCount' ? `${value} Bills` : `₹${value.toLocaleString()}`,
                            name === 'billCount' ? 'Bill Count' : 'Sales Value'
                          ]}
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                        <Bar 
                          yAxisId="bills" 
                          dataKey="billCount" 
                          fill="#3b82f6" 
                          name="billCount"
                          radius={[2, 2, 0, 0]}
                        />
                        <Line 
                          yAxisId="sales" 
                          type="monotone" 
                          dataKey="salesValue" 
                          stroke="#ef4444" 
                          strokeWidth={3} 
                          name="salesValue"
                          dot={{ fill: '#ef4444', r: 4 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Trend (Daily) */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">Business Trend (Daily)</h3>
                    <p className="text-sm text-muted-foreground">
                      Daily sales value (Lakhs) and units (Crores)
                    </p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={dailyBusinessTrend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="date" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                        />
                        <YAxis 
                          yAxisId="sales" 
                          orientation="left" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                        />
                        <YAxis 
                          yAxisId="units" 
                          orientation="right" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'salesValue' ? `₹${value.toFixed(1)}L` : `${value.toFixed(1)}Cr`,
                            name === 'salesValue' ? 'Sales Value' : 'Units'
                          ]}
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                        <Bar 
                          yAxisId="sales" 
                          dataKey="salesValue" 
                          fill="#22c55e"
                          radius={[2, 2, 0, 0]}
                        />
                        <Bar 
                          yAxisId="sales" 
                          dataKey="units" 
                          fill="#f59e0b"
                          radius={[2, 2, 0, 0]}
                        />
                        <Line 
                          yAxisId="units" 
                          type="monotone" 
                          dataKey="units" 
                          stroke="#a855f7" 
                          strokeWidth={3}
                          dot={{ fill: '#a855f7', r: 4 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sales Summary and Settlement Details */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {/* Daily Sales Summary */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">Daily Sales Summary</h3>
                    <p className="text-sm text-muted-foreground">
                      Today Sale: ₹{locationData.totalBills.value.toLocaleString()} ({locationData.totalBills.count} bills)
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground border-b pb-2">
                      <div className="col-span-3">Company</div>
                      <div className="col-span-2">Location</div>
                      <div className="col-span-2">Count</div>
                      <div className="col-span-2">Quantity</div>
                      <div className="col-span-3">Value</div>
                    </div>
                    {dailySalesBreakup.map((item, index) => (
                      <div key={index} className="grid grid-cols-12 gap-2 text-sm py-2 hover:bg-gray-50 rounded">
                        <div className="col-span-3 font-medium">{item.company}</div>
                        <div className="col-span-2 flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </div>
                        <div className="col-span-2">{item.count}</div>
                        <div className="col-span-2">{item.quantity}</div>
                        <div className="col-span-3 font-medium">₹{item.value.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Settlement Details */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">Settlement Details</h3>
                    <p className="text-sm text-muted-foreground">
                      Payment method breakdown by location
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 gap-2 text-sm font-medium text-muted-foreground border-b pb-2">
                      <div>Method</div>
                      <div>Chennai</div>
                      <div>Madurai</div>
                      <div>Total</div>
                    </div>
                    {settlementData.map((item, index) => (
                      <div key={index} className="grid grid-cols-4 gap-2 text-sm py-2 hover:bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="font-medium">{item.method}</span>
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
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Revenue Growth"
              value={`${locationData.moduleMetrics.finance.profitMargin}%`}
              icon={DollarSign}
              trend="up"
              change={12.5}
              iconColor="bg-green-100 text-green-600"
            />
            <MetricCard
              title="Customer Satisfaction"
              value={`${locationData.moduleMetrics.crm.customerSatisfaction}%`}
              icon={Users}
              trend="up"
              change={8.2}
              iconColor="bg-blue-100 text-blue-600"
            />
            <MetricCard
              title="Efficiency Rate"
              value={`${locationData.moduleMetrics.warehouse.utilizationRate}%`}
              icon={Zap}
              trend="up"
              change={3.8}
              iconColor="bg-orange-100 text-orange-600"
            />
            <MetricCard
              title="Employee Productivity"
              value={`${locationData.moduleMetrics.hr.avgProductivity}%`}
              icon={Award}
              trend="down"
              change={2.1}
              iconColor="bg-purple-100 text-purple-600"
            />
          </div>
        </TabsContent>

        {/* Module Reports Tab */}
        <TabsContent value="modules" className="space-y-6">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              { 
                title: 'Warehouse', 
                icon: Warehouse, 
                color: 'bg-green-100 text-green-600',
                metrics: [
                  { label: 'Stock Value', value: `₹${locationData.moduleMetrics.warehouse.stockValue.toLocaleString()}` },
                  { label: 'Low Stock Items', value: locationData.moduleMetrics.warehouse.lowStockItems },
                  { label: 'Utilization Rate', value: `${locationData.moduleMetrics.warehouse.utilizationRate}%` },
                  { label: 'Inbound Orders', value: locationData.moduleMetrics.warehouse.inboundOrders }
                ]
              },
              { 
                title: 'CRM', 
                icon: Users, 
                color: 'bg-blue-100 text-blue-600',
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
                color: 'bg-purple-100 text-purple-600',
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
                color: 'bg-yellow-100 text-yellow-600',
                metrics: [
                  { label: 'Receivables', value: `₹${locationData.moduleMetrics.finance.totalReceivables.toLocaleString()}` },
                  { label: 'Payables', value: `₹${locationData.moduleMetrics.finance.totalPayables.toLocaleString()}` },
                  { label: 'Cash Flow', value: `₹${locationData.moduleMetrics.finance.cashFlow.toLocaleString()}` },
                  { label: 'Profit Margin', value: `${locationData.moduleMetrics.finance.profitMargin}%` }
                ]
              },
              { 
                title: 'HR', 
                icon: UserCheck, 
                color: 'bg-red-100 text-red-600',
                metrics: [
                  { label: 'Total Employees', value: locationData.moduleMetrics.hr.totalEmployees },
                  { label: 'Present Today', value: locationData.moduleMetrics.hr.presentToday },
                  { label: 'On Leave', value: locationData.moduleMetrics.hr.onLeave },
                  { label: 'Productivity', value: `${locationData.moduleMetrics.hr.avgProductivity}%` }
                ]
              },
              { 
                title: 'Analytics', 
                icon: BarChart3, 
                color: 'bg-indigo-100 text-indigo-600',
                metrics: [
                  { label: 'Reports Generated', value: 156 },
                  { label: 'Data Accuracy', value: '98.5%' },
                  { label: 'Automated Alerts', value: 23 },
                  { label: 'Dashboards Active', value: 12 }
                ]
              }
            ].map((module, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg p-2 ${module.color}`}>
                        <module.icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-medium">{module.title}</h3>
                    </div>
                    <div className="space-y-3">
                      {module.metrics.map((metric, metricIndex) => (
                        <div key={metricIndex} className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">{metric.label}</span>
                          <span className="text-sm font-medium">{metric.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Module Sections */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {/* Warehouse Activities */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg p-2 bg-green-100 text-green-600">
                      <Warehouse className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Warehouse Activities</h3>
                      <p className="text-sm text-muted-foreground">
                        Total activities: {warehouseActivities.reduce((sum, item) => sum + item.count, 0)}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {warehouseActivities.map((activity, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: activity.color }}
                            />
                            <span className="text-sm font-medium">{activity.status}</span>
                          </div>
                          <Badge variant="outline">{activity.count}</Badge>
                        </div>
                        <div className="space-y-1">
                          <Progress value={activity.percentage} className="h-2" />
                          <div className="text-right">
                            <span className="text-xs text-muted-foreground">{activity.percentage}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stock Value by Location */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg p-2 bg-blue-100 text-blue-600">
                      <Building className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Stock Value (Location Wise)</h3>
                      <p className="text-sm text-muted-foreground">
                        Stock and sale value by location
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {stockValueByLocation.map((location, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`rounded-lg p-2 ${
                              location.type === 'warehouse' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                            }`}>
                              {location.type === 'warehouse' ? <Warehouse className="h-4 w-4" /> : <Store className="h-4 w-4" />}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{location.location}</p>
                              <p className="text-xs text-muted-foreground capitalize">{location.type}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-sm">₹{location.stockValue.toLocaleString()}</p>
                            <p className="text-xs text-green-600">₹{location.saleValue.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Stock / Sale</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {/* Fast Moving Products */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg p-2 bg-orange-100 text-orange-600">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Fast Moving Products</h3>
                      <p className="text-sm text-muted-foreground">
                        Top products by sale quantity & value
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {fastMovingProducts.map((product, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="rounded-lg p-2 bg-orange-100 text-orange-600 text-sm font-semibold">
                              #{index + 1}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{product.name}</p>
                              <p className="text-xs text-muted-foreground">{product.product}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1">
                              <p className="font-medium text-sm">Qty: {product.quantity}</p>
                              {product.trend === 'up' ? (
                                <TrendingUp className="h-3 w-3 text-green-600" />
                              ) : (
                                <TrendingDown className="h-3 w-3 text-red-600" />
                              )}
                            </div>
                            <p className="text-xs text-green-600">₹{product.value.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Salesperson Performance */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg p-2 bg-yellow-100 text-yellow-600">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">
                        {selectedLocation?.type === 'warehouse' ? 'Warehouse Team' : 'Salesperson Performance'}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Top performing sales representatives
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {salespersonData.map((person, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`rounded-lg p-2 text-sm font-semibold ${
                              person.rank === 1 ? 'bg-yellow-100 text-yellow-600' : 
                              person.rank === 2 ? 'bg-gray-100 text-gray-600' :
                              'bg-orange-100 text-orange-600'
                            }`}>
                              {person.rank === 1 ? <Award className="h-4 w-4" /> : `#${person.rank}`}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{person.name}</p>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                {person.location}
                                {person.note && ` - ${person.note}`}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            {person.note ? (
                              <p className="text-xs text-muted-foreground">Management Role</p>
                            ) : (
                              <>
                                <p className="font-medium text-sm">Qty: {person.quantity}</p>
                                <p className="text-xs text-green-600">₹{person.value.toLocaleString()}</p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location Performance Comparison */}
            <Card className="lg:col-span-2">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">Location Performance Comparison</h3>
                    <p className="text-sm text-muted-foreground">
                      Performance metrics across all locations
                    </p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mockLocations.filter(l => l.status === 'active').map(location => ({
                        name: location.name.split(' ')[0],
                        revenue: location.type === 'store' ? (location.revenue || 0) / 1000 : 0,
                        employees: location.employees,
                        utilization: location.type === 'warehouse' ? location.utilization : 0,
                        type: location.type
                      }))}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#64748b' }}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'revenue' ? `₹${(value * 1000).toLocaleString()}` : value,
                            name === 'revenue' ? 'Revenue' : name === 'employees' ? 'Employees' : 'Utilization %'
                          ]}
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px'
                          }}
                        />
                        <Bar dataKey="revenue" fill="#3b82f6" name="revenue" radius={[2, 2, 0, 0]} />
                        <Bar dataKey="employees" fill="#22c55e" name="employees" radius={[2, 2, 0, 0]} />
                        <Bar dataKey="utilization" fill="#f59e0b" name="utilization" radius={[2, 2, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}