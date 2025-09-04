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
  Divider,
  Menu,
  ListItemIcon,
  ListItemText,
  Switch,
  FormControlLabel,
  Tooltip,
  Badge,
  AppBar,
  Toolbar,
  Alert,
  Autocomplete,
  InputAdornment,
  Checkbox,
  LinearProgress,
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
  GetApp as Download,
  Print,
  Refresh,
  Settings,
  MoreVert,
  Edit,
  Delete,
  Check,
  Close,
  Receipt,
  Backup,
  Person,
  Business,
  CalendarToday,
  PictureAsPdf,
  TableChart,
  Description,
  Email,
  Save,
  Send,
  Visibility,
  ContentCopy,
  PaymentOutlined,
  LocalShipping,
  Info,
  AttachMoney,
  Inventory,
  ShoppingBag,
  Store,
  QrCodeScanner,
  Warning,
  AssignmentTurnedIn,
  LocationOn,
  Schedule,
  Assignment,
  PlaylistAddCheck,
  Analytics,
  TrendingUp,
  CheckCircle,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for stock collection
const generateCollectionData = () => {
  const collectors = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'Tom Brown'];
  const departments = ['Production', 'Quality Control', 'Packaging', 'Dispatch', 'Sales'];
  const statuses = ['Requested', 'Approved', 'In Progress', 'Collected', 'Completed'];
  const purposes = ['Production Order', 'Quality Check', 'Sample Making', 'Customer Demo', 'Return Process'];
  
  return Array.from({ length: 150 }, (_, index) => ({
    id: `SC${String(index + 1).padStart(4, '0')}`,
    collectionNo: `SC-2024-${String(index + 1).padStart(4, '0')}`,
    requestDate: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    collectionDate: new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    collectorName: collectors[Math.floor(Math.random() * collectors.length)],
    department: departments[Math.floor(Math.random() * departments.length)],
    purpose: purposes[Math.floor(Math.random() * purposes.length)],
    totalItems: Math.floor(Math.random() * 20) + 1,
    totalQuantity: Math.floor(Math.random() * 1000) + 50,
    collectedQuantity: Math.floor(Math.random() * 1000) + 50,
    estimatedValue: (Math.random() * 50000 + 5000).toFixed(2),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    approvedBy: ['Admin User', 'Manager', 'Supervisor'][Math.floor(Math.random() * 3)],
    notes: 'Stock collection for production requirements',
    priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
    warehouseLocation: ['A1', 'B2', 'C3', 'D4'][Math.floor(Math.random() * 4)],
    returnExpected: Math.random() > 0.5,
    completionPercentage: Math.floor(Math.random() * 100),
    collectorPhone: `+91 ${String(Math.floor(Math.random() * 10000000000)).padStart(10, '0')}`,
    expectedReturnDate: Math.random() > 0.5 ? new Date(Date.now() + Math.random() * 10 * 24 * 60 * 60 * 1000).toLocaleDateString() : null,
  }));
};

export function StockCollected() {
  const [collectionData, setCollectionData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [showNewCollectionDialog, setShowNewCollectionDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);
  
  const [newCollection, setNewCollection] = useState({
    collectorName: '',
    department: '',
    purpose: '',
    requestDate: new Date().toISOString().split('T')[0],
    expectedCollectionDate: new Date().toISOString().split('T')[0],
    notes: '',
    priority: 'Medium',
    warehouseLocation: 'A1',
    returnExpected: false,
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateCollectionData();
      setCollectionData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Requested': return 'default';
      case 'Approved': return 'info';
      case 'In Progress': return 'warning';
      case 'Collected': return 'primary';
      case 'Completed': return 'success';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'error';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'default';
    }
  };

  // Enhanced Action Handlers
  const handleViewCollection = (collection) => {
    console.log('✅ VIEW ACTION WORKING - Collection:', collection.collectionNo);
    setSelectedCollection(collection);
    setShowViewDialog(true);
  };

  const handleEditCollection = (collection) => {
    console.log('✅ EDIT ACTION WORKING - Collection:', collection.collectionNo);
    setNewCollection({
      collectorName: collection.collectorName,
      department: collection.department,
      purpose: collection.purpose,
      requestDate: collection.requestDate,
      expectedCollectionDate: collection.collectionDate,
      notes: collection.notes,
      priority: collection.priority,
      warehouseLocation: collection.warehouseLocation,
      returnExpected: collection.returnExpected,
    });
    setShowNewCollectionDialog(true);
  };

  const handleDeleteCollection = (collection) => {
    console.log('✅ DELETE ACTION WORKING - Collection:', collection.collectionNo);
    if (window.confirm(`Are you sure you want to delete collection ${collection.collectionNo}?`)) {
      alert(`Collection ${collection.collectionNo} has been deleted`);
    }
  };

  const handlePrintCollection = (collection) => {
    console.log('✅ PRINT ACTION WORKING - Collection:', collection.collectionNo);
    alert(`Sending stock collection ${collection.collectionNo} to printer...`);
  };

  const handleApproveCollection = (collection) => {
    console.log('✅ APPROVE ACTION WORKING - Collection:', collection.collectionNo);
    alert(`Stock collection ${collection.collectionNo} approved for processing`);
  };

  const handleCompleteCollection = (collection) => {
    console.log('✅ COMPLETE ACTION WORKING - Collection:', collection.collectionNo);
    alert(`Stock collection ${collection.collectionNo} marked as completed`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected collection entries`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewCollection,
    onEdit: handleEditCollection,
    onPrint: handlePrintCollection,
    onApprove: handleApproveCollection,
    onComplete: handleCompleteCollection,
    onDelete: handleDeleteCollection,
  };

  // Column definitions for collection data
  const columns = [
    {
      field: 'collectionNo',
      headerName: 'Collection No',
      width: 140,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'requestDate',
      headerName: 'Request Date',
      width: 120,
      type: 'date',
    },
    {
      field: 'collectorName',
      headerName: 'Collector',
      width: 140,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.collectorPhone}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'department',
      headerName: 'Department',
      width: 140,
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
      field: 'purpose',
      headerName: 'Purpose',
      width: 160,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ 
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'quantities',
      headerName: 'Quantity Progress',
      width: 160,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
            {params.row.collectedQuantity}/{params.row.totalQuantity}
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={(params.row.collectedQuantity / params.row.totalQuantity) * 100} 
            sx={{ height: 6, borderRadius: 3 }}
            color={params.row.collectedQuantity === params.row.totalQuantity ? 'success' : 'primary'}
          />
        </Box>
      ),
    },
    {
      field: 'totalItems',
      headerName: 'Items',
      width: 80,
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
      field: 'estimatedValue',
      headerName: 'Estimated Value',
      width: 130,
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
      field: 'priority',
      headerName: 'Priority',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getPriorityColor(params.value)}
          size="small"
          variant="outlined"
        />
      ),
    },
    {
      field: 'warehouseLocation',
      headerName: 'Location',
      width: 100,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocationOn sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value)}
          size="small"
        />
      ),
    },
    {
      field: 'returnExpected',
      headerName: 'Return Expected',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value ? 'Yes' : 'No'}
          color={params.value ? 'warning' : 'success'}
          size="small"
          variant="outlined"
        />
      ),
    },
    {
      field: 'approvedBy',
      headerName: 'Approved By',
      width: 120,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 220,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View">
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
          <Tooltip title="Print">
            <IconButton 
              size="small" 
              color="secondary"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onPrint(params.row);
              }}
            >
              <Print sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          {params.row.status === 'Requested' && (
            <Tooltip title="Approve">
              <IconButton 
                size="small" 
                color="success"
                onClick={(e) => {
                  e.stopPropagation();
                  actionHandlers.onApprove(params.row);
                }}
              >
                <Check sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
          {params.row.status === 'Collected' && (
            <Tooltip title="Complete">
              <IconButton 
                size="small" 
                color="info"
                onClick={(e) => {
                  e.stopPropagation();
                  actionHandlers.onComplete(params.row);
                }}
              >
                <PlaylistAddCheck sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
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
      tooltip: 'Collection Analytics',
      onClick: () => alert('Collection analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Collection Settings',
      onClick: () => alert('Collection settings coming soon!'),
    },
  ];

  // Action handlers
  const handleCreateCollection = () => {
    console.log('Creating new stock collection:', newCollection);
    setShowNewCollectionDialog(false);
    alert(`Stock collection request created successfully! Collection No: SC-2024-${String(collectionData.length + 1).padStart(4, '0')}`);
  };

  // Export handlers
  const handleExportData = (format) => {
    console.log(`Exporting stock collection data in ${format} format`);
    setExportMenuAnchor(null);
    
    if (format === 'pdf') {
      alert('Stock collection data exported as PDF successfully!');
    } else if (format === 'excel') {
      alert('Stock collection data exported as Excel successfully!');
    } else if (format === 'csv') {
      alert('Stock collection data exported as CSV successfully!');
    }
  };

  const collectionSummary = {
    totalCollections: collectionData.length,
    pendingApproval: collectionData.filter(item => item.status === 'Requested').length,
    inProgress: collectionData.filter(item => item.status === 'In Progress').length,
    completed: collectionData.filter(item => item.status === 'Completed').length,
    totalValue: collectionData.reduce((sum, item) => sum + parseFloat(item.estimatedValue), 0),
    avgCompletionRate: collectionData.reduce((sum, item) => sum + (item.collectedQuantity / item.totalQuantity), 0) / collectionData.length * 100,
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
              Stock Collection Management
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Right-click table headers for column options
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowNewCollectionDialog(true)}
              sx={{ bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
            >
              New Collection
            </Button>
            <IconButton
              color="inherit"
              onClick={(e) => setExportMenuAnchor(e.currentTarget)}
            >
              <Download />
            </IconButton>
            <IconButton color="inherit" onClick={() => window.print()}>
              <Print />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3 }}>
        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Backup sx={{ color: 'primary.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {collectionSummary.totalCollections}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Collections
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Schedule sx={{ color: 'warning.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {collectionSummary.pendingApproval}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Pending Approval
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Assignment sx={{ color: 'info.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {collectionSummary.inProgress}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  In Progress
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircle sx={{ color: 'success.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {collectionSummary.completed}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Completed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <AttachMoney sx={{ color: 'success.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{collectionSummary.totalValue.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Value
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <TrendingUp sx={{ color: 'info.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {collectionSummary.avgCompletionRate.toFixed(1)}%
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Avg Completion
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Enhanced DataGrid with Header Right-Click */}
        <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
          {loading && <LinearProgress />}
          
          <EnhancedDataGrid
            rows={collectionData}
            columns={columns}
            loading={loading}
            checkboxSelection={true}
            onSelectionModelChange={setSelectionModel}
            onBulkAction={handleBulkAction}
            additionalToolbarActions={additionalToolbarActions}
            pageSize={25}
            pageSizeOptions={[10, 25, 50, 100]}
            density="standard"
            getRowId={(row) => row.id}
            onRowClick={(params) => console.log('Row clicked:', params.row.collectionNo)}
            onRowDoubleClick={(params) => handleViewCollection(params.row)}
            searchTerm={searchTerm}
            onSearchChange={(e) => setSearchTerm(e.target.value)}
          />
        </Paper>
      </Box>

      {/* Dialogs */}
      {/* New Collection Dialog */}
      <Dialog open={showNewCollectionDialog} onClose={() => setShowNewCollectionDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Stock Collection Request</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Collector Name"
                value={newCollection.collectorName}
                onChange={(e) => setNewCollection({...newCollection, collectorName: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Department</InputLabel>
                <Select
                  value={newCollection.department}
                  label="Department"
                  onChange={(e) => setNewCollection({...newCollection, department: e.target.value})}
                >
                  <MenuItem value="Production">Production</MenuItem>
                  <MenuItem value="Quality Control">Quality Control</MenuItem>
                  <MenuItem value="Packaging">Packaging</MenuItem>
                  <MenuItem value="Dispatch">Dispatch</MenuItem>
                  <MenuItem value="Sales">Sales</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Purpose</InputLabel>
                <Select
                  value={newCollection.purpose}
                  label="Purpose"
                  onChange={(e) => setNewCollection({...newCollection, purpose: e.target.value})}
                >
                  <MenuItem value="Production Order">Production Order</MenuItem>
                  <MenuItem value="Quality Check">Quality Check</MenuItem>
                  <MenuItem value="Sample Making">Sample Making</MenuItem>
                  <MenuItem value="Customer Demo">Customer Demo</MenuItem>
                  <MenuItem value="Return Process">Return Process</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={newCollection.priority}
                  label="Priority"
                  onChange={(e) => setNewCollection({...newCollection, priority: e.target.value})}
                >
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Request Date"
                value={newCollection.requestDate}
                onChange={(e) => setNewCollection({...newCollection, requestDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Expected Collection Date"
                value={newCollection.expectedCollectionDate}
                onChange={(e) => setNewCollection({...newCollection, expectedCollectionDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Warehouse Location</InputLabel>
                <Select
                  value={newCollection.warehouseLocation}
                  label="Warehouse Location"
                  onChange={(e) => setNewCollection({...newCollection, warehouseLocation: e.target.value})}
                >
                  <MenuItem value="A1">Warehouse A1</MenuItem>
                  <MenuItem value="B2">Warehouse B2</MenuItem>
                  <MenuItem value="C3">Warehouse C3</MenuItem>
                  <MenuItem value="D4">Warehouse D4</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newCollection.returnExpected}
                    onChange={(e) => setNewCollection({...newCollection, returnExpected: e.target.checked})}
                  />
                }
                label="Return Expected"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Notes"
                value={newCollection.notes}
                onChange={(e) => setNewCollection({...newCollection, notes: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewCollectionDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateCollection} variant="contained">
            Create Collection Request
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Collection Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Stock Collection Details</DialogTitle>
        <DialogContent>
          {selectedCollection && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Collection No"
                  value={selectedCollection.collectionNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Collector Name"
                  value={selectedCollection.collectorName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Department"
                  value={selectedCollection.department}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Purpose"
                  value={selectedCollection.purpose}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedCollection.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Total Quantity"
                  value={`${selectedCollection.collectedQuantity}/${selectedCollection.totalQuantity}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Estimated Value"
                  value={`₹${parseFloat(selectedCollection.estimatedValue).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Approved By"
                  value={selectedCollection.approvedBy}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Collection Details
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
          <ListItemText>Export as PDF</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleExportData('excel')}>
          <ListItemIcon><TableChart /></ListItemIcon>
          <ListItemText>Export as Excel</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleExportData('csv')}>
          <ListItemIcon><Description /></ListItemIcon>
          <ListItemText>Export as CSV</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
}