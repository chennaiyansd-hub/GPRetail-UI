import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Chip,
  List,
  ListItem,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Avatar,
  IconButton,
  Divider
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  People,
  Assignment,
  Phone,
  Email,
  CalendarToday,
  AccountBalance,
  Star,
  CheckCircle,
  Schedule,
  MoreVert,
  ArrowUpward,
  ArrowDownward
} from '@mui/icons-material';

export function CRMDashboard({ themeSettings }) {
  // Sample data for the dashboard
  const [dashboardData] = useState({
    metrics: {
      totalCustomers: 12847,
      activeLeads: 8432,
      openDeals: 2156,
      monthlyRevenue: 2847500,
      conversionRate: 18.7,
      avgDealSize: 125000
    },
    recentActivity: [
      { id: 1, type: 'lead', customer: 'Fashion Hub Ltd.', action: 'New lead created', time: '2 minutes ago', status: 'new' },
      { id: 2, type: 'deal', customer: 'Style Boutique', action: 'Deal moved to negotiation', time: '15 minutes ago', status: 'progress' },
      { id: 3, type: 'call', customer: 'Trendy Textiles', action: 'Follow-up call completed', time: '1 hour ago', status: 'completed' },
      { id: 4, type: 'meeting', customer: 'Elite Fashion', action: 'Meeting scheduled', time: '2 hours ago', status: 'scheduled' },
      { id: 5, type: 'quote', customer: 'Modern Wear Co.', action: 'Quote sent', time: '3 hours ago', status: 'sent' }
    ],
    topPerformers: [
      { name: 'Rajesh Kumar', deals: 24, revenue: 1250000, avatar: 'RK' },
      { name: 'Priya Sharma', deals: 18, revenue: 980000, avatar: 'PS' },
      { name: 'Amit Patel', deals: 16, revenue: 875000, avatar: 'AP' },
      { name: 'Sunita Singh', deals: 14, revenue: 720000, avatar: 'SS' }
    ],
    dealsPipeline: [
      { stage: 'Prospecting', count: 145, value: 18250000 },
      { stage: 'Qualification', count: 89, value: 11125000 },
      { stage: 'Proposal', count: 56, value: 7000000 },
      { stage: 'Negotiation', count: 23, value: 2875000 },
      { stage: 'Closed Won', count: 12, value: 1500000 }
    ]
  });

  const getActivityIcon = (type) => {
    switch (type) {
      case 'lead': return <People sx={{ fontSize: 16, color: '#42a5f5' }} />;
      case 'deal': return <Assignment sx={{ fontSize: 16, color: '#4caf50' }} />;
      case 'call': return <Phone sx={{ fontSize: 16, color: '#ff9800' }} />;
      case 'meeting': return <CalendarToday sx={{ fontSize: 16, color: '#9c27b0' }} />;
      case 'quote': return <Email sx={{ fontSize: 16, color: '#f44336' }} />;
      default: return <CheckCircle sx={{ fontSize: 16, color: '#666666' }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return '#42a5f5';
      case 'progress': return '#4caf50';
      case 'completed': return '#2e7d32';
      case 'scheduled': return '#9c27b0';
      case 'sent': return '#f44336';
      default: return '#666666';
    }
  };

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#fafafa',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <Paper elevation={0} sx={{ 
        borderBottom: '1px solid #e0e0e0',
        bgcolor: '#ffffff',
        p: 2,
        flexShrink: 0
      }}>
        <Typography variant="h4" sx={{ 
          fontWeight: 600, 
          color: '#1a1a1a',
          fontSize: '1.25rem',
          mb: 0.5
        }}>
          CRM Dashboard
        </Typography>
        <Typography variant="body2" sx={{ 
          color: '#666666',
          fontSize: '0.875rem'
        }}>
          Monitor customer relationships and sales performance
        </Typography>
      </Paper>

      {/* Content */}
      <Box sx={{ 
        flex: 1,
        overflow: 'auto',
        p: 2
      }}>
        {/* Key Metrics */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ height: '100%', border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <People sx={{ color: '#42a5f5', fontSize: 20 }} />
                    <Chip label="+12%" size="small" sx={{ 
                      bgcolor: '#e8f5e8', 
                      color: '#2e7d32',
                      fontSize: '0.7rem',
                      fontWeight: 600
                    }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    {dashboardData.metrics.totalCustomers.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Total Customers
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ height: '100%', border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <TrendingUp sx={{ color: '#4caf50', fontSize: 20 }} />
                    <Chip label="+8%" size="small" sx={{ 
                      bgcolor: '#e8f5e8', 
                      color: '#2e7d32',
                      fontSize: '0.7rem',
                      fontWeight: 600
                    }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    {dashboardData.metrics.activeLeads.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Active Leads
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ height: '100%', border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Assignment sx={{ color: '#ff9800', fontSize: 20 }} />
                    <Chip label="+15%" size="small" sx={{ 
                      bgcolor: '#e8f5e8', 
                      color: '#2e7d32',
                      fontSize: '0.7rem',
                      fontWeight: 600
                    }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    {dashboardData.metrics.openDeals.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Open Deals
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ height: '100%', border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <AccountBalance sx={{ color: '#9c27b0', fontSize: 20 }} />
                    <Chip label="+22%" size="small" sx={{ 
                      bgcolor: '#e8f5e8', 
                      color: '#2e7d32',
                      fontSize: '0.7rem',
                      fontWeight: 600
                    }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    ₹{(dashboardData.metrics.monthlyRevenue / 1000000).toFixed(1)}M
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Monthly Revenue
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ height: '100%', border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Star sx={{ color: '#f44336', fontSize: 20 }} />
                    <Chip label="+5%" size="small" sx={{ 
                      bgcolor: '#e8f5e8', 
                      color: '#2e7d32',
                      fontSize: '0.7rem',
                      fontWeight: 600
                    }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    {dashboardData.metrics.conversionRate}%
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Conversion Rate
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ height: '100%', border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <TrendingUp sx={{ color: '#1976d2', fontSize: 20 }} />
                    <Chip label="+18%" size="small" sx={{ 
                      bgcolor: '#e8f5e8', 
                      color: '#2e7d32',
                      fontSize: '0.7rem',
                      fontWeight: 600
                    }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    ₹{(dashboardData.metrics.avgDealSize / 1000).toFixed(0)}K
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Avg Deal Size
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Main Content Grid */}
        <Grid container spacing={2}>
          {/* Sales Pipeline */}
          <Grid item xs={12} lg={8}>
            <Card sx={{ height: 400, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                    Sales Pipeline
                  </Typography>
                  <IconButton size="small">
                    <MoreVert sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
                
                <Box sx={{ flex: 1 }}>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Stage</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Deals</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Value</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>Progress</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {dashboardData.dealsPipeline.map((stage, index) => (
                          <TableRow key={stage.stage} hover>
                            <TableCell sx={{ fontSize: '0.8125rem' }}>{stage.stage}</TableCell>
                            <TableCell align="right" sx={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                              {stage.count}
                            </TableCell>
                            <TableCell align="right" sx={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                              ₹{(stage.value / 1000000).toFixed(1)}M
                            </TableCell>
                            <TableCell align="right" sx={{ width: 100 }}>
                              <LinearProgress
                                variant="determinate"
                                value={(stage.count / dashboardData.dealsPipeline[0].count) * 100}
                                sx={{
                                  height: 6,
                                  borderRadius: 3,
                                  backgroundColor: '#f0f0f0',
                                  '& .MuiLinearProgress-bar': {
                                    backgroundColor: index === 0 ? '#42a5f5' : 
                                                   index === 1 ? '#4caf50' :
                                                   index === 2 ? '#ff9800' :
                                                   index === 3 ? '#9c27b0' : '#f44336'
                                  }
                                }}
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Top Performers */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ height: 400, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                    Top Performers
                  </Typography>
                  <IconButton size="small">
                    <MoreVert sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
                
                <Box sx={{ flex: 1 }}>
                  <List sx={{ p: 0 }}>
                    {dashboardData.topPerformers.map((performer, index) => (
                      <ListItem key={performer.name} sx={{ px: 0, py: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                          <Avatar sx={{ 
                            bgcolor: '#42a5f5', 
                            width: 40, 
                            height: 40, 
                            fontSize: '0.875rem',
                            mr: 2
                          }}>
                            {performer.avatar}
                          </Avatar>
                          
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem', mb: 0.5 }}>
                              {performer.name}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666666' }}>
                                {performer.deals} deals
                              </Typography>
                              <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#2e7d32', fontWeight: 500 }}>
                                ₹{(performer.revenue / 1000000).toFixed(1)}M
                              </Typography>
                            </Box>
                          </Box>
                          
                          <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                              #{index + 1}
                            </Typography>
                            {index === 0 && <ArrowUpward sx={{ fontSize: 14, color: '#4caf50' }} />}
                          </Box>
                        </Box>
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12}>
            <Card sx={{ border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                    Recent Activity
                  </Typography>
                  <IconButton size="small">
                    <MoreVert sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
                
                <List sx={{ p: 0 }}>
                  {dashboardData.recentActivity.map((activity, index) => (
                    <Box key={activity.id}>
                      <ListItem sx={{ px: 0, py: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                          <Box sx={{ 
                            width: 32, 
                            height: 32, 
                            borderRadius: '50%', 
                            bgcolor: 'rgba(66, 165, 245, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mr: 2
                          }}>
                            {getActivityIcon(activity.type)}
                          </Box>
                          
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.875rem', mb: 0.25 }}>
                              {activity.customer}
                            </Typography>
                            <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666666' }}>
                              {activity.action}
                            </Typography>
                          </Box>
                          
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666666' }}>
                              {activity.time}
                            </Typography>
                            <Box sx={{ mt: 0.5 }}>
                              <Chip 
                                label={activity.status} 
                                size="small" 
                                sx={{ 
                                  fontSize: '0.65rem',
                                  height: 18,
                                  bgcolor: `${getStatusColor(activity.status)}15`,
                                  color: getStatusColor(activity.status),
                                  border: `1px solid ${getStatusColor(activity.status)}30`
                                }} 
                              />
                            </Box>
                          </Box>
                        </Box>
                      </ListItem>
                      {index < dashboardData.recentActivity.length - 1 && <Divider />}
                    </Box>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}