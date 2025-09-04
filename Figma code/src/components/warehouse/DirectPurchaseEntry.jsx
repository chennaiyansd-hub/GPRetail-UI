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
  AppBar,
  Toolbar,
  Autocomplete,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
  Print,
  Refresh,
  Check,
  ShoppingCart,
  AttachMoney,
  PaymentOutlined,
  Save,
  Email,
  Analytics,
  Settings,
  Share,
} from '@mui/icons-material';

import { generatePurchaseData } from './helpers/DataGenerators.js';
import { SUPPLIERS, SAMPLE_ITEMS, PAYMENT_TERMS } from './constants/WarehouseConstants.js';
import { getPurchaseColumns } from './helpers/ColumnDefinitions.js';
import { EnhancedDataGrid, exportUtils } from './components/EnhancedDataGrid.jsx';

export function DirectPurchaseEntry() {
  const [purchaseData, setPurchaseData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [showNewPurchaseDialog, setShowNewPurchaseDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState(null);
  const [selectionModel, setSelectionModel] = useState([]);
  
  const [newPurchase, setNewPurchase] = useState({
    supplierName: '',
    supplierContact: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    items: [...SAMPLE_ITEMS.purchase],
    notes: '',
    discountAmount: '0',
    taxRate: 18,
    deliveryLocation: 'Main Warehouse',
    paymentTerms: '30 Days',
  });

  useEffect(() => {
    const data = generatePurchaseData();
    setPurchaseData(data);
  }, []);

  // Filter data based on search term and status filter
  const filteredData = purchaseData.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.purchaseNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleCreatePurchase = () => {
    const subtotal = newPurchase.items.reduce((sum, item) => sum + item.total, 0);
    const discount = parseFloat(newPurchase.discountAmount) || 0;
    const taxAmount = ((subtotal - discount) * newPurchase.taxRate / 100);
    const total = subtotal - discount + taxAmount;
    
    console.log('Creating new purchase order:', {
      ...newPurchase,
      subtotal,
      taxAmount,
      total
    });
    
    setShowNewPurchaseDialog(false);
    alert(`Purchase order created successfully! PO No: PO-2024-${String(purchaseData.length + 1).padStart(4, '0')}`);
  };

  const handleViewPurchase = (purchase) => {
    console.log('✅ VIEW ACTION WORKING - Purchase:', purchase.purchaseNo);
    setSelectedPurchase(purchase);
    setShowViewDialog(true);
  };

  const handleEditPurchase = (purchase) => {
    console.log('✅ EDIT ACTION WORKING - Purchase:', purchase.purchaseNo);
    alert(`Opening editor for purchase order ${purchase.purchaseNo}`);
  };

  const handlePrintPurchase = (purchase) => {
    console.log('✅ PRINT ACTION WORKING - Purchase:', purchase.purchaseNo);
    alert(`Sending purchase order ${purchase.purchaseNo} to printer...`);
  };

  const handleSendPurchase = (purchase) => {
    console.log('✅ SEND ACTION WORKING - Purchase:', purchase.purchaseNo);
    alert(`Purchase order ${purchase.purchaseNo} sent to supplier`);
  };

  const handleDeletePurchase = (purchase) => {
    console.log('✅ DELETE ACTION WORKING - Purchase:', purchase.purchaseNo);
    if (confirm(`Are you sure you want to delete purchase order ${purchase.purchaseNo}?`)) {
      alert(`Purchase order ${purchase.purchaseNo} has been deleted`);
    }
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    const actions = ['Mark as Received', 'Send to Supplier', 'Archive', 'Export Selected'];
    const action = prompt(`Choose action for ${selectedRows.length} selected purchase orders:\n${actions.join('\n')}`);
    if (action) {
      alert(`${action} applied to ${selectedRows.length} purchase orders`);
    }
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewPurchase,
    onEdit: handleEditPurchase,
    onPrint: handlePrintPurchase,
    onEmail: handleSendPurchase,
    onDelete: handleDeletePurchase,
  };

  // Get columns with action handlers
  const columns = getPurchaseColumns(actionHandlers);

  // Additional toolbar actions
  const additionalToolbarActions = [
    {
      icon: <Analytics />,
      tooltip: 'Purchase Analytics',
      onClick: () => alert('Purchase analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Purchase Settings',
      onClick: () => alert('Purchase settings coming soon!'),
    },
  ];

  const calculatePurchaseTotals = () => {
    const subtotal = newPurchase.items.reduce((sum, item) => sum + item.total, 0);
    const discount = parseFloat(newPurchase.discountAmount) || 0;
    const taxAmount = ((subtotal - discount) * newPurchase.taxRate / 100);
    const total = subtotal - discount + taxAmount;
    
    return { subtotal, discount, taxAmount, total };
  };

  const purchaseSummary = {
    totalPurchases: filteredData.length,
    totalAmount: filteredData.reduce((sum, item) => sum + parseFloat(item.totalAmount), 0),
    paidAmount: filteredData.reduce((sum, item) => sum + parseFloat(item.paidAmount), 0),
    pendingAmount: filteredData.reduce((sum, item) => sum + parseFloat(item.balanceAmount), 0),
    receivedOrders: filteredData.filter(item => item.status === 'Received').length,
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
              Direct Purchase Entry
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Right-click table headers for column options
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowNewPurchaseDialog(true)}
              sx={{ bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
            >
              New Purchase
            </Button>
            <IconButton color="inherit" onClick={() => window.print()}>
              <Print />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3 }}>
        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <ShoppingCart sx={{ color: 'primary.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {purchaseSummary.totalPurchases}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Purchase Orders
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <AttachMoney sx={{ color: 'success.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{purchaseSummary.totalAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Purchase Value
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Check sx={{ color: 'info.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {purchaseSummary.receivedOrders}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Received Orders
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <PaymentOutlined sx={{ color: 'warning.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{purchaseSummary.pendingAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Pending Payment
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="All Purchases" />
            <Tab label="Pending Orders" />
            <Tab label="Received Orders" />
            <Tab label="Analytics" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {/* Search and Filters */}
            <Box sx={{ p: 3, pb: 0 }}>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search purchase orders..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: <Search sx={{ color: 'action.active', mr: 1 }} />,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={statusFilter}
                      label="Status"
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <MenuItem value="all">All Status</MenuItem>
                      <MenuItem value="Draft">Draft</MenuItem>
                      <MenuItem value="Ordered">Ordered</MenuItem>
                      <MenuItem value="Received">Received</MenuItem>
                      <MenuItem value="Partially Received">Partially Received</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={5}>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="outlined"
                      startIcon={<Refresh />}
                      onClick={() => window.location.reload()}
                    >
                      Refresh
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<FilterList />}
                    >
                      More Filters
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            </Box>

            {/* MUI X DataGrid */}
            <Box sx={{ px: 3 }}>
              <EnhancedDataGrid
                rows={filteredData}
                columns={columns}
                loading={false}
                checkboxSelection={true}
                onSelectionModelChange={setSelectionModel}
                onBulkAction={handleBulkAction}
                additionalToolbarActions={additionalToolbarActions}
                pageSize={25}
                pageSizeOptions={[10, 25, 50, 100]}
                getRowId={(row) => row.id}
                onRowClick={(params) => console.log('Row clicked:', params.row.purchaseNo)}
                onRowDoubleClick={(params) => handleViewPurchase(params.row)}
              />
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Pending Purchase Orders</Typography>
              <Typography variant="body2" color="text.secondary">
                You have {filteredData.filter(item => item.status === 'Ordered').length} pending purchase orders awaiting delivery.
              </Typography>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Received Purchase Orders</Typography>
              <Typography variant="body2" color="text.secondary">
                {filteredData.filter(item => item.status === 'Received').length} purchase orders have been successfully received.
              </Typography>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Purchase Analytics</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Monthly Purchase Trend
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Purchase trend chart would be displayed here
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Supplier Distribution
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Supplier distribution chart would be displayed here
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

      {/* New Purchase Dialog */}
      <Dialog open={showNewPurchaseDialog} onClose={() => setShowNewPurchaseDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Create New Purchase Order</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Autocomplete
                options={SUPPLIERS}
                value={newPurchase.supplierName}
                onChange={(e, newValue) => setNewPurchase({...newPurchase, supplierName: newValue || ''})}
                renderInput={(params) => (
                  <TextField {...params} label="Supplier Name" required />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Supplier Contact"
                value={newPurchase.supplierContact}
                onChange={(e) => setNewPurchase({...newPurchase, supplierContact: e.target.value})}
                required
              />
            </Grid>
            
            {/* Purchase Items */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2 }}>Purchase Items</Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Item</TableCell>
                      <TableCell align="right">Quantity</TableCell>
                      <TableCell>Unit</TableCell>
                      <TableCell align="right">Unit Price</TableCell>
                      <TableCell align="right">Total</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {newPurchase.items.map((item, index) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell align="right">{item.quantity}</TableCell>
                        <TableCell>{item.unit}</TableCell>
                        <TableCell align="right">₹{item.unitPrice}</TableCell>
                        <TableCell align="right">₹{item.total}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewPurchaseDialog(false)}>Cancel</Button>
          <Button onClick={handleCreatePurchase} variant="contained" startIcon={<Save />}>
            Create Purchase Order
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Purchase Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>View Purchase Order Details</DialogTitle>
        <DialogContent>
          {selectedPurchase && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Purchase No"
                  value={selectedPurchase.purchaseNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Supplier Name"
                  value={selectedPurchase.supplierName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Total Amount"
                  value={`₹${parseFloat(selectedPurchase.totalAmount).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedPurchase.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Purchase Order
          </Button>
          <Button variant="contained" startIcon={<Email />}>
            Send to Supplier
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}