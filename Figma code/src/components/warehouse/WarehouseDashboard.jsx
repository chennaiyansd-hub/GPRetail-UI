import { Card, CardContent, CardHeader, CardTitle } from '../ui/card.jsx';
import { Badge } from '../ui/badge.jsx';
import { Progress } from '../ui/progress.jsx';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  Package,
  Truck,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

// Mock data for warehouse dashboard
const warehouseMetrics = [
  {
    title: 'Total Stock Value',
    value: '₹2,45,67,890',
    change: '+12.5%',
    trend: 'up',
    icon: Package,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Active Shipments',
    value: '156',
    change: '+8.2%',
    trend: 'up',
    icon: Truck,
    color: 'bg-green-100 text-green-600'
  },
  {
    title: 'Low Stock Items',
    value: '23',
    change: '-15.3%',
    trend: 'down',
    icon: AlertTriangle,
    color: 'bg-yellow-100 text-yellow-600'
  },
  {
    title: 'Warehouse Staff',
    value: '45',
    change: '+2.1%',
    trend: 'up',
    icon: Users,
    color: 'bg-purple-100 text-purple-600'
  }
];

const dailyActivity = [
  { time: '6 AM', inbound: 5, outbound: 2 },
  { time: '8 AM', inbound: 12, outbound: 8 },
  { time: '10 AM', inbound: 18, outbound: 15 },
  { time: '12 PM', inbound: 25, outbound: 22 },
  { time: '2 PM', inbound: 20, outbound: 28 },
  { time: '4 PM', inbound: 15, outbound: 35 },
  { time: '6 PM', inbound: 8, outbound: 25 },
  { time: '8 PM', inbound: 3, outbound: 12 },
];

const stockByCategory = [
  { name: 'Sarees', value: 35, color: '#3b82f6' },
  { name: 'Kurtis', value: 25, color: '#22c55e' },
  { name: 'Lehengas', value: 20, color: '#f59e0b' },
  { name: 'Dupatta', value: 12, color: '#a855f7' },
  { name: 'Others', value: 8, color: '#ef4444' }
];

const recentActivities = [
  {
    type: 'inbound',
    action: 'Goods Received',
    item: 'Silk Saree Collection',
    quantity: '150 units',
    time: '2 hours ago',
    status: 'completed'
  },
  {
    type: 'outbound',
    action: 'Order Dispatched',
    item: 'Cotton Kurti Set',
    quantity: '85 units',
    time: '3 hours ago',
    status: 'completed'
  },
  {
    type: 'transfer',
    action: 'Stock Transfer',
    item: 'Designer Lehenga',
    quantity: '25 units',
    time: '5 hours ago',
    status: 'pending'
  },
  {
    type: 'audit',
    action: 'Stock Audit',
    item: 'Dupatta Collection',
    quantity: '200 units',
    time: '1 day ago',
    status: 'completed'
  }
];

const warehouseZones = [
  { zone: 'Zone A', utilization: 85, capacity: '2,500 sq ft', items: 1250 },
  { zone: 'Zone B', utilization: 72, capacity: '2,000 sq ft', items: 980 },
  { zone: 'Zone C', utilization: 91, capacity: '1,800 sq ft', items: 1100 },
  { zone: 'Zone D', utilization: 67, capacity: '1,500 sq ft', items: 750 }
];

export function WarehouseDashboard() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {warehouseMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      {metric.title}
                    </p>
                    <div className="space-y-1">
                      <p className="text-2xl font-semibold tracking-tight">
                        {metric.value}
                      </p>
                      <div className="flex items-center gap-1">
                        {metric.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                        <span className={`text-sm font-medium ${
                          metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {metric.change}
                        </span>
                        <span className="text-sm text-muted-foreground">vs last month</span>
                      </div>
                    </div>
                  </div>
                  <div className={`rounded-lg p-3 ${metric.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Daily Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Daily Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="time" 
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
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                  <Bar dataKey="inbound" fill="#3b82f6" name="Inbound" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="outbound" fill="#22c55e" name="Outbound" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Stock by Category */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Stock by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center">
              <div className="w-1/2">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={stockByCategory}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                    >
                      {stockByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-1/2 space-y-2">
                {stockByCategory.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{category.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'inbound' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'outbound' ? 'bg-green-100 text-green-600' :
                    activity.type === 'transfer' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-purple-100 text-purple-600'
                  }`}>
                    {activity.type === 'inbound' ? <ArrowDownRight className="h-4 w-4" /> :
                     activity.type === 'outbound' ? <ArrowUpRight className="h-4 w-4" /> :
                     activity.type === 'transfer' ? <Package className="h-4 w-4" /> :
                     <CheckCircle2 className="h-4 w-4" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm">{activity.action}</h4>
                      <Badge variant={activity.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                        {activity.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{activity.item}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm font-medium">{activity.quantity}</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Warehouse Zone Utilization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Zone Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {warehouseZones.map((zone, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-sm">{zone.zone}</h4>
                      <p className="text-xs text-muted-foreground">{zone.capacity} • {zone.items} items</p>
                    </div>
                    <span className="text-sm font-medium">{zone.utilization}%</span>
                  </div>
                  <Progress value={zone.utilization} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}