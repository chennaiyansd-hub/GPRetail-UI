import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
  CardContent,
  Grid,
  IconButton,
  Divider,
  Chip,
  Badge,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Search,
  Clear,
  FilterList,
  ExpandMore,
  TrendingUp,
  TrendingDown,
  People,
  ShoppingCart,
  AttachMoney,
  Store,
  Warehouse,
  LocationOn,
  DateRange,
  Assessment,
  FileDownload,
  Print,
  Email,
  Refresh,
  Dashboard,
  Analytics,
  AccountBalance,
  PersonAdd,
  Storage,
  Settings,
  PictureAsPdf,
  Description
} from '@mui/icons-material';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Import the reference image
import referenceImage from 'figma:asset/1890ef222edb9d0a2a03f643bf2b0f49a98ba20a.png';

// Configuration data
const modules = [
  { id: 'all', name: 'All Modules', icon: Dashboard },
  { id: 'dashboards', name: 'Dashboards', icon: Dashboard },
  { id: 'warehouse', name: 'Warehouse', icon: Warehouse },
  { id: 'crm', name: 'CRM', icon: People },
  { id: 'sales', name: 'Sales', icon: ShoppingCart },
  { id: 'finance', name: 'Finance', icon: AccountBalance },
  { id: 'store', name: 'Store', icon: Store },
  { id: 'hr', name: 'HR', icon: PersonAdd },
  { id: 'analytical', name: 'Analytical', icon: Analytics },
  { id: 'master', name: 'Master', icon: Storage },
  { id: 'settings', name: 'Settings', icon: Settings }
];

const subModules = {
  crm: [
    { id: 'all', name: 'All Sub-modules' },
    { id: 'customer-management', name: 'Customer Management' },
    { id: 'lead-management', name: 'Lead Management' },
    { id: 'quotation-management', name: 'Quotation Management' },
    { id: 'sales-pipeline', name: 'Sales Pipeline' }
  ]
};

const storesWarehouses = [
  { id: 'all', name: 'All Locations', type: 'all' },
  { id: 'store-001', name: 'Main Store - Mumbai', type: 'store' },
  { id: 'store-002', name: 'Branch Store - Delhi', type: 'store' },
  { id: 'warehouse-001', name: 'Central Warehouse - Mumbai', type: 'warehouse' },
  { id: 'warehouse-002', name: 'Regional Warehouse - Delhi', type: 'warehouse' }
];

const users = [
  { id: 'all', name: 'All Users' },
  { id: 'admin', name: 'Admin User' },
  { id: 'manager', name: 'Store Manager' },
  { id: 'sales', name: 'Sales Executive' }
];

const territories = [
  { id: 'all', name: 'All Territories' },
  { id: 'north', name: 'North' },
  { id: 'south', name: 'South' },
  { id: 'east', name: 'East' },
  { id: 'west', name: 'West' }
];

const priorities = [
  { id: 'all', name: 'All Priorities' },
  { id: 'high', name: 'High Priority' },
  { id: 'medium', name: 'Medium Priority' },
  { id: 'low', name: 'Low Priority' }
];

const categories = [
  { id: 'all', name: 'All Categories' },
  { id: 'premium', name: 'Premium' },
  { id: 'standard', name: 'Standard' },
  { id: 'economy', name: 'Economy' }
];

// Sample data for visualizations
const salesTrendData = [
  { month: 'Jan', sales: 4000, leads: 2400, customers: 2000 },
  { month: 'Feb', sales: 3000, leads: 1398, customers: 2210 },
  { month: 'Mar', sales: 2000, leads: 9800, customers: 2290 },
  { month: 'Apr', sales: 2780, leads: 3908, customers: 2000 },
  { month: 'May', sales: 1890, leads: 4800, customers: 2181 },
  { month: 'Jun', sales: 2390, leads: 3800, customers: 2500 }
];

const pieData = [
  { name: 'Completed', value: 49, fill: '#4caf50' },
  { name: 'Pending', value: 50, fill: '#ff9800' },
  { name: 'Unique Customers', value: 300, fill: '#2196f3' },
  { name: 'Unique Products', value: 96, fill: '#9c27b0' },
  { name: 'High Priority', value: 95, fill: '#f44336' }
];

const performanceData = [
  { name: 'Customer Mgmt', efficiency: 85, satisfaction: 92 },
  { name: 'Lead Mgmt', efficiency: 78, satisfaction: 88 },
  { name: 'Quotations', efficiency: 90, satisfaction: 95 },
  { name: 'Sales Pipeline', efficiency: 82, satisfaction: 87 }
];

// Helper function to format date for input
const formatDateForInput = (date) => {
  if (!date) return '';
  return date.toISOString().split('T')[0];
};

export function CRMReports({ onNavigationChange, onBack }) {
  // Filter state
  const [filters, setFilters] = useState({
    storeWarehouse: 'all',
    module: 'all',
    subModule: 'all',
    fromDate: '',
    toDate: '',
    dateType: 'created',
    frequency: 'daily',
    user: 'all',
    territory: 'all',
    priority: 'all',
    category: 'all'
  });

  const [reportGenerated, setReportGenerated] = useState(false);
  const [availableSubModules, setAvailableSubModules] = useState([]);

  // Navigation setup
  useEffect(() => {
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: ['CRM Menus', 'Advanced Reports'],
        canGoBack: true,
        onBack: onBack
      });
    }
  }, [onNavigationChange, onBack]);

  // Initialize dates
  useEffect(() => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - (30 * 24 * 60 * 60 * 1000));
    
    setFilters(prev => ({
      ...prev,
      fromDate: formatDateForInput(thirtyDaysAgo),
      toDate: formatDateForInput(today)
    }));
  }, []);

  // Update sub-modules when main module changes
  useEffect(() => {
    if (filters.module && filters.module !== 'all') {
      setAvailableSubModules(subModules[filters.module] || []);
      setFilters(prev => ({ ...prev, subModule: 'all' }));
    } else {
      setAvailableSubModules([{ id: 'all', name: 'All Sub-modules' }]);
    }
  }, [filters.module]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerateReport = () => {
    setReportGenerated(true);
  };

  const handleClearFilters = () => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - (30 * 24 * 60 * 60 * 1000));
    
    setFilters({
      storeWarehouse: 'all',
      module: 'all',
      subModule: 'all',
      fromDate: formatDateForInput(thirtyDaysAgo),
      toDate: formatDateForInput(today),
      dateType: 'created',
      frequency: 'daily',
      user: 'all',
      territory: 'all',
      priority: 'all',
      category: 'all'
    });
    setReportGenerated(false);
  };

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      bgcolor: '#f8f9fa',
      overflow: 'hidden'
    }}>
      {/* Left Sidebar - Filters */}
      <Paper 
        elevation={1} 
        sx={{ 
          width: 350,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          bgcolor: '#ffffff',
          borderRight: '1px solid #e0e0e0',
          borderRadius: 0
        }}
      >
        {/* Header */}
        <Box sx={{ p: 2.5, borderBottom: '1px solid #e0e0e0' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.125rem', mb: 0.5 }}>
            Enterprise Reports Dashboard
          </Typography>
          <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.8125rem' }}>
            Comprehensive business intelligence with advanced multi-dimensional filtering
          </Typography>
        </Box>

        {/* Filter Controls */}
        <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
          {/* Primary Filters */}
          <Accordion defaultExpanded sx={{ mb: 1, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
            <AccordionSummary expandIcon={<ExpandMore />} sx={{ minHeight: 40, '& .MuiAccordionSummary-content': { my: 0.5 } }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Primary Filters
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {/* Store/Warehouse */}
                <FormControl size="small" fullWidth>
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Store/Warehouse</InputLabel>
                  <Select
                    value={filters.storeWarehouse}
                    label="Store/Warehouse"
                    onChange={(e) => handleFilterChange('storeWarehouse', e.target.value)}
                    sx={{ fontSize: '0.8125rem' }}
                  >
                    {storesWarehouses.map((location) => (
                      <MenuItem key={location.id} value={location.id} sx={{ fontSize: '0.8125rem' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {location.type === 'store' && <Store sx={{ fontSize: 16 }} />}
                          {location.type === 'warehouse' && <Warehouse sx={{ fontSize: 16 }} />}
                          {location.type === 'all' && <LocationOn sx={{ fontSize: 16 }} />}
                          {location.name}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Module */}
                <FormControl size="small" fullWidth>
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Module</InputLabel>
                  <Select
                    value={filters.module}
                    label="Module"
                    onChange={(e) => handleFilterChange('module', e.target.value)}
                    sx={{ fontSize: '0.8125rem' }}
                  >
                    {modules.map((module) => (
                      <MenuItem key={module.id} value={module.id} sx={{ fontSize: '0.8125rem' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <module.icon sx={{ fontSize: 16 }} />
                          {module.name}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Sub-Module */}
                <FormControl size="small" fullWidth>
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Sub-Module</InputLabel>
                  <Select
                    value={filters.subModule}
                    label="Sub-Module"
                    onChange={(e) => handleFilterChange('subModule', e.target.value)}
                    disabled={filters.module === 'all'}
                    sx={{ fontSize: '0.8125rem' }}
                  >
                    {availableSubModules.map((subModule) => (
                      <MenuItem key={subModule.id} value={subModule.id} sx={{ fontSize: '0.8125rem' }}>
                        {subModule.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Date Range */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    label="From Date"
                    type="date"
                    size="small"
                    value={filters.fromDate}
                    onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                    InputLabelProps={{ shrink: true, sx: { fontSize: '0.8125rem' } }}
                    sx={{ flex: 1, '& .MuiInputBase-root': { fontSize: '0.8125rem' } }}
                  />
                  <TextField
                    label="To Date"
                    type="date"
                    size="small"
                    value={filters.toDate}
                    onChange={(e) => handleFilterChange('toDate', e.target.value)}
                    InputLabelProps={{ shrink: true, sx: { fontSize: '0.8125rem' } }}
                    sx={{ flex: 1, '& .MuiInputBase-root': { fontSize: '0.8125rem' } }}
                  />
                </Box>

                {/* Date Type and Frequency */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <FormControl size="small" sx={{ flex: 1 }}>
                    <InputLabel sx={{ fontSize: '0.8125rem' }}>Date Type</InputLabel>
                    <Select
                      value={filters.dateType}
                      label="Date Type"
                      onChange={(e) => handleFilterChange('dateType', e.target.value)}
                      sx={{ fontSize: '0.8125rem' }}
                    >
                      <MenuItem value="created" sx={{ fontSize: '0.8125rem' }}>Created Date</MenuItem>
                      <MenuItem value="updated" sx={{ fontSize: '0.8125rem' }}>Updated Date</MenuItem>
                      <MenuItem value="transaction" sx={{ fontSize: '0.8125rem' }}>Transaction Date</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl size="small" sx={{ flex: 1 }}>
                    <InputLabel sx={{ fontSize: '0.8125rem' }}>Frequency</InputLabel>
                    <Select
                      value={filters.frequency}
                      label="Frequency"
                      onChange={(e) => handleFilterChange('frequency', e.target.value)}
                      sx={{ fontSize: '0.8125rem' }}
                    >
                      <MenuItem value="daily" sx={{ fontSize: '0.8125rem' }}>Daily</MenuItem>
                      <MenuItem value="weekly" sx={{ fontSize: '0.8125rem' }}>Weekly</MenuItem>
                      <MenuItem value="monthly" sx={{ fontSize: '0.8125rem' }}>Monthly</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
            </AccordionDetails>
          </Accordion>

          {/* Advanced Filters */}
          <Accordion sx={{ mb: 1, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
            <AccordionSummary expandIcon={<ExpandMore />} sx={{ minHeight: 40, '& .MuiAccordionSummary-content': { my: 0.5 } }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Advanced Filters
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {/* User */}
                <FormControl size="small" fullWidth>
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>User</InputLabel>
                  <Select
                    value={filters.user}
                    label="User"
                    onChange={(e) => handleFilterChange('user', e.target.value)}
                    sx={{ fontSize: '0.8125rem' }}
                  >
                    {users.map((user) => (
                      <MenuItem key={user.id} value={user.id} sx={{ fontSize: '0.8125rem' }}>
                        {user.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Territory */}
                <FormControl size="small" fullWidth>
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Territory</InputLabel>
                  <Select
                    value={filters.territory}
                    label="Territory"
                    onChange={(e) => handleFilterChange('territory', e.target.value)}
                    sx={{ fontSize: '0.8125rem' }}
                  >
                    {territories.map((territory) => (
                      <MenuItem key={territory.id} value={territory.id} sx={{ fontSize: '0.8125rem' }}>
                        {territory.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Priority and Category */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <FormControl size="small" sx={{ flex: 1 }}>
                    <InputLabel sx={{ fontSize: '0.8125rem' }}>Priority</InputLabel>
                    <Select
                      value={filters.priority}
                      label="Priority"
                      onChange={(e) => handleFilterChange('priority', e.target.value)}
                      sx={{ fontSize: '0.8125rem' }}
                    >
                      {priorities.map((priority) => (
                        <MenuItem key={priority.id} value={priority.id} sx={{ fontSize: '0.8125rem' }}>
                          {priority.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl size="small" sx={{ flex: 1 }}>
                    <InputLabel sx={{ fontSize: '0.8125rem' }}>Category</InputLabel>
                    <Select
                      value={filters.category}
                      label="Category"
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                      sx={{ fontSize: '0.8125rem' }}
                    >
                      {categories.map((category) => (
                        <MenuItem key={category.id} value={category.id} sx={{ fontSize: '0.8125rem' }}>
                          {category.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
              </Box>
            </AccordionDetails>
          </Accordion>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Button
            variant="contained"
            startIcon={<Search />}
            onClick={handleGenerateReport}
            fullWidth
            sx={{ py: 1, fontSize: '0.875rem' }}
          >
            Generate Report
          </Button>
          <Button
            variant="outlined"
            startIcon={<Clear />}
            onClick={handleClearFilters}
            fullWidth
            size="small"
            sx={{ fontSize: '0.8125rem' }}
          >
            Clear All Filters
          </Button>
        </Box>
      </Paper>

      {/* Main Content Area - Visualizations */}
      <Box sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        overflow: 'hidden',
        bgcolor: '#f8f9fa'
      }}>
        {!reportGenerated ? (
          /* Initial State */
          <Box sx={{ 
            flex: 1, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 2
          }}>
            <Assessment sx={{ fontSize: 80, color: '#bdbdbd' }} />
            <Typography variant="h6" sx={{ color: '#666666' }}>
              Configure filters and generate report to view analytics
            </Typography>
          </Box>
        ) : (
          /* Report Results */
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Results Header */}
            <Paper elevation={0} sx={{ p: 2, borderBottom: '1px solid #e0e0e0', bgcolor: '#ffffff' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1.125rem', fontWeight: 600 }}>
                    Enterprise Report Results
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.8125rem' }}>
                    Generated on {new Date().toLocaleDateString('en-GB')} at {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} AM
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton size="small" sx={{ bgcolor: '#f5f5f5' }}>
                    <Print sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ bgcolor: '#f5f5f5' }}>
                    <FileDownload sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ bgcolor: '#f5f5f5' }}>
                    <Email sx={{ fontSize: 18 }} />
                  </IconButton>
                  <Button variant="text" size="small" sx={{ fontSize: '0.8125rem' }}>
                    New Report
                  </Button>
                </Box>
              </Box>
            </Paper>

            {/* KPI Cards */}
            <Box sx={{ p: 2 }}>
              <Grid container spacing={1.5} sx={{ mb: 2 }}>
                {/* KPI Cards Row */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <Card sx={{ minWidth: 140, bgcolor: '#e3f2fd' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#1976d2' }}>
                          300
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          Total Records
                        </Typography>
                      </CardContent>
                    </Card>

                    <Card sx={{ minWidth: 140, bgcolor: '#e8f5e8' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#388e3c' }}>
                          ₹9,588,114.34
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          Total Amount
                        </Typography>
                      </CardContent>
                    </Card>

                    <Card sx={{ minWidth: 140, bgcolor: '#fff3e0' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#f57c00' }}>
                          ₹31,960.38
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          Average Amount
                        </Typography>
                      </CardContent>
                    </Card>

                    <Card sx={{ minWidth: 100, bgcolor: '#f3e5f5' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#7b1fa2' }}>
                          49
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          Completed
                        </Typography>
                      </CardContent>
                    </Card>

                    <Card sx={{ minWidth: 100, bgcolor: '#fce4ec' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#c2185b' }}>
                          50
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          Pending
                        </Typography>
                      </CardContent>
                    </Card>

                    <Card sx={{ minWidth: 120, bgcolor: '#e8eaf6' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#3f51b5' }}>
                          300
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          Unique Customers
                        </Typography>
                      </CardContent>
                    </Card>

                    <Card sx={{ minWidth: 120, bgcolor: '#f1f8e9' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#689f38' }}>
                          96
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          Unique Products
                        </Typography>
                      </CardContent>
                    </Card>

                    <Card sx={{ minWidth: 100, bgcolor: '#ffebee' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h6" sx={{ fontSize: '1.25rem', fontWeight: 600, color: '#d32f2f' }}>
                          95
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.75rem', color: '#666' }}>
                          High Priority
                        </Typography>
                      </CardContent>
                    </Card>
                  </Box>
                </Grid>
              </Grid>

              {/* Charts Section */}
              <Grid container spacing={2} sx={{ flex: 1 }}>
                {/* Sales Trend Chart */}
                <Grid item xs={12} md={8}>
                  <Card sx={{ height: 350 }}>
                    <CardContent sx={{ p: 2, height: '100%' }}>
                      <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mb: 1 }}>
                        Sales Trend Analysis
                      </Typography>
                      <ResponsiveContainer width="100%" height="85%">
                        <AreaChart data={salesTrendData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Legend />
                          <Area type="monotone" dataKey="sales" stackId="1" stroke="#1976d2" fill="#bbdefb" name="Sales" />
                          <Area type="monotone" dataKey="leads" stackId="1" stroke="#388e3c" fill="#c8e6c9" name="Leads" />
                          <Area type="monotone" dataKey="customers" stackId="1" stroke="#f57c00" fill="#ffcc02" name="Customers" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Status Distribution */}
                <Grid item xs={12} md={4}>
                  <Card sx={{ height: 350 }}>
                    <CardContent sx={{ p: 2, height: '100%' }}>
                      <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mb: 1 }}>
                        Status Distribution
                      </Typography>
                      <ResponsiveContainer width="100%" height="85%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value }) => `${name}: ${value}`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Performance Comparison */}
                <Grid item xs={12}>
                  <Card sx={{ height: 300 }}>
                    <CardContent sx={{ p: 2, height: '100%' }}>
                      <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mb: 1 }}>
                        Module Performance Comparison
                      </Typography>
                      <ResponsiveContainer width="100%" height="85%">
                        <BarChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="efficiency" fill="#1976d2" name="Efficiency %" />
                          <Bar dataKey="satisfaction" fill="#388e3c" name="Satisfaction %" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}