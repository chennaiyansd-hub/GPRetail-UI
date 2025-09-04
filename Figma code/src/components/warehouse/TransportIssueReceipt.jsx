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
  Tooltip,
  AppBar,
  Toolbar,
  LinearProgress,
  InputAdornment,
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
  LocalShipping,
  Receipt,
  Assignment,
  Inventory,
  TrendingUp,
  TrendingDown,
  Warning,
  CheckCircle,
  Visibility,
  Analytics,
  Description,
  PictureAsPdf,
  TableChart,
  QrCodeScanner,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for transport issue/receipt entries
const generateTransportData = () => {
  const documentTypes = ['Issue', 'Receipt', 'Transfer', 'Return'];
  const transportModes = ['Road', 'Rail', 'Air', 'Sea'];
  const carriers = ['BlueDart', 'DTDC', 'FedEx', 'India Post', 'Delhivery'];
  const statuses = ['Pending', 'In Transit', 'Delivered', 'Cancelled', 'Returned'];
  const origins = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'];
  const destinations = ['Pune', 'Gurgaon', 'Hyderabad', 'Kochi', 'Ahmedabad'];
  
  return Array.from({ length: 150 }, (_, index) => ({
    id: `TIR${String(index + 1).padStart(4, '0')}`,
    documentNo: `TIR-2024-${String(index + 1).padStart(4, '0')}`,
    documentType: documentTypes[Math.floor(Math.random() * documentTypes.length)],
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    carrier: carriers[Math.floor(Math.random() * carriers.length)],
    trackingNo: `TRK${String(Math.floor(Math.random() * 1000000)).padStart(8, '0')}`,
    origin: origins[Math.floor(Math.random() * origins.length)],
    destination: destinations[Math.floor(Math.random() * destinations.length)],
    transportMode: transportModes[Math.floor(Math.random() * transportModes.length)],
    vehicleNo: `MH${String(Math.floor(Math.random() * 100)).padStart(2, '0')}AB${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
    driverName: ['Rajesh Kumar', 'Suresh Patil', 'Amit Singh', 'Ravi Sharma'][Math.floor(Math.random() * 4)],
    driverPhone: `+91 ${String(Math.floor(Math.random() * 10000000000)).padStart(10, '0')}`,
    packageCount: Math.floor(Math.random() * 50) + 1,
    totalWeight: (Math.random() * 1000 + 10).toFixed(2),
    totalValue: (Math.random() * 100000 + 5000).toFixed(2),
    freight: (Math.random() * 5000 + 200).toFixed(2),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    expectedDelivery: new Date(Date.now() + Math.random() * 10 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    actualDelivery: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toLocaleDateString() : null,
    createdBy: ['Admin User', 'Transport Manager', 'Operator'][Math.floor(Math.random() * 3)],
    remarks: 'Handle with care',
    priority: ['Normal', 'High', 'Urgent'][Math.floor(Math.random() * 3)],
    insuranceValue: (Math.random() * 50000 + 1000).toFixed(2),
  }));
};

export function TransportIssueReceipt() {
  const [transportData, setTransportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedTransport, setSelectedTransport] = useState(null);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  
  const [newTransport, setNewTransport] = useState({
    documentType: 'Issue',
    carrier: '',
    origin: '',
    destination: '',
    transportMode: 'Road',
    packageCount: 1,
    totalWeight: '',
    totalValue: '',
    priority: 'Normal',
    remarks: '',
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateTransportData();
      setTransportData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'success';
      case 'In Transit': return 'info';
      case 'Pending': return 'warning';
      case 'Cancelled': return 'error';
      case 'Returned': return 'secondary';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Urgent': return 'error';
      case 'High': return 'warning';
      case 'Normal': return 'success';
      default: return 'default';
    }
  };

  // Enhanced Action Handlers
  const handleViewTransport = (transport) => {
    console.log('✅ VIEW ACTION WORKING - Transport:', transport.documentNo);
    setSelectedTransport(transport);
    setShowViewDialog(true);
  };

  const handleEditTransport = (transport) => {
    console.log('✅ EDIT ACTION WORKING - Transport:', transport.documentNo);
    setNewTransport({
      documentType: transport.documentType,
      carrier: transport.carrier,
      origin: transport.origin,
      destination: transport.destination,
      transportMode: transport.transportMode,
      packageCount: transport.packageCount,
      totalWeight: transport.totalWeight,
      totalValue: transport.totalValue,
      priority: transport.priority,
      remarks: transport.remarks,
    });
    setShowNewDialog(true);
  };

  const handleDeleteTransport = (transport) => {
    console.log('✅ DELETE ACTION WORKING - Transport:', transport.documentNo);
    if (window.confirm(`Are you sure you want to delete transport document ${transport.documentNo}?`)) {
      alert(`Transport document ${transport.documentNo} has been deleted`);
    }
  };

  const handleTrackTransport = (transport) => {
    console.log('✅ TRACK ACTION WORKING - Transport:', transport.trackingNo);
    alert(`Tracking details for ${transport.trackingNo}:\n\nStatus: ${transport.status}\nCurrent Location: ${transport.origin}\nExpected Delivery: ${transport.expectedDelivery}`);
  };

  const handlePrintTransport = (transport) => {
    console.log('✅ PRINT ACTION WORKING - Transport:', transport.documentNo);
    alert(`Sending transport document ${transport.documentNo} to printer...`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected transport entries`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewTransport,
    onEdit: handleEditTransport,
    onTrack: handleTrackTransport,
    onPrint: handlePrintTransport,
    onDelete: handleDeleteTransport,
  };

  // Column definitions for transport data
  const columns = [
    {
      field: 'documentNo',
      headerName: 'Document No',
      width: 140,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'documentType',
      headerName: 'Type',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={params.value === 'Issue' ? 'warning' : params.value === 'Receipt' ? 'success' : 'info'}
        />
      ),
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 120,
      type: 'date',
    },
    {
      field: 'carrier',
      headerName: 'Carrier',
      width: 120,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocalShipping sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      ),
    },
    {
      field: 'trackingNo',
      headerName: 'Tracking No',
      width: 140,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'route',
      headerName: 'Route',
      width: 180,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.row.origin} → {params.row.destination}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.transportMode}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'vehicleNo',
      headerName: 'Vehicle No',
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'driverName',
      headerName: 'Driver',
      width: 140,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.driverPhone}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'packageCount',
      headerName: 'Packages',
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
      field: 'totalWeight',
      headerName: 'Weight (kg)',
      width: 120,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {parseFloat(params.value).toFixed(2)}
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
      field: 'freight',
      headerName: 'Freight',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'warning.main' }}>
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
        />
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
      field: 'expectedDelivery',
      headerName: 'Expected Delivery',
      width: 140,
      type: 'date',
    },
    {
      field: 'createdBy',
      headerName: 'Created By',
      width: 130,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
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
          <Tooltip title="Track">
            <IconButton 
              size="small" 
              color="info"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onTrack(params.row);
              }}
            >
              <LocalShipping sx={{ fontSize: 16 }} />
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
      tooltip: 'Transport Analytics',
      onClick: () => alert('Transport analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Transport Settings',
      onClick: () => alert('Transport settings coming soon!'),
    },
  ];

  // Action handlers
  const handleCreateTransport = () => {
    console.log('Creating new transport:', newTransport);
    setShowNewDialog(false);
    alert(`New transport document created successfully!`);
  };

  // Export handlers
  const handleExportData = (format) => {
    console.log(`Exporting transport data in ${format} format`);
    setExportMenuAnchor(null);
    
    if (format === 'pdf') {
      alert('PDF report generated successfully!');
    } else if (format === 'excel') {
      alert('Excel file exported successfully!');
    } else if (format === 'csv') {
      alert('CSV file exported successfully!');
    }
  };

  const transportSummary = {
    totalDocuments: transportData.length,
    inTransit: transportData.filter(item => item.status === 'In Transit').length,
    delivered: transportData.filter(item => item.status === 'Delivered').length,
    pending: transportData.filter(item => item.status === 'Pending').length,
    totalValue: transportData.reduce((sum, item) => sum + parseFloat(item.totalValue), 0),
    totalFreight: transportData.reduce((sum, item) => sum + parseFloat(item.freight), 0),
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
              Transport Issue & Receipt Entry
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Right-click table headers for column options
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowNewDialog(true)}
              sx={{ bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
            >
              New Document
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
                  <Assignment sx={{ color: 'primary.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transportSummary.totalDocuments}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Documents
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <LocalShipping sx={{ color: 'info.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transportSummary.inTransit}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  In Transit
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
                    {transportSummary.delivered}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Delivered
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Warning sx={{ color: 'warning.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transportSummary.pending}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Pending
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <TrendingUp sx={{ color: 'success.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{transportSummary.totalValue.toLocaleString()}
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
                  <Receipt sx={{ color: 'warning.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{transportSummary.totalFreight.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Freight
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Enhanced DataGrid with Header Right-Click */}
        <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
          {loading && <LinearProgress />}
          
          <EnhancedDataGrid
            rows={transportData}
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
            onRowClick={(params) => console.log('Row clicked:', params.row.documentNo)}
            onRowDoubleClick={(params) => handleViewTransport(params.row)}
          />
        </Paper>
      </Box>

      {/* Dialogs */}
      {/* New Transport Dialog */}
      <Dialog open={showNewDialog} onClose={() => setShowNewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Transport Document</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Document Type</InputLabel>
                <Select
                  value={newTransport.documentType}
                  label="Document Type"
                  onChange={(e) => setNewTransport({...newTransport, documentType: e.target.value})}
                >
                  <MenuItem value="Issue">Issue</MenuItem>
                  <MenuItem value="Receipt">Receipt</MenuItem>
                  <MenuItem value="Transfer">Transfer</MenuItem>
                  <MenuItem value="Return">Return</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Carrier"
                value={newTransport.carrier}
                onChange={(e) => setNewTransport({...newTransport, carrier: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Origin"
                value={newTransport.origin}
                onChange={(e) => setNewTransport({...newTransport, origin: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Destination"
                value={newTransport.destination}
                onChange={(e) => setNewTransport({...newTransport, destination: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Transport Mode</InputLabel>
                <Select
                  value={newTransport.transportMode}
                  label="Transport Mode"
                  onChange={(e) => setNewTransport({...newTransport, transportMode: e.target.value})}
                >
                  <MenuItem value="Road">Road</MenuItem>
                  <MenuItem value="Rail">Rail</MenuItem>
                  <MenuItem value="Air">Air</MenuItem>
                  <MenuItem value="Sea">Sea</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={newTransport.priority}
                  label="Priority"
                  onChange={(e) => setNewTransport({...newTransport, priority: e.target.value})}
                >
                  <MenuItem value="Normal">Normal</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Urgent">Urgent</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Package Count"
                value={newTransport.packageCount}
                onChange={(e) => setNewTransport({...newTransport, packageCount: parseInt(e.target.value)})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Total Weight (kg)"
                value={newTransport.totalWeight}
                onChange={(e) => setNewTransport({...newTransport, totalWeight: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Remarks"
                value={newTransport.remarks}
                onChange={(e) => setNewTransport({...newTransport, remarks: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateTransport} variant="contained">
            Create Document
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Transport Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Transport Document Details</DialogTitle>
        <DialogContent>
          {selectedTransport && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Document No"
                  value={selectedTransport.documentNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Document Type"
                  value={selectedTransport.documentType}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Carrier"
                  value={selectedTransport.carrier}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Tracking No"
                  value={selectedTransport.trackingNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Origin"
                  value={selectedTransport.origin}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Destination"
                  value={selectedTransport.destination}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedTransport.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Total Value"
                  value={`₹${parseFloat(selectedTransport.totalValue).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Document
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