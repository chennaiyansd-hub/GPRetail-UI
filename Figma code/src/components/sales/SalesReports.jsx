import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tab,
  Tabs,
  Paper,
  IconButton,
  Chip,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  FilterList as FilterIcon,
  Search as SearchIcon,
  TrendingUp as TrendingUpIcon,
  Assessment as ReportIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// Mock data for reports
const salesSummaryData = [
  { month: 'Jan', sales: 450000, orders: 120, customers: 85 },
  { month: 'Feb', sales: 520000, orders: 135, customers: 92 },
  { month: 'Mar', sales: 480000, orders: 128, customers: 88 },
  { month: 'Apr', sales: 610000, orders: 152, customers: 105 },
  { month: 'May', sales: 550000, orders: 145, customers: 98 },
  { month: 'Jun', sales: 670000, orders: 168, customers: 115 },
];

const productSalesData = [
  { product: 'Cotton Fabrics', sales: 450000, percentage: 35 },
  { product: 'Silk Fabrics', sales: 320000, percentage: 25 },
  { product: 'Wool Fabrics', sales: 250000, percentage: 20 },
  { product: 'Synthetic Fabrics', sales: 190000, percentage: 15 },
  { product: 'Blends', sales: 60000, percentage: 5 },
];

const customerSalesData = [
  { id: 1, customer: 'Textile Mills Ltd', orders: 45, amount: 450000, lastOrder: '2024-01-15' },
  { id: 2, customer: 'Fashion House', orders: 32, amount: 320000, lastOrder: '2024-01-14' },
  { id: 3, customer: 'Garment Factory', orders: 28, amount: 280000, lastOrder: '2024-01-13' },
  { id: 4, customer: 'Export Co.', orders: 24, amount: 240000, lastOrder: '2024-01-12' },
  { id: 5, customer: 'Local Retailer', orders: 18, amount: 180000, lastOrder: '2024-01-11' },
];

const salesmanPerformanceData = [
  { id: 1, salesman: 'Rajesh Kumar', orders: 85, amount: 850000, target: 1000000, achievement: '85%' },
  { id: 2, salesman: 'Priya Sharma', orders: 72, amount: 720000, target: 800000, achievement: '90%' },
  { id: 3, salesman: 'Amit Patel', orders: 65, amount: 650000, target: 700000, achievement: '93%' },
  { id: 4, salesman: 'Sunita Singh', orders: 58, amount: 580000, target: 600000, achievement: '97%' },
];

const COLORS = ['#42a5f5', '#66bb6a', '#ffa726', '#ef5350', '#ab47bc'];

export function SalesReports() {
  const [activeTab, setActiveTab] = useState(0);
  const [dateFrom, setDateFrom] = useState('2024-01-01');
  const [dateTo, setDateTo] = useState('2024-06-30');
  const [reportType, setReportType] = useState('monthly');

  const tabsData = [
    { label: 'Sales Summary', value: 0 },
    { label: 'Product Analysis', value: 1 },
    { label: 'Customer Report', value: 2 },
    { label: 'Salesman Performance', value: 3 },
  ];

  const customerColumns = [
    { field: 'customer', headerName: 'Customer Name', width: 200 },
    { field: 'orders', headerName: 'Total Orders', width: 120 },
    { 
      field: 'amount', 
      headerName: 'Total Amount', 
      width: 150,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { field: 'lastOrder', headerName: 'Last Order', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: () => (
        <Box>
          <IconButton size="small" color="primary">
            <SearchIcon />
          </IconButton>
          <IconButton size="small" color="primary">
            <PrintIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const salesmanColumns = [
    { field: 'salesman', headerName: 'Salesman', width: 180 },
    { field: 'orders', headerName: 'Orders', width: 100 },
    { 
      field: 'amount', 
      headerName: 'Sales Amount', 
      width: 150,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'target', 
      headerName: 'Target', 
      width: 150,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'achievement', 
      headerName: 'Achievement', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          size="small"
          color={parseInt(params.value) >= 90 ? 'success' : parseInt(params.value) >= 70 ? 'warning' : 'error'}
        />
      )
    },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Monthly Sales Trend
                  </Typography>
                  <Box sx={{ height: 400, width: '100%' }}>
                    <ResponsiveContainer>
                      <BarChart data={salesSummaryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => [
                          name === 'sales' ? `₹${value.toLocaleString()}` : value,
                          name === 'sales' ? 'Sales' : name === 'orders' ? 'Orders' : 'Customers'
                        ]} />
                        <Legend />
                        <Bar dataKey="sales" fill="#42a5f5" name="Sales (₹)" />
                        <Bar dataKey="orders" fill="#66bb6a" name="Orders" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Product Sales Distribution
                  </Typography>
                  <Box sx={{ height: 300, width: '100%' }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={productSalesData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="percentage"
                          label={({ name, percentage }) => `${name}: ${percentage}%`}
                        >
                          {productSalesData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Product Sales Amount
                  </Typography>
                  <Box sx={{ height: 300, width: '100%' }}>
                    <ResponsiveContainer>
                      <BarChart data={productSalesData} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="product" type="category" width={100} />
                        <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Sales']} />
                        <Bar dataKey="sales" fill="#42a5f5" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Customer Sales Report
                  </Typography>
                  <Box sx={{ height: 400, width: '100%' }}>
                    <DataGrid
                      rows={customerSalesData}
                      columns={customerColumns}
                      pageSize={10}
                      rowsPerPageOptions={[10]}
                      checkboxSelection
                      disableSelectionOnClick
                      sx={{
                        '& .MuiDataGrid-columnHeaders': {
                          backgroundColor: '#f5f5f5',
                          fontWeight: 600,
                        },
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Salesman Performance Report
                  </Typography>
                  <Box sx={{ height: 400, width: '100%' }}>
                    <DataGrid
                      rows={salesmanPerformanceData}
                      columns={salesmanColumns}
                      pageSize={10}
                      rowsPerPageOptions={[10]}
                      checkboxSelection
                      disableSelectionOnClick
                      sx={{
                        '& .MuiDataGrid-columnHeaders': {
                          backgroundColor: '#f5f5f5',
                          fontWeight: 600,
                        },
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header and Filters */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Sales Reports & Analytics
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button variant="outlined" startIcon={<DownloadIcon />} size="small">
                    Export
                  </Button>
                  <Button variant="outlined" startIcon={<PrintIcon />} size="small">
                    Print
                  </Button>
                  <Button variant="outlined" startIcon={<EmailIcon />} size="small">
                    Email
                  </Button>
                </Box>
              </Box>

              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    label="From Date"
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    label="To Date"
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Report Type</InputLabel>
                    <Select
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                    >
                      <MenuItem value="daily">Daily</MenuItem>
                      <MenuItem value="weekly">Weekly</MenuItem>
                      <MenuItem value="monthly">Monthly</MenuItem>
                      <MenuItem value="quarterly">Quarterly</MenuItem>
                      <MenuItem value="yearly">Yearly</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<FilterIcon />}
                    sx={{ height: '40px' }}
                  >
                    Apply Filters
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Report Tabs */}
        <Grid item xs={12}>
          <Card>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs 
                value={activeTab} 
                onChange={(e, newValue) => setActiveTab(newValue)}
                variant="scrollable"
                scrollButtons="auto"
              >
                {tabsData.map((tab) => (
                  <Tab
                    key={tab.value}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ReportIcon sx={{ fontSize: 20 }} />
                        {tab.label}
                      </Box>
                    }
                    sx={{ textTransform: 'none' }}
                  />
                ))}
              </Tabs>
            </Box>
            <CardContent sx={{ p: 3 }}>
              {renderTabContent()}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}