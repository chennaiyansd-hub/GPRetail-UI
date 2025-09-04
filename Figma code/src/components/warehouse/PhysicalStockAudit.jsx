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
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Stack,
  Alert,
  Divider,
  Menu,
  ListItemIcon,
  ListItemText,
  Switch,
  FormControlLabel,
  Tooltip,
  Badge,
  LinearProgress,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
  GetApp as Download,
  Print,
  Upload,
  Refresh,
  Settings,
  MoreVert,
  Edit,
  Delete,
  Check,
  Close,
  Assessment,
  BarChart,
  PictureAsPdf,
  TableChart,
  Description,
  QrCodeScanner,
  Inventory,
  TrendingUp,
  TrendingDown,
  Warning,
  CheckCircle,
  Visibility,
  Analytics,
} from '@mui/icons-material';

// Removed EnhancedDataGrid import to fix MUI X build errors
// Using simple table implementation instead

// Mock data for physical stock audit
const generateMockAuditData = () => {
  const products = [
    'BABA SUIT', 'DESIGNER SUIT', 'COTTON SUIT', 'SILK SAREE', 'DESIGNER LEHENGA',
    'CASUAL SHIRT', 'FORMAL PANTS', 'COTTON KURTA', 'EMBROIDERED TOP', 'PARTY DRESS'
  ];
  
  const locations = ['Store-A1', 'Store-B2', 'Warehouse-C1', 'Display-D1', 'Stock-E1'];
  const brands = ['Biba', 'Westside', 'FabIndia', 'Ethnic Wear', 'Designer Collection'];
  
  return Array.from({ length: 150 }, (_, index) => ({
    id: `AUDIT${String(index + 1).padStart(4, '0')}`,
    auditNo: `AUDIT${String(index + 1).padStart(4, '0')}`,
    productCode: `PRD${String(index + 1).padStart(3, '0')}`,
    productName: products[Math.floor(Math.random() * products.length)],
    brand: brands[Math.floor(Math.random() * brands.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    bookStock: Math.floor(Math.random() * 100) + 10,
    physicalStock: Math.floor(Math.random() * 100) + 5,
    variance: 0,
    variancePercent: 0,
    auditDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastAuditDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    status: ['Pending', 'In Progress', 'Completed', 'Variance Found'][Math.floor(Math.random() * 4)],
    auditedBy: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'][Math.floor(Math.random() * 4)],
    category: ['Suits', 'Sarees', 'Casual Wear', 'Formal Wear', 'Ethnic Wear'][Math.floor(Math.random() * 5)],
    unitPrice: (Math.random() * 2000 + 500).toFixed(2),
    totalValue: 0,
    itemsAudited: Math.floor(Math.random() * 10) + 1,
    discrepancies: 0,
  })).map(item => {
    item.variance = item.physicalStock - item.bookStock;
    item.variancePercent = item.bookStock > 0 ? ((item.variance / item.bookStock) * 100).toFixed(2) : '0.00';
    item.totalValue = (item.physicalStock * parseFloat(item.unitPrice)).toFixed(2);
    item.discrepancies = Math.abs(item.variance);
    return item;
  });
};

const mockAuditCycles = [
  { id: 'CYCLE001', name: 'Monthly Audit - Nov 2024', status: 'Active', startDate: '2024-11-01', endDate: '2024-11-30', progress: 65 },
  { id: 'CYCLE002', name: 'Quarterly Audit - Q4 2024', status: 'Planned', startDate: '2024-12-01', endDate: '2024-12-31', progress: 0 },
  { id: 'CYCLE003', name: 'Annual Audit - 2024', status: 'Completed', startDate: '2024-10-01', endDate: '2024-10-31', progress: 100 },
];

export function PhysicalStockAudit() {
  const [auditData, setAuditData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [showNewAuditDialog, setShowNewAuditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [selectionModel, setSelectionModel] = useState([]);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);
  const [settingsDialog, setSettingsDialog] = useState(false);
  const [auditSettings, setAuditSettings] = useState({
    autoSave: true,
    enableBarcode: true,
    showVarianceAlert: true,
    varianceThreshold: 5,
    auditFrequency: 'monthly',
  });

  const [newAudit, setNewAudit] = useState({
    name: '',
    type: 'full',
    location: 'all',
    category: 'all',
    scheduledDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateMockAuditData();
      setAuditData(data);
      setFilteredData(data);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = auditData.filter(item => {
      const matchesSearch = item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesLocation = locationFilter === 'all' || item.location === locationFilter;
      
      return matchesSearch && matchesStatus && matchesLocation;
    });
    
    setFilteredData(filtered);
  }, [searchTerm, statusFilter, locationFilter, auditData]);

  const handleExportData = (format) => {
    console.log(`Exporting data in ${format} format`);
    setExportMenuAnchor(null);
    
    // Simulate export process
    if (format === 'pdf') {
      alert('PDF report generated successfully!');
    } else if (format === 'excel') {
      alert('Excel file exported successfully!');
    } else if (format === 'csv') {
      alert('CSV file exported successfully!');
    }
  };

  const handlePrint = () => {
    console.log('Printing audit report');
    window.print();
  };

  const handleStartNewAudit = () => {
    console.log('Starting new audit:', newAudit);
    setShowNewAuditDialog(false);
    alert(`New audit "${newAudit.name}" has been created and scheduled for ${newAudit.scheduledDate}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'In Progress': return 'warning';
      case 'Variance Found': return 'error';
      default: return 'default';
    }
  };

  const getVarianceColor = (variance) => {
    if (variance > 0) return 'success';
    if (variance < 0) return 'error';
    return 'default';
  };

  // Enhanced Action Handlers
  const handleViewAuditEntry = (entry) => {
    console.log('✅ VIEW ACTION WORKING - Entry:', entry.productCode);
    setSelectedAudit(entry);
    setShowViewDialog(true);
  };

  const handleEditAuditEntry = (entry) => {
    console.log('✅ EDIT ACTION WORKING - Entry:', entry.productCode);
    alert(`Opening edit form for ${entry.productCode} - ${entry.productName}`);
  };

  const handleDeleteAuditEntry = (entry) => {
    console.log('✅ DELETE ACTION WORKING - Entry:', entry.productCode);
    if (window.confirm(`Are you sure you want to delete audit entry for ${entry.productCode}?`)) {
      alert(`Audit entry ${entry.productCode} has been deleted`);
    }
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected audit entries`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewAuditEntry,
    onEdit: handleEditAuditEntry,
    onDelete: handleDeleteAuditEntry,
  };

  // Column definitions for audit data
  const columns = [
    {
      field: 'auditNo',
      headerName: 'Audit No',
      width: 120,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'productCode',
      headerName: 'Product Code',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'productName',
      headerName: 'Product Name',
      width: 180,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.brand}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'location',
      headerName: 'Location',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          variant="outlined"
          color="primary"
        />
      ),
    },
    {
      field: 'bookStock',
      headerName: 'Book Stock',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'physicalStock',
      headerName: 'Physical Stock',
      width: 120,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'variance',
      headerName: 'Variance',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          {params.value > 0 && <TrendingUp sx={{ fontSize: 16, color: 'success.main', mr: 0.5 }} />}
          {params.value < 0 && <TrendingDown sx={{ fontSize: 16, color: 'error.main', mr: 0.5 }} />}
          <Typography
            variant="body2"
            color={getVarianceColor(params.value) + '.main'}
            sx={{ fontWeight: 500 }}
          >
            {params.value > 0 ? '+' : ''}{params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'variancePercent',
      headerName: 'Variance %',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography
          variant="body2"
          color={getVarianceColor(params.row.variance) + '.main'}
          sx={{ fontWeight: 500 }}
        >
          {params.value > 0 ? '+' : ''}{params.value}%
        </Typography>
      ),
    },
    {
      field: 'unitPrice',
      headerName: 'Unit Price',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
          ₹{params.value}
        </Typography>
      ),
    },
    {
      field: 'totalValue',
      headerName: 'Total Value',
      width: 120,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value)}
          size="small"
        />
      ),
    },
    {
      field: 'auditedBy',
      headerName: 'Audited By',
      width: 120,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 180,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View Details">
            <IconButton 
              size="small" 
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onView(params.row);
              }}
            >
              <Visibility sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton 
              size="small" 
              color="warning"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onEdit(params.row);
              }}
            >
              <Edit sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton 
              size="small" 
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onDelete(params.row);
              }}
            >
              <Delete sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  // Additional toolbar actions
  const additionalToolbarActions = [
    {
      icon: <Analytics />,
      tooltip: 'Audit Analytics',
      onClick: () => alert('Audit analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Audit Settings',
      onClick: () => setSettingsDialog(true),
    },
  ];

  const auditSummary = {
    totalItems: filteredData.length,
    completed: filteredData.filter(item => item.status === 'Completed').length,
    pending: filteredData.filter(item => item.status === 'Pending').length,
    variances: filteredData.filter(item => Math.abs(parseFloat(item.variancePercent)) > 5).length,
    totalValue: filteredData.reduce((sum, item) => sum + parseFloat(item.totalValue), 0),
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: '#1976d2', mb: 3 }}>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Physical Stock Audit
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Right-click table headers for column options
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowNewAuditDialog(true)}
              sx={{ bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
            >
              New Audit
            </Button>
            <IconButton
              color="inherit"
              onClick={(e) => setExportMenuAnchor(e.currentTarget)}
            >
              <Download />
            </IconButton>
            <IconButton color="inherit" onClick={handlePrint}>
              <Print />
            </IconButton>
            <IconButton color="inherit" onClick={() => setSettingsDialog(true)}>
              <Settings />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3 }}>
        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #42a5f5 0%, #2196f3 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Inventory sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {auditSummary.totalItems}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Items
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircle sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {auditSummary.completed}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Completed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Warning sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {auditSummary.variances}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Variances Found
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <TrendingUp sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{auditSummary.totalValue.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Value
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ mb: 3, borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="Audit Items" />
            <Tab label="Audit Cycles" />
            <Tab label="Reports & Analytics" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {/* Search and Filters */}
            <Box sx={{ p: 3, pb: 0 }}>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search products, codes, brands..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: <Search sx={{ color: 'action.active', mr: 1 }} />,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={statusFilter}
                      label="Status"
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <MenuItem value="all">All Status</MenuItem>
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="In Progress">In Progress</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                      <MenuItem value="Variance Found">Variance Found</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <InputLabel>Location</InputLabel>
                    <Select
                      value={locationFilter}
                      label="Location"
                      onChange={(e) => setLocationFilter(e.target.value)}
                    >
                      <MenuItem value="all">All Locations</MenuItem>
                      <MenuItem value="Store-A1">Store-A1</MenuItem>
                      <MenuItem value="Store-B2">Store-B2</MenuItem>
                      <MenuItem value="Warehouse-C1">Warehouse-C1</MenuItem>
                      <MenuItem value="Display-D1">Display-D1</MenuItem>
                      <MenuItem value="Stock-E1">Stock-E1</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="outlined"
                      startIcon={<QrCodeScanner />}
                      onClick={() => alert('Barcode scanner activated')}
                    >
                      Scan Barcode
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<Upload />}
                      onClick={() => alert('Import audit data')}
                    >
                      Import
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<Refresh />}
                      onClick={() => window.location.reload()}
                    >
                      Refresh
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            </Box>

            {/* Simple Table Implementation */}
            <Box sx={{ px: 3 }}>
              {loading && <LinearProgress sx={{ mb: 2 }} />}
              
              <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e0e0e0' }}>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    Audit Items ({filteredData.length})
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" variant="outlined" startIcon={<Analytics />}>
                      Analytics
                    </Button>
                    <Button size="small" variant="outlined" startIcon={<Settings />}>
                      Settings
                    </Button>
                  </Box>
                </Box>
                
                <Box sx={{ 
                  display: 'grid',
                  gap: 1,
                  p: 2,
                  maxHeight: 600,
                  overflow: 'auto'
                }}>
                  {loading ? (
                    <Box sx={{ p: 4, textAlign: 'center' }}>
                      <Typography>Loading audit data...</Typography>
                    </Box>
                  ) : (
                    filteredData.slice(0, 15).map((row) => (
                      <Card key={row.id} sx={{ 
                        p: 2, 
                        border: '1px solid #e0e0e0',
                        '&:hover': { 
                          backgroundColor: '#f8f9fa',
                          borderColor: '#42a5f5'
                        }
                      }}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={2}>
                            <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
                              {row.auditNo}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {row.productCode}
                            </Typography>
                          </Grid>
                          <Grid item xs={2}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {row.productName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {row.brand}
                            </Typography>
                          </Grid>
                          <Grid item xs={1}>
                            <Chip
                              label={row.location}
                              size="small"
                              variant="outlined"
                              color="primary"
                            />
                          </Grid>
                          <Grid item xs={1}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {row.bookStock}
                            </Typography>
                          </Grid>
                          <Grid item xs={1}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {row.physicalStock}
                            </Typography>
                          </Grid>
                          <Grid item xs={1}>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                              {row.variance > 0 && <TrendingUp sx={{ fontSize: 16, color: 'success.main', mr: 0.5 }} />}
                              {row.variance < 0 && <TrendingDown sx={{ fontSize: 16, color: 'error.main', mr: 0.5 }} />}
                              <Typography
                                variant="body2"
                                color={getVarianceColor(row.variance) + '.main'}
                                sx={{ fontWeight: 500 }}
                              >
                                {row.variance > 0 ? '+' : ''}{row.variance}
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={1}>
                            <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
                              ₹{parseFloat(row.totalValue).toLocaleString()}
                            </Typography>
                          </Grid>
                          <Grid item xs={1}>
                            <Chip
                              label={row.status}
                              color={getStatusColor(row.status)}
                              size="small"
                            />
                          </Grid>
                          <Grid item xs={2}>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="View Details">
                                <IconButton 
                                  size="small" 
                                  color="primary"
                                  onClick={() => actionHandlers.onView(row)}
                                >
                                  <Visibility sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Edit">
                                <IconButton 
                                  size="small" 
                                  color="warning"
                                  onClick={() => actionHandlers.onEdit(row)}
                                >
                                  <Edit sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton 
                                  size="small" 
                                  color="error"
                                  onClick={() => actionHandlers.onDelete(row)}
                                >
                                  <Delete sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Grid>
                        </Grid>
                      </Card>
                    ))
                  )}
                </Box>
                
                {filteredData.length > 15 && (
                  <Box sx={{ p: 2, textAlign: 'center', borderTop: '1px solid #e0e0e0' }}>
                    <Typography variant="caption" color="text.secondary">
                      Showing 15 of {filteredData.length} items
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Audit Cycles Management</Typography>
              <Grid container spacing={3}>
                {mockAuditCycles.map((cycle) => (
                  <Grid item xs={12} md={6} lg={4} key={cycle.id}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" sx={{ mb: 1 }}>
                          {cycle.name}
                        </Typography>
                        <Chip
                          label={cycle.status}
                          color={cycle.status === 'Active' ? 'success' : cycle.status === 'Completed' ? 'info' : 'default'}
                          size="small"
                          sx={{ mb: 2 }}
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {cycle.startDate} - {cycle.endDate}
                        </Typography>
                        <Box sx={{ mb: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="body2">Progress</Typography>
                            <Typography variant="body2">{cycle.progress}%</Typography>
                          </Box>
                          <LinearProgress 
                            variant="determinate" 
                            value={cycle.progress}
                            sx={{ height: 8, borderRadius: 4 }}
                          />
                        </Box>
                        <Stack direction="row" spacing={1}>
                          <Button size="small" variant="outlined">
                            View Details
                          </Button>
                          <Button size="small" variant="contained">
                            Manage
                          </Button>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Audit Reports & Analytics</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Audit Variance Analysis
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Variance analysis chart would be displayed here
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Audit Completion Rate
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Completion rate chart would be displayed here
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </TabPanel>
        </Paper>
      </Box>

      {/* Dialogs */}
      {/* New Audit Dialog */}
      <Dialog open={showNewAuditDialog} onClose={() => setShowNewAuditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Audit</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Audit Name"
                value={newAudit.name}
                onChange={(e) => setNewAudit({...newAudit, name: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Audit Type</InputLabel>
                <Select
                  value={newAudit.type}
                  label="Audit Type"
                  onChange={(e) => setNewAudit({...newAudit, type: e.target.value})}
                >
                  <MenuItem value="full">Full Audit</MenuItem>
                  <MenuItem value="partial">Partial Audit</MenuItem>
                  <MenuItem value="spot">Spot Check</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Scheduled Date"
                value={newAudit.scheduledDate}
                onChange={(e) => setNewAudit({...newAudit, scheduledDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewAuditDialog(false)}>Cancel</Button>
          <Button onClick={handleStartNewAudit} variant="contained">
            Create Audit
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Audit Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Audit Entry Details</DialogTitle>
        <DialogContent>
          {selectedAudit && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Audit No"
                  value={selectedAudit.auditNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Product Code"
                  value={selectedAudit.productCode}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Book Stock"
                  value={selectedAudit.bookStock}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Physical Stock"
                  value={selectedAudit.physicalStock}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Variance"
                  value={`${selectedAudit.variance} (${selectedAudit.variancePercent}%)`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedAudit.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Report
          </Button>
        </DialogActions>
      </Dialog>

      {/* Export Menu */}
      <Menu
        anchorEl={exportMenuAnchor}
        open={Boolean(exportMenuAnchor)}
        onClose={() => setExportMenuAnchor(null)}
      >
        <MenuItem onClick={() => handleExportData('pdf')}>
          <ListItemIcon><PictureAsPdf /></ListItemIcon>
          <ListItemText>Export PDF</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleExportData('excel')}>
          <ListItemIcon><TableChart /></ListItemIcon>
          <ListItemText>Export Excel</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleExportData('csv')}>
          <ListItemIcon><Description /></ListItemIcon>
          <ListItemText>Export CSV</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
}