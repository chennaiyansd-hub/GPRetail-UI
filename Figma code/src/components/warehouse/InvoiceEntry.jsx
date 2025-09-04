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
  Receipt,
  AttachMoney,
  PaymentOutlined,
  Save,
  Email,
  Analytics,
  Settings,
  Share,
} from '@mui/icons-material';

import { generateInvoiceData } from './helpers/DataGenerators.js';
import { SAMPLE_ITEMS } from './constants/WarehouseConstants.js';
import { getInvoiceColumns } from './helpers/ColumnDefinitions.js';
import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

export function InvoiceEntry() {
  const [invoiceData, setInvoiceData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [showNewInvoiceDialog, setShowNewInvoiceDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectionModel, setSelectionModel] = useState([]);
  
  const [newInvoice, setNewInvoice] = useState({
    customerName: '',
    customerEmail: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    items: [...SAMPLE_ITEMS.invoice],
    notes: '',
    discountAmount: '0',
    taxRate: 18,
  });

  useEffect(() => {
    const data = generateInvoiceData();
    setInvoiceData(data);
  }, []);

  // Filter data based on search term and status filter
  const filteredData = invoiceData.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleCreateInvoice = () => {
    const subtotal = newInvoice.items.reduce((sum, item) => sum + item.total, 0);
    const discount = parseFloat(newInvoice.discountAmount) || 0;
    const taxAmount = ((subtotal - discount) * newInvoice.taxRate / 100);
    const total = subtotal - discount + taxAmount;
    
    console.log('Creating new invoice:', {
      ...newInvoice,
      subtotal,
      taxAmount,
      total
    });
    
    setShowNewInvoiceDialog(false);
    alert(`Invoice created successfully! Invoice No: INV-2024-${String(invoiceData.length + 1).padStart(4, '0')}`);
  };

  const handleViewInvoice = (invoice) => {
    console.log('✅ VIEW ACTION WORKING - Invoice:', invoice.invoiceNo);
    setSelectedInvoice(invoice);
    setShowViewDialog(true);
  };

  const handleEditInvoice = (invoice) => {
    console.log('✅ EDIT ACTION WORKING - Invoice:', invoice.invoiceNo);
    alert(`Opening editor for invoice ${invoice.invoiceNo}`);
  };

  const handlePrintInvoice = (invoice) => {
    console.log('✅ PRINT ACTION WORKING - Invoice:', invoice.invoiceNo);
    alert(`Sending invoice ${invoice.invoiceNo} to printer...`);
  };

  const handleSendInvoice = (invoice) => {
    console.log('✅ SEND ACTION WORKING - Invoice:', invoice.invoiceNo);
    alert(`Invoice ${invoice.invoiceNo} sent to ${invoice.customerEmail}`);
  };

  const handleDeleteInvoice = (invoice) => {
    console.log('✅ DELETE ACTION WORKING - Invoice:', invoice.invoiceNo);
    if (confirm(`Are you sure you want to delete invoice ${invoice.invoiceNo}?`)) {
      alert(`Invoice ${invoice.invoiceNo} has been deleted`);
    }
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    const actions = ['Mark as Paid', 'Send Reminder', 'Archive', 'Export Selected'];
    const action = prompt(`Choose action for ${selectedRows.length} selected invoices:\n${actions.join('\n')}`);
    if (action) {
      alert(`${action} applied to ${selectedRows.length} invoices`);
    }
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewInvoice,
    onEdit: handleEditInvoice,
    onPrint: handlePrintInvoice,
    onEmail: handleSendInvoice,
    onDelete: handleDeleteInvoice,
  };

  // Get columns with action handlers
  const columns = getInvoiceColumns(actionHandlers);

  // Additional toolbar actions
  const additionalToolbarActions = [
    {
      icon: <Analytics />,
      tooltip: 'Invoice Analytics',
      onClick: () => alert('Invoice analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Invoice Settings',
      onClick: () => alert('Invoice settings coming soon!'),
    },
  ];

  const calculateInvoiceTotals = () => {
    const subtotal = newInvoice.items.reduce((sum, item) => sum + item.total, 0);
    const discount = parseFloat(newInvoice.discountAmount) || 0;
    const taxAmount = ((subtotal - discount) * newInvoice.taxRate / 100);
    const total = subtotal - discount + taxAmount;
    
    return { subtotal, discount, taxAmount, total };
  };

  const invoiceSummary = {
    totalInvoices: filteredData.length,
    totalAmount: filteredData.reduce((sum, item) => sum + parseFloat(item.totalAmount), 0),
    paidAmount: filteredData.reduce((sum, item) => sum + parseFloat(item.paidAmount), 0),
    outstandingAmount: filteredData.reduce((sum, item) => sum + parseFloat(item.balanceAmount), 0),
    overdueInvoices: filteredData.filter(item => item.status === 'Overdue').length,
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
              Invoice Management
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Right-click table headers for column options
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowNewInvoiceDialog(true)}
              sx={{ bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
            >
              New Invoice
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
                  <Receipt sx={{ color: 'primary.main', mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {invoiceSummary.totalInvoices}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Invoices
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
                    ₹{invoiceSummary.totalAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Total Amount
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
                    ₹{invoiceSummary.paidAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Paid Amount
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
                    ₹{invoiceSummary.outstandingAmount.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Outstanding
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="All Invoices" />
            <Tab label="Draft Invoices" />
            <Tab label="Overdue Invoices" />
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
                    placeholder="Search invoices..."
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
                      <MenuItem value="Sent">Sent</MenuItem>
                      <MenuItem value="Viewed">Viewed</MenuItem>
                      <MenuItem value="Paid">Paid</MenuItem>
                      <MenuItem value="Overdue">Overdue</MenuItem>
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

            {/* Enhanced DataGrid with Header Right-Click */}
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
                onRowClick={(params) => console.log('Row clicked:', params.row.invoiceNo)}
                onRowDoubleClick={(params) => handleViewInvoice(params.row)}
              />
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Draft Invoices</Typography>
              <Typography variant="body2" color="text.secondary">
                You have {filteredData.filter(item => item.status === 'Draft').length} draft invoices that need to be completed.
              </Typography>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Overdue Invoices</Typography>
              <Typography variant="body2" color="text.secondary">
                You have {filteredData.filter(item => item.status === 'Overdue').length} overdue invoices requiring attention.
              </Typography>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>Invoice Analytics</Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Monthly Revenue Trend
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Revenue trend chart would be displayed here
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Payment Status Distribution
                      </Typography>
                      <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">
                          Payment status pie chart would be displayed here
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

      {/* New Invoice Dialog */}
      <Dialog open={showNewInvoiceDialog} onClose={() => setShowNewInvoiceDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Create New Invoice</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Customer Name"
                value={newInvoice.customerName}
                onChange={(e) => setNewInvoice({...newInvoice, customerName: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Customer Email"
                type="email"
                value={newInvoice.customerEmail}
                onChange={(e) => setNewInvoice({...newInvoice, customerEmail: e.target.value})}
                required
              />
            </Grid>
            
            {/* Invoice Items */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2 }}>Invoice Items</Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Item</TableCell>
                      <TableCell align="right">Quantity</TableCell>
                      <TableCell align="right">Unit Price</TableCell>
                      <TableCell align="right">Total</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {newInvoice.items.map((item, index) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell align="right">{item.quantity}</TableCell>
                        <TableCell align="right">₹{item.unitPrice}</TableCell>
                        <TableCell align="right">₹{item.total}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
            
            {/* Invoice Totals */}
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Notes"
                value={newInvoice.notes}
                onChange={(e) => setNewInvoice({...newInvoice, notes: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Invoice Summary</Typography>
                {(() => {
                  const { subtotal, discount, taxAmount, total } = calculateInvoiceTotals();
                  return (
                    <Stack spacing={1}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">Subtotal:</Typography>
                        <Typography variant="body2">₹{subtotal.toLocaleString()}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">Tax (18%):</Typography>
                        <Typography variant="body2">₹{taxAmount.toLocaleString()}</Typography>
                      </Box>
                      <Divider />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="h6">Total:</Typography>
                        <Typography variant="h6">₹{total.toLocaleString()}</Typography>
                      </Box>
                    </Stack>
                  );
                })()}
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewInvoiceDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateInvoice} variant="contained" startIcon={<Save />}>
            Create Invoice
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Invoice Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>View Invoice Details</DialogTitle>
        <DialogContent>
          {selectedInvoice && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Invoice No"
                  value={selectedInvoice.invoiceNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Customer Name"
                  value={selectedInvoice.customerName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Total Amount"
                  value={`₹${parseFloat(selectedInvoice.totalAmount).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedInvoice.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Invoice
          </Button>
          <Button variant="contained" startIcon={<Email />}>
            Send Invoice
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}