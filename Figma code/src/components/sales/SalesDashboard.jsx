import { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  IconButton,
  Paper,
  Stack,
  useTheme,
  alpha,
} from '@mui/material';
import {
  TrendingUp,
  ShoppingCart,
  Receipt,
  LocalShipping,
  Person,
  Inventory,
  AttachMoney,
  MoreVert,
} from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, AreaChart, Area } from 'recharts';

// Mock data
const salesData = [
  { month: 'Jan', sales: 45000, orders: 120, customers: 85 },
  { month: 'Feb', sales: 52000, orders: 135, customers: 92 },
  { month: 'Mar', sales: 48000, orders: 128, customers: 88 },
  { month: 'Apr', sales: 61000, orders: 152, customers: 105 },
  { month: 'May', sales: 55000, orders: 145, customers: 98 },
  { month: 'Jun', sales: 67000, orders: 168, customers: 115 },
];

const productSales = [
  { name: 'Cotton Fabrics', value: 35, amount: 45000 },
  { name: 'Silk Fabrics', value: 25, amount: 32000 },
  { name: 'Wool Fabrics', value: 20, amount: 25000 },
  { name: 'Synthetic Fabrics', value: 15, amount: 19000 },
  { name: 'Blends', value: 5, amount: 6000 },
];

const recentOrders = [
  { id: 'SO001', customer: 'Textile Mills Ltd', amount: 45000, status: 'Processing', date: '2024-01-15' },
  { id: 'SO002', customer: 'Fashion House', amount: 32000, status: 'Shipped', date: '2024-01-14' },
  { id: 'SO003', customer: 'Garment Factory', amount: 67000, status: 'Delivered', date: '2024-01-13' },
  { id: 'SO004', customer: 'Export Co.', amount: 89000, status: 'Processing', date: '2024-01-12' },
  { id: 'SO005', customer: 'Local Retailer', amount: 23000, status: 'Pending', date: '2024-01-11' },
];

const topCustomers = [
  { name: 'Textile Mills Ltd', orders: 45, revenue: 450000, growth: '+12%' },
  { name: 'Fashion House', orders: 32, revenue: 320000, growth: '+8%' },
  { name: 'Garment Factory', orders: 28, revenue: 280000, growth: '+15%' },
  { name: 'Export Co.', orders: 24, revenue: 240000, growth: '+5%' },
];

const COLORS = ['#42a5f5', '#66bb6a', '#ffa726', '#ef5350', '#ab47bc'];

export function SalesDashboard() {
  const theme = useTheme();
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing': return '#ff9800';
      case 'Shipped': return '#2196f3';
      case 'Delivered': return '#4caf50';
      case 'Pending': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Sales Trend Chart */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Sales Trend Analysis
              </Typography>
              <Box sx={{ height: 300, width: '100%' }}>
                <ResponsiveContainer>
                  <AreaChart data={salesData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#42a5f5" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#42a5f5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value, name) => [`₹${value.toLocaleString()}`, 'Sales']}
                      labelFormatter={(label) => `Month: ${label}`}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#42a5f5" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorSales)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Product Sales Distribution */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Product Sales Distribution
              </Typography>
              <Box sx={{ height: 300, width: '100%' }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={productSales}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {productSales.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ mt: 2 }}>
                {productSales.map((product, index) => (
                  <Box key={product.name} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box 
                      sx={{ 
                        width: 12, 
                        height: 12, 
                        backgroundColor: COLORS[index % COLORS.length],
                        borderRadius: '50%',
                        mr: 1,
                      }} 
                    />
                    <Typography variant="body2" component="span" sx={{ flex: 1 }}>
                      {product.name}
                    </Typography>
                    <Typography variant="body2" component="span" sx={{ fontWeight: 600 }}>
                      ₹{product.amount.toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Orders */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Recent Sales Orders
              </Typography>
              <List>
                {recentOrders.map((order) => (
                  <ListItem 
                    key={order.id}
                    sx={{ 
                      border: '1px solid #f0f0f0',
                      borderRadius: 1,
                      mb: 1,
                      backgroundColor: '#fafafa',
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ backgroundColor: '#42a5f5' }}>
                        <ShoppingCart />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body1" component="span" sx={{ fontWeight: 600 }}>
                            {order.id}
                          </Typography>
                          <Chip
                            label={order.status}
                            size="small"
                            sx={{
                              backgroundColor: alpha(getStatusColor(order.status), 0.1),
                              color: getStatusColor(order.status),
                              fontSize: '0.75rem',
                            }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" component="span" sx={{ color: 'var(--color-muted-foreground)', display: 'block' }}>
                            {order.customer} • ₹{order.amount.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" component="span" sx={{ color: 'var(--color-muted-foreground)', display: 'block' }}>
                            {order.date}
                          </Typography>
                        </Box>
                      }
                    />
                    <IconButton size="small">
                      <MoreVert />
                    </IconButton>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Customers */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Top Customers
              </Typography>
              <List>
                {topCustomers.map((customer, index) => (
                  <ListItem key={customer.name} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ backgroundColor: COLORS[index % COLORS.length] }}>
                        <Person />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={customer.name}
                      secondary={
                        <Box>
                          <Typography variant="body2" component="span" sx={{ display: 'block' }}>
                            {customer.orders} orders • ₹{customer.revenue.toLocaleString()}
                          </Typography>
                          <Chip
                            label={customer.growth}
                            size="small"
                            sx={{
                              backgroundColor: '#e8f5e8',
                              color: '#2e7d32',
                              fontSize: '0.7rem',
                              height: 20,
                              mt: 0.5,
                            }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Sales Performance Metrics */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Monthly Performance Comparison
              </Typography>
              <Box sx={{ height: 350, width: '100%' }}>
                <ResponsiveContainer>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="sales" fill="#42a5f5" name="Sales (₹)" />
                    <Bar dataKey="orders" fill="#66bb6a" name="Orders" />
                    <Bar dataKey="customers" fill="#ffa726" name="Customers" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}