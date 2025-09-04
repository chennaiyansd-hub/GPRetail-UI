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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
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
  Stepper,
  Step,
  StepLabel,
  Alert,
  List,
  ListItem,
  ListItemText,
  Avatar,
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
  Send,
  CallReceived,
  LocalShipping,
  Inventory,
  SwapHoriz,
  CheckCircle,
  Cancel,
  Pending,
  PlayArrow,
  PictureAsPdf,
  TableChart,
  Description,
  QrCodeScanner,
  LocationOn,
  Business,
  Assignment,
  Schedule,
  TrendingUp,
  Warning,
  Info,
  Visibility,
} from '@mui/icons-material';

// Using EnhancedDataGrid component instead of MUI X DataGrid to avoid build errors
import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for stock transfers
const generateTransferData = () => {
  const products = ['BABA SUIT', 'DESIGNER SUIT', 'COTTON SUIT', 'SILK SAREE', 'DESIGNER LEHENGA'];
  const locations = ['Main Warehouse', 'Store A1', 'Store B2', 'Display Center', 'Outlet C1'];
  const statuses = ['Draft', 'Pending Approval', 'Approved', 'In Transit', 'Received', 'Cancelled'];
  
  return Array.from({ length: 100 }, (_, index) => ({
    id: `STR${String(index + 1).padStart(4, '0')}`,
    transferNo: `TRF${String(index + 1).padStart(4, '0')}`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    fromLocation: locations[Math.floor(Math.random() * locations.length)],
    toLocation: locations[Math.floor(Math.random() * locations.length)],
    productName: products[Math.floor(Math.random() * products.length)],
    productCode: `PRD${String(index + 1).padStart(3, '0')}`,
    quantity: Math.floor(Math.random() * 50) + 1,
    unitPrice: (Math.random() * 2000 + 500).toFixed(2),
    totalValue: 0,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    requestedBy: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'][Math.floor(Math.random() * 4)],
    approvedBy: Math.random() > 0.5 ? ['Manager A', 'Manager B'][Math.floor(Math.random() * 2)] : null,
    transferredBy: Math.random() > 0.3 ? ['Operator X', 'Operator Y'][Math.floor(Math.random() * 2)] : null,
    receivedBy: Math.random() > 0.4 ? ['Staff A', 'Staff B'][Math.floor(Math.random() * 2)] : null,
    createdDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    dueDate: new Date(Date.now() + Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    completedDate: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000).toLocaleDateString() : null,
    priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
    notes: 'Stock transfer for inventory rebalancing',
  })).map(item => {
    item.totalValue = (item.quantity * parseFloat(item.unitPrice)).toFixed(2);
    return item;
  });
};

const transferSteps = ['Request Created', 'Pending Approval', 'Approved', 'In Transit', 'Received'];

export function StockTransfers() {
  const [transferData, setTransferData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [showNewTransferDialog, setShowNewTransferDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);
  const [settingsDialog, setSettingsDialog] = useState(false);
  
  const [newTransfer, setNewTransfer] = useState({
    fromLocation: '',
    toLocation: '',
    productCode: '',
    quantity: '',
    priority: 'Medium',
    notes: '',
    requestedDate: new Date().toISOString().split('T')[0],
  });

  const [transferSettings, setTransferSettings] = useState({
    requireApproval: true,
    autoAssignTransferNo: true,
    enablePriorityManagement: true,
    trackTransitTime: true,
    enableBarcodeTracking: true,
    notifyOnStatusChange: true,
    maxQuantityPerTransfer: 1000,
  });

  useEffect(() => {
    const data = generateTransferData();
    setTransferData(data);
    setFilteredData(data);
  }, []);

  useEffect(() => {
    let filtered = transferData.filter(item => {
      const matchesSearch = item.transferNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.fromLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.toLocation.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesLocation = locationFilter === 'all' || 
                             item.fromLocation === locationFilter || 
                             item.toLocation === locationFilter;
      const matchesPriority = priorityFilter === 'all' || item.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesLocation && matchesPriority;
    });
    
    setFilteredData(filtered);
    setPage(0);
  }, [searchTerm, statusFilter, locationFilter, priorityFilter, transferData]);

  const handleExportData = (format) => {
    console.log(`Exporting stock transfer data in ${format} format`);
    setExportMenuAnchor(null);
    
    if (format === 'pdf') {
      alert('Stock Transfer report exported as PDF successfully!');
    } else if (format === 'excel') {
      alert('Stock Transfer data exported as Excel successfully!');
    } else if (format === 'csv') {
      alert('Stock Transfer data exported as CSV successfully!');
    }
  };

  const handleCreateTransfer = () => {
    console.log('Creating new stock transfer:', newTransfer);
    setShowNewTransferDialog(false);
    alert(`Stock transfer request created successfully! Transfer No: TRF${String(transferData.length + 1).padStart(4, '0')}`);
    setNewTransfer({
      fromLocation: '',
      toLocation: '',
      productCode: '',
      quantity: '',
      priority: 'Medium',
      notes: '',
      requestedDate: new Date().toISOString().split('T')[0],
    });
  };

  const handleStatusChange = (transferId, newStatus) => {
    setTransferData(prev => 
      prev.map(item => 
        item.id === transferId 
          ? { ...item, status: newStatus }
          : item
      )
    );
    alert(`Transfer ${transferId} status updated to: ${newStatus}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Draft': return 'default';
      case 'Pending Approval': return 'warning';
      case 'Approved': return 'info';
      case 'In Transit': return 'primary';
      case 'Received': return 'success';
      case 'Cancelled': return 'error';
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

  const getActiveStep = (status) => {
    switch (status) {
      case 'Draft': return 0;
      case 'Pending Approval': return 1;
      case 'Approved': return 2;
      case 'In Transit': return 3;
      case 'Received': return 4;
      default: return 0;
    }
  };

  const transferSummary = {
    totalTransfers: filteredData.length,
    pending: filteredData.filter(item => item.status === 'Pending Approval').length,
    inTransit: filteredData.filter(item => item.status === 'In Transit').length,
    completed: filteredData.filter(item => item.status === 'Received').length,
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
              Stock Transfers Management
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Manage inventory transfers between locations
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowNewTransferDialog(true)}
              sx={{ bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
            >
              New Transfer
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
            <IconButton color="inherit" onClick={() => setSettingsDialog(true)}>
              <Settings />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3 }}>
        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <SwapHoriz sx={{ color: 'primary.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transferSummary.totalTransfers}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Transfers
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Pending sx={{ color: 'warning.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transferSummary.pending}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Pending Approval
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <LocalShipping sx={{ color: 'info.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transferSummary.inTransit}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  In Transit
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircle sx={{ color: 'success.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transferSummary.completed}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Completed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <TrendingUp sx={{ color: 'primary.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{transferSummary.totalValue.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Value
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="All Transfers" />
            <Tab label="Pending Actions" />
            <Tab label="Transfer Timeline" />
            <Tab label="Analytics" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {/* Search and Filters */}
            <Box sx={{ p: 3, pb: 0 }}>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search transfers..."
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
                      <MenuItem value="Draft">Draft</MenuItem>
                      <MenuItem value="Pending Approval">Pending Approval</MenuItem>
                      <MenuItem value="Approved">Approved</MenuItem>
                      <MenuItem value="In Transit">In Transit</MenuItem>
                      <MenuItem value="Received">Received</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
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
                      <MenuItem value="Main Warehouse">Main Warehouse</MenuItem>
                      <MenuItem value="Store A1">Store A1</MenuItem>
                      <MenuItem value="Store B2">Store B2</MenuItem>
                      <MenuItem value="Display Center">Display Center</MenuItem>
                      <MenuItem value="Outlet C1">Outlet C1</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <InputLabel>Priority</InputLabel>
                    <Select
                      value={priorityFilter}
                      label="Priority"
                      onChange={(e) => setPriorityFilter(e.target.value)}
                    >
                      <MenuItem value="all">All Priorities</MenuItem>
                      <MenuItem value="High">High</MenuItem>
                      <MenuItem value="Medium">Medium</MenuItem>
                      <MenuItem value="Low">Low</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="outlined"
                      startIcon={<QrCodeScanner />}
                      onClick={() => alert('Barcode scanner activated')}
                    >
                      Scan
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

            {/* Data Table */}
            <TableContainer>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Transfer No</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Product</TableCell>
                    <TableCell>From Location</TableCell>
                    <TableCell>To Location</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                    <TableCell align="right">Unit Price</TableCell>
                    <TableCell align="right">Total Value</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Requested By</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {row.transferNo}
                          </Typography>
                        </TableCell>
                        <TableCell>{row.date}</TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {row.productName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {row.productCode}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={<LocationOn />}
                            label={row.fromLocation}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={<LocationOn />}
                            label={row.toLocation}
                            size="small"
                            color="primary"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="right">{row.quantity}</TableCell>
                        <TableCell align="right">₹{row.unitPrice}</TableCell>
                        <TableCell align="right">₹{parseFloat(row.totalValue).toLocaleString()}</TableCell>
                        <TableCell>
                          <Chip
                            label={row.priority}
                            color={getPriorityColor(row.priority)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={row.status}
                            color={getStatusColor(row.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{row.requestedBy}</TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="View Details">
                              <IconButton 
                                size="small" 
                                color="primary"
                                onClick={() => {
                                  setSelectedTransfer(row);
                                  setShowDetailsDialog(true);
                                }}
                              >
                                <Info sx={{ fontSize: 16 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Edit">
                              <IconButton size="small" color="primary">
                                <Edit sx={{ fontSize: 16 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="More Actions">
                              <IconButton size="small">
                                <MoreVert sx={{ fontSize: 16 }} />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[10, 25, 50, 100]}
              component="div"
              count={filteredData.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={(e, newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(parseInt(e.target.value, 10));
                setPage(0);
              }}
            />
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Pending Actions</Typography>
              <Grid container spacing={3}>
                {filteredData
                  .filter(item => ['Pending Approval', 'In Transit'].includes(item.status))
                  .slice(0, 6)
                  .map((transfer) => (
                    <Grid item xs={12} md={6} key={transfer.id}>
                      <Card>
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                            <Typography variant="h6">{transfer.transferNo}</Typography>
                            <Chip
                              label={transfer.status}
                              color={getStatusColor(transfer.status)}
                              size="small"
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {transfer.productName} - Qty: {transfer.quantity}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {transfer.fromLocation} → {transfer.toLocation}
                          </Typography>
                          <Stack direction="row" spacing={1}>
                            {transfer.status === 'Pending Approval' && (
                              <>
                                <Button 
                                  size="small" 
                                  variant="contained" 
                                  color="success"
                                  onClick={() => handleStatusChange(transfer.id, 'Approved')}
                                >
                                  Approve
                                </Button>
                                <Button 
                                  size="small" 
                                  variant="outlined" 
                                  color="error"
                                  onClick={() => handleStatusChange(transfer.id, 'Cancelled')}
                                >
                                  Reject
                                </Button>
                              </>
                            )}
                            {transfer.status === 'In Transit' && (
                              <Button 
                                size="small" 
                                variant="contained"
                                onClick={() => handleStatusChange(transfer.id, 'Received')}
                              >
                                Mark Received
                              </Button>
                            )}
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
              <Typography variant="h6" sx={{ mb: 3 }}>Transfer Timeline</Typography>
              
              {/* Custom Timeline using List and Cards */}
              <List sx={{ width: '100%', maxWidth: 800, bgcolor: 'background.paper' }}>
                {filteredData.slice(0, 5).map((transfer, index) => (
                  <ListItem key={transfer.id} alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', width: '100%', gap: 2 }}>
                      {/* Timeline dot */}
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 60 }}>
                        <Avatar 
                          sx={{ 
                            width: 40, 
                            height: 40, 
                            bgcolor: `${getStatusColor(transfer.status)}.main`,
                            mb: 1
                          }}
                        >
                          <SwapHoriz />
                        </Avatar>
                        <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
                          {transfer.date}
                        </Typography>
                        {/* Connector line */}
                        {index < 4 && (
                          <Box 
                            sx={{ 
                              width: 2, 
                              height: 40, 
                              bgcolor: 'divider', 
                              mt: 1 
                            }} 
                          />
                        )}
                      </Box>
                      
                      {/* Timeline content */}
                      <Card sx={{ flex: 1, boxShadow: 1 }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                            <Typography variant="h6" component="span" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                              {transfer.transferNo}
                            </Typography>
                            <Chip
                              label={transfer.status}
                              color={getStatusColor(transfer.status)}
                              size="small"
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {transfer.productName} - Qty: {transfer.quantity}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            <LocationOn sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'middle' }} />
                            {transfer.fromLocation} → {transfer.toLocation}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                            Requested by: {transfer.requestedBy}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Transfer Analytics</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Transfer Volume by Location
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Transfer volume chart would be displayed here
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Status Distribution
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Status distribution chart would be displayed here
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

      {/* New Transfer Dialog */}
      <Dialog open={showNewTransferDialog} onClose={() => setShowNewTransferDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Stock Transfer</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>From Location</InputLabel>
                <Select
                  value={newTransfer.fromLocation}
                  label="From Location"
                  onChange={(e) => setNewTransfer({...newTransfer, fromLocation: e.target.value})}
                >
                  <MenuItem value="Main Warehouse">Main Warehouse</MenuItem>
                  <MenuItem value="Store A1">Store A1</MenuItem>
                  <MenuItem value="Store B2">Store B2</MenuItem>
                  <MenuItem value="Display Center">Display Center</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>To Location</InputLabel>
                <Select
                  value={newTransfer.toLocation}
                  label="To Location"
                  onChange={(e) => setNewTransfer({...newTransfer, toLocation: e.target.value})}
                >
                  <MenuItem value="Main Warehouse">Main Warehouse</MenuItem>
                  <MenuItem value="Store A1">Store A1</MenuItem>
                  <MenuItem value="Store B2">Store B2</MenuItem>
                  <MenuItem value="Display Center">Display Center</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Product Code"
                value={newTransfer.productCode}
                onChange={(e) => setNewTransfer({...newTransfer, productCode: e.target.value})}
                placeholder="Enter or scan product code"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Quantity"
                value={newTransfer.quantity}
                onChange={(e) => setNewTransfer({...newTransfer, quantity: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={newTransfer.priority}
                  label="Priority"
                  onChange={(e) => setNewTransfer({...newTransfer, priority: e.target.value})}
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
                label="Requested Date"
                value={newTransfer.requestedDate}
                onChange={(e) => setNewTransfer({...newTransfer, requestedDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Notes"
                value={newTransfer.notes}
                onChange={(e) => setNewTransfer({...newTransfer, notes: e.target.value})}
                placeholder="Additional notes or instructions"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewTransferDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateTransfer} variant="contained">
            Create Transfer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Transfer Details Dialog */}
      <Dialog open={showDetailsDialog} onClose={() => setShowDetailsDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          Transfer Details - {selectedTransfer?.transferNo}
        </DialogTitle>
        <DialogContent>
          {selectedTransfer && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={8}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Transfer Information</Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">Transfer No:</Typography>
                        <Typography variant="body1">{selectedTransfer.transferNo}</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">Date:</Typography>
                        <Typography variant="body1">{selectedTransfer.date}</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">Product:</Typography>
                        <Typography variant="body1">{selectedTransfer.productName}</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">Quantity:</Typography>
                        <Typography variant="body1">{selectedTransfer.quantity}</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">From Location:</Typography>
                        <Typography variant="body1">{selectedTransfer.fromLocation}</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">To Location:</Typography>
                        <Typography variant="body1">{selectedTransfer.toLocation}</Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Status Progress</Typography>
                    <Stepper activeStep={getActiveStep(selectedTransfer.status)} orientation="vertical">
                      {transferSteps.map((label, index) => (
                        <Step key={label}>
                          <StepLabel>{label}</StepLabel>
                        </Step>
                      ))}
                    </Stepper>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDetailsDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={settingsDialog} onClose={() => setSettingsDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Transfer Settings</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={transferSettings.requireApproval}
                  onChange={(e) => setTransferSettings({...transferSettings, requireApproval: e.target.checked})}
                />
              }
              label="Require approval for transfers"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={transferSettings.autoAssignTransferNo}
                  onChange={(e) => setTransferSettings({...transferSettings, autoAssignTransferNo: e.target.checked})}
                />
              }
              label="Auto-assign transfer numbers"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={transferSettings.enablePriorityManagement}
                  onChange={(e) => setTransferSettings({...transferSettings, enablePriorityManagement: e.target.checked})}
                />
              }
              label="Enable priority management"
            />
            <TextField
              fullWidth
              type="number"
              label="Max quantity per transfer"
              value={transferSettings.maxQuantityPerTransfer}
              onChange={(e) => setTransferSettings({...transferSettings, maxQuantityPerTransfer: e.target.value})}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSettingsDialog(false)}>Cancel</Button>
          <Button onClick={() => {
            setSettingsDialog(false);
            alert('Settings saved successfully!');
          }} variant="contained">
            Save Settings
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}