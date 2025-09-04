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
  TrendingDown,
  AttachMoney,
  Receipt,
  CreditCard,
  AccountBalance,
  Warning,
  CheckCircle,
  Schedule,
  MoreVert,
} from '@mui/icons-material';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

// Mock data
const cashFlowData = [
  { month: 'Jan', inflow: 450000, outflow: 320000, net: 130000 },
  { month: 'Feb', inflow: 520000, outflow: 380000, net: 140000 },
  { month: 'Mar', inflow: 480000, outflow: 350000, net: 130000 },
  { month: 'Apr', inflow: 610000, outflow: 420000, net: 190000 },
  { month: 'May', inflow: 550000, outflow: 390000, net: 160000 },
  { month: 'Jun', inflow: 670000, outflow: 450000, net: 220000 },
];

const expenseBreakdown = [
  { category: 'Raw Materials', amount: 1200000, percentage: 40 },
  { category: 'Manufacturing', amount: 750000, percentage: 25 },
  { category: 'Marketing', amount: 450000, percentage: 15 },
  { category: 'Operations', amount: 300000, percentage: 10 },
  { category: 'Others', amount: 300000, percentage: 10 },
];

const recentTransactions = [
  { id: 1, type: 'Payment Received', party: 'Textile Mills Ltd', amount: 45000, status: 'Completed', date: '2024-01-15' },
  { id: 2, type: 'Payment Made', party: 'Cotton Suppliers', amount: -32000, status: 'Completed', date: '2024-01-14' },
  { id: 3, type: 'Invoice Generated', party: 'Fashion House', amount: 67000, status: 'Pending', date: '2024-01-13' },
  { id: 4, type: 'Bank Transfer', party: 'Export Co.', amount: 89000, status: 'Completed', date: '2024-01-12' },
  { id: 5, type: 'Expense', party: 'Office Rent', amount: -25000, status: 'Completed', date: '2024-01-11' },
];

const budgetProgress = [
  { category: 'Revenue', budgeted: 5000000, actual: 4567890, variance: -8.6 },
  { category: 'Raw Materials', budgeted: 1500000, actual: 1234567, variance: 17.7 },
  { category: 'Marketing', budgeted: 500000, actual: 456789, variance: 8.6 },
  { category: 'Operations', budgeted: 800000, actual: 723456, variance: 9.6 },
];

const COLORS = ['#42a5f5', '#66bb6a', '#ffa726', '#ef5350', '#ab47bc'];

export function FinanceDashboard() {
  const theme = useTheme();

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return '#4caf50';
      case 'Pending': return '#ff9800';
      case 'Overdue': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  const getVarianceColor = (variance) => {
    return variance > 0 ? '#4caf50' : '#f44336';
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Cash Flow Trend */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Cash Flow Analysis
              </Typography>
              <Box sx={{ height: 300, width: '100%' }}>
                <ResponsiveContainer>
                  <AreaChart data={cashFlowData}>
                    <defs>
                      <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4caf50" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4caf50" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f44336" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f44336" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value, name) => [
                        `₹${value.toLocaleString()}`, 
                        name === 'inflow' ? 'Cash Inflow' : name === 'outflow' ? 'Cash Outflow' : 'Net Cash Flow'
                      ]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="inflow" 
                      stroke="#4caf50" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorInflow)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="outflow" 
                      stroke="#f44336" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorOutflow)" 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="net" 
                      stroke="#42a5f5" 
                      strokeWidth={3}
                      dot={{ fill: '#42a5f5', strokeWidth: 2, r: 4 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Expense Breakdown */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Expense Breakdown
              </Typography>
              <Box sx={{ height: 300, width: '100%' }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="percentage"
                    >
                      {expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ mt: 2 }}>
                {expenseBreakdown.map((expense, index) => (
                  <Box key={expense.category} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box 
                      sx={{ 
                        width: 12, 
                        height: 12, 
                        backgroundColor: COLORS[index % COLORS.length],
                        borderRadius: '50%',
                        mr: 1,
                      }} 
                    />
                    <Typography variant="body2" sx={{ flex: 1 }}>
                      {expense.category}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      ₹{expense.amount.toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Transactions */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Recent Transactions
              </Typography>
              <List>
                {recentTransactions.map((transaction) => (
                  <ListItem 
                    key={transaction.id}
                    sx={{ 
                      border: '1px solid #f0f0f0',
                      borderRadius: 1,
                      mb: 1,
                      backgroundColor: '#fafafa',
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ 
                        backgroundColor: transaction.amount > 0 ? '#4caf50' : '#f44336',
                        width: 40,
                        height: 40,
                      }}>
                        {transaction.amount > 0 ? <TrendingUp /> : <TrendingDown />}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primaryTypographyProps={{ component: 'div' }}
                      secondaryTypographyProps={{ component: 'div' }}
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography component="span" variant="body1" sx={{ fontWeight: 600 }}>
                            {transaction.type}
                          </Typography>
                          <Chip
                            label={transaction.status}
                            size="small"
                            sx={{
                              backgroundColor: alpha(getStatusColor(transaction.status), 0.1),
                              color: getStatusColor(transaction.status),
                              fontSize: '0.75rem',
                            }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography component="div" variant="body2" sx={{ color: '#666666' }}>
                            {transaction.party}
                          </Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography component="span" variant="caption" sx={{ color: '#666666' }}>
                              {transaction.date}
                            </Typography>
                            <Typography 
                              component="span"
                              variant="body1" 
                              sx={{ 
                                fontWeight: 600,
                                color: transaction.amount > 0 ? '#4caf50' : '#f44336',
                              }}
                            >
                              {transaction.amount > 0 ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
                            </Typography>
                          </Box>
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

        {/* Budget vs Actual */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Budget Performance
              </Typography>
              <List>
                {budgetProgress.map((budget) => (
                  <ListItem key={budget.category} sx={{ px: 0, flexDirection: 'column', alignItems: 'stretch' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', mb: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {budget.category}
                      </Typography>
                      <Chip
                        label={`${budget.variance > 0 ? '+' : ''}${budget.variance.toFixed(1)}%`}
                        size="small"
                        sx={{
                          backgroundColor: alpha(getVarianceColor(budget.variance), 0.1),
                          color: getVarianceColor(budget.variance),
                          fontSize: '0.7rem',
                          height: 20,
                        }}
                      />
                    </Box>
                    <Box sx={{ width: '100%', mb: 1 }}>
                      <LinearProgress
                        variant="determinate"
                        value={(budget.actual / budget.budgeted) * 100}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: '#f0f0f0',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: budget.variance > 0 ? '#4caf50' : '#f44336',
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                      <Typography component="span" variant="caption" sx={{ color: '#666666' }}>
                        Actual: ₹{budget.actual.toLocaleString()}
                      </Typography>
                      <Typography component="span" variant="caption" sx={{ color: '#666666' }}>
                        Budget: ₹{budget.budgeted.toLocaleString()}
                      </Typography>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Financial KPIs */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Key Financial Metrics
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                    <AccountBalance sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                      85.6%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Collection Ratio
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                    <AttachMoney sx={{ fontSize: 40, color: '#388e3c', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                      18.2%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Profit Margin
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                    <CreditCard sx={{ fontSize: 40, color: '#f57c00', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                      32 days
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Avg Collection Period
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                    <Receipt sx={{ fontSize: 40, color: '#c2185b', mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                      2.4x
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Current Ratio
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}