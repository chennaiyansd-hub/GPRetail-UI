import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LocationSelector, Location, mockLocations } from './LocationSelector';
import { 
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
  Calendar,
  MapPin,
  Clock,
  Target,
  Zap
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, RadialBarChart, RadialBar, ComposedChart } from 'recharts';

// Mock data that changes based on selected location
const getLocationData = (location: Location | null) => {
  const baseData = {
    revenue: location ? (location.type === 'store' ? location.revenue || 0 : 0) : 705000,
    orders: location ? (location.type === 'store' ? Math.floor(Math.random() * 500) + 200 : 0) : 1695,
    customers: location ? Math.floor(Math.random() * 200) + 50 : 342,
    products: location ? Math.floor(Math.random() * 800) + 400 : 1248,
    employees: location ? location.employees : 78,
    warehouses: location ? (location.type === 'warehouse' ? 1 : 0) : 4,
    stores: location ? (location.type === 'store' ? 1 : 0) : 5
  };

  const salesData = [
    { month: 'Jan', revenue: baseData.revenue * 0.7, orders: baseData.orders * 0.8, warehouse: 85, store: 90 },
    { month: 'Feb', revenue: baseData.revenue * 0.6, orders: baseData.orders * 0.7, warehouse: 82, store: 88 },
    { month: 'Mar', revenue: baseData.revenue * 0.8, orders: baseData.orders * 0.9, warehouse: 88, store: 92 },
    { month: 'Apr', revenue: baseData.revenue * 0.9, orders: baseData.orders * 1.0, warehouse: 91, store: 95 },
    { month: 'May', revenue: baseData.revenue * 0.85, orders: baseData.orders * 0.95, warehouse: 87, store: 89 },
    { month: 'Jun', revenue: baseData.revenue, orders: baseData.orders, warehouse: 93, store: 97 },
  ];

  const moduleMetrics = {
    warehouse: {
      stockValue: location?.type === 'warehouse' ? 2500000 : 8500000,
      lowStockItems: location?.type === 'warehouse' ? 12 : 45,
      utilizationRate: location?.type === 'warehouse' ? location.utilization || 75 : 78,
      inboundOrders: location?.type === 'warehouse' ? 15 : 52
    },
    crm: {
      newLeads: location ? Math.floor(Math.random() * 50) + 20 : 127,
      conversionRate: location ? Math.floor(Math.random() * 20) + 10 : 15.8,
      activeDeals: location ? Math.floor(Math.random() * 30) + 10 : 89,
      customerSatisfaction: location ? Math.floor(Math.random() * 10) + 85 : 92.5
    },
    sales: {
      monthlyTarget: location?.type === 'store' ? 300000 : 1200000,
      achievement: location?.type === 'store' ? 85 : 88,
      avgOrderValue: location?.type === 'store' ? 2800 : 3200,
      newCustomers: location ? Math.floor(Math.random() * 20) + 10 : 45
    },
    finance: {
      totalReceivables: location ? baseData.revenue * 0.3 : 425000,
      totalPayables: location ? baseData.revenue * 0.2 : 285000,
      cashFlow: location ? baseData.revenue * 0.15 : 180000,
      profitMargin: location ? Math.floor(Math.random() * 10) + 20 : 24.5
    },
    hr: {
      totalEmployees: baseData.employees,
      presentToday: Math.floor(baseData.employees * 0.92),
      onLeave: Math.floor(baseData.employees * 0.08),
      avgProductivity: location ? Math.floor(Math.random() * 15) + 80 : 87.5
    }
  };

  return { baseData, salesData, moduleMetrics };
};

export function AdvancedDashboard() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  
  const { baseData, salesData, moduleMetrics } = getLocationData(selectedLocation);

  const locationSummary = selectedLocation 
    ? `${selectedLocation.name} (${selectedLocation.city})` 
    : 'All Locations';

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
    <div className="space-y-6">
      {/* Header with Location Selector */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Advanced Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive business insights for {locationSummary}
          </p>
        </div>
        <div className="flex items-center gap-4">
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
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Revenue"
              value={baseData.revenue}
              change={12.5}
              icon={DollarSign}
              trend="up"
              prefix="₹"
            />
            <StatsCard
              title="Total Orders"
              value={baseData.orders}
              change={8.2}
              icon={ShoppingCart}
              trend="up"
            />
            <StatsCard
              title="Active Customers"
              value={baseData.customers}
              change={3.8}
              icon={Users}
              trend="up"
            />
            <StatsCard
              title="Products"
              value={baseData.products}
              change={-2.1}
              icon={Package}
              trend="down"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly revenue over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']} />
                    <Area type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Store vs Warehouse performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="store" fill="hsl(var(--chart-1))" name="Store Performance" />
                    <Bar dataKey="warehouse" fill="hsl(var(--chart-2))" name="Warehouse Performance" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          {/* Performance Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Sales Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Monthly Target</span>
                    <span className="font-medium">₹{moduleMetrics.sales.monthlyTarget.toLocaleString()}</span>
                  </div>
                  <Progress value={moduleMetrics.sales.achievement} className="h-3" />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Achievement</span>
                    <span className="font-medium">{moduleMetrics.sales.achievement}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-600" />
                  Efficiency Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600">
                      {moduleMetrics.warehouse.utilizationRate}%
                    </div>
                    <p className="text-sm text-muted-foreground">Overall Efficiency</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Warehouse Utilization</span>
                      <span>{moduleMetrics.warehouse.utilizationRate}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Staff Productivity</span>
                      <span>{moduleMetrics.hr.avgProductivity}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  Customer Satisfaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {moduleMetrics.crm.customerSatisfaction}%
                    </div>
                    <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Conversion Rate</span>
                      <span>{moduleMetrics.crm.conversionRate}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>New Customers</span>
                      <span>{moduleMetrics.sales.newCustomers}</span>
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
                { label: 'Stock Value', value: moduleMetrics.warehouse.stockValue, suffix: '' },
                { label: 'Low Stock Items', value: moduleMetrics.warehouse.lowStockItems },
                { label: 'Utilization Rate', value: moduleMetrics.warehouse.utilizationRate, suffix: '%' },
                { label: 'Inbound Orders', value: moduleMetrics.warehouse.inboundOrders }
              ]}
            />

            <ModuleCard
              title="CRM"
              icon={Users}
              color="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400"
              metrics={[
                { label: 'New Leads', value: moduleMetrics.crm.newLeads },
                { label: 'Conversion Rate', value: moduleMetrics.crm.conversionRate, suffix: '%' },
                { label: 'Active Deals', value: moduleMetrics.crm.activeDeals },
                { label: 'Satisfaction', value: moduleMetrics.crm.customerSatisfaction, suffix: '%' }
              ]}
            />

            <ModuleCard
              title="Sales"
              icon={ShoppingCart}
              color="bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400"
              metrics={[
                { label: 'Target Achievement', value: moduleMetrics.sales.achievement, suffix: '%' },
                { label: 'Avg Order Value', value: moduleMetrics.sales.avgOrderValue, suffix: '' },
                { label: 'New Customers', value: moduleMetrics.sales.newCustomers },
                { label: 'Monthly Target', value: moduleMetrics.sales.monthlyTarget, suffix: '' }
              ]}
            />

            <ModuleCard
              title="Finance"
              icon={CreditCard}
              color="bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-400"
              metrics={[
                { label: 'Receivables', value: moduleMetrics.finance.totalReceivables, suffix: '' },
                { label: 'Payables', value: moduleMetrics.finance.totalPayables, suffix: '' },
                { label: 'Cash Flow', value: moduleMetrics.finance.cashFlow, suffix: '' },
                { label: 'Profit Margin', value: moduleMetrics.finance.profitMargin, suffix: '%' }
              ]}
            />

            <ModuleCard
              title="HR"
              icon={UserCheck}
              color="bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400"
              metrics={[
                { label: 'Total Employees', value: moduleMetrics.hr.totalEmployees },
                { label: 'Present Today', value: moduleMetrics.hr.presentToday },
                { label: 'On Leave', value: moduleMetrics.hr.onLeave },
                { label: 'Productivity', value: moduleMetrics.hr.avgProductivity, suffix: '%' }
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
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Advanced Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Location Comparison</CardTitle>
                <CardDescription>Performance across different locations</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockLocations.filter(l => l.status === 'active').map(location => ({
                    name: location.name.split(' ')[0],
                    revenue: location.type === 'store' ? location.revenue : 0,
                    employees: location.employees,
                    utilization: location.type === 'warehouse' ? location.utilization : 0
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="hsl(var(--chart-1))" name="Revenue" />
                    <Bar dataKey="employees" fill="hsl(var(--chart-2))" name="Employees" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Performance Indicators</CardTitle>
                <CardDescription>Real-time KPI tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { label: 'Revenue Growth', value: 15.8, target: 20, color: 'text-green-600' },
                    { label: 'Customer Retention', value: 87.2, target: 85, color: 'text-blue-600' },
                    { label: 'Inventory Turnover', value: 68.5, target: 75, color: 'text-orange-600' },
                    { label: 'Employee Satisfaction', value: 91.3, target: 90, color: 'text-purple-600' }
                  ].map((kpi, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{kpi.label}</span>
                        <span className={`font-bold ${kpi.color}`}>{kpi.value}%</span>
                      </div>
                      <Progress value={kpi.value} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Target: {kpi.target}%</span>
                        <span>{kpi.value >= kpi.target ? 'On Track' : 'Below Target'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}