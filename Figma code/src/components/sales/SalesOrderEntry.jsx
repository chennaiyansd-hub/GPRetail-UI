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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Autocomplete,
  Chip,
  Stack,
  Divider,
  Paper,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Save as SaveIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  Person as PersonIcon,
  Inventory as InventoryIcon,
  Receipt as ReceiptIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data
const customers = [
  { id: 1, name: 'Textile Mills Ltd', code: 'TML001', email: 'contact@textilemills.com' },
  { id: 2, name: 'Fashion House', code: 'FH002', email: 'orders@fashionhouse.com' },
  { id: 3, name: 'Garment Factory', code: 'GF003', email: 'purchase@garmentfactory.com' },
  { id: 4, name: 'Export Co.', code: 'EC004', email: 'export@exportco.com' },
];

const products = [
  { id: 1, code: 'CTN001', name: 'Cotton Plain White', category: 'Cotton', price: 150, stock: 500, unit: 'Meter' },
  { id: 2, code: 'SLK001', name: 'Silk Printed Blue', category: 'Silk', price: 450, stock: 200, unit: 'Meter' },
  { id: 3, code: 'WOL001', name: 'Wool Tweed Brown', category: 'Wool', price: 750, stock: 100, unit: 'Meter' },
  { id: 4, code: 'SYN001', name: 'Polyester Solid Black', category: 'Synthetic', price: 120, stock: 800, unit: 'Meter' },
];

const salesOrders = [
  { id: 1, orderNo: 'SO001', date: '2024-01-15', customer: 'Textile Mills Ltd', amount: 45000, status: 'Processing' },
  { id: 2, orderNo: 'SO002', date: '2024-01-14', customer: 'Fashion House', amount: 32000, status: 'Shipped' },
  { id: 3, orderNo: 'SO003', date: '2024-01-13', customer: 'Garment Factory', amount: 67000, status: 'Delivered' },
  { id: 4, orderNo: 'SO004', date: '2024-01-12', customer: 'Export Co.', amount: 89000, status: 'Processing' },
  { id: 5, orderNo: 'SO005', date: '2024-01-11', customer: 'Local Retailer', amount: 23000, status: 'Pending' },
];

export function SalesOrderEntry() {
  const [activeTab, setActiveTab] = useState('new-order');
  const [openOrderDialog, setOpenOrderDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [orderForm, setOrderForm] = useState({
    orderNo: '',
    date: new Date().toISOString().split('T')[0],
    customer: '',
    deliveryDate: '',
    paymentTerms: '',
    notes: '',
  });

  const columns = [
    { field: 'orderNo', headerName: 'Order No', width: 120 },
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'customer', headerName: 'Customer', width: 200 },
    { 
      field: 'amount', 
      headerName: 'Amount', 
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          size="small"
          color={
            params.value === 'Delivered' ? 'success' :
            params.value === 'Shipped' ? 'info' :
            params.value === 'Processing' ? 'warning' : 'error'
          }
        />
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary">
            <SearchIcon />
          </IconButton>
          <IconButton size="small" color="primary">
            <PrintIcon />
          </IconButton>
          <IconButton size="small" color="error">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const addOrderItem = () => {
    setOrderItems([...orderItems, {
      id: Date.now(),
      product: '',
      quantity: 0,
      rate: 0,
      discount: 0,
      amount: 0,
    }]);
  };

  const removeOrderItem = (id) => {
    setOrderItems(orderItems.filter(item => item.id !== id));
  };

  const updateOrderItem = (id, field, value) => {
    setOrderItems(orderItems.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate' || field === 'discount') {
          updated.amount = (updated.quantity * updated.rate) - (updated.quantity * updated.rate * updated.discount / 100);
        }
        return updated;
      }
      return item;
    }));
  };

  const getTotalAmount = () => {
    return orderItems.reduce((total, item) => total + (item.amount || 0), 0);
  };

  const handleSaveOrder = () => {
    // Logic to save the order
    console.log('Saving order:', { orderForm, orderItems });
    setOpenOrderDialog(false);
    // Reset form
    setOrderForm({
      orderNo: '',
      date: new Date().toISOString().split('T')[0],
      customer: '',
      deliveryDate: '',
      paymentTerms: '',
      notes: '',
    });
    setOrderItems([]);
    setSelectedCustomer(null);
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header Actions */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Sales Order Management
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenOrderDialog(true)}
                  sx={{ ml: 'auto' }}
                >
                  New Sales Order
                </Button>
              </Box>

              {/* Quick Stats */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                      147
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Total Orders
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                      23
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Pending
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                      89
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Completed
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                      ₹12.5L
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Total Value
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Orders Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Sales Orders List
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={salesOrders}
                  columns={columns}
                  pageSize={5}
                  rowsPerPageOptions={[5]}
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

      {/* New Order Dialog */}
      <Dialog 
        open={openOrderDialog} 
        onClose={() => setOpenOrderDialog(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ReceiptIcon color="primary" />
            Create New Sales Order
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Order Header */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Order Number"
                value={orderForm.orderNo}
                onChange={(e) => setOrderForm({...orderForm, orderNo: e.target.value})}
                placeholder="Auto-generated"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Order Date"
                type="date"
                value={orderForm.date}
                onChange={(e) => setOrderForm({...orderForm, date: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Autocomplete
                options={customers}
                getOptionLabel={(option) => `${option.name} (${option.code})`}
                value={selectedCustomer}
                onChange={(e, newValue) => {
                  setSelectedCustomer(newValue);
                  setOrderForm({...orderForm, customer: newValue?.name || ''});
                }}
                renderInput={(params) => (
                  <TextField {...params} label="Customer" fullWidth />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Expected Delivery Date"
                type="date"
                value={orderForm.deliveryDate}
                onChange={(e) => setOrderForm({...orderForm, deliveryDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Payment Terms</InputLabel>
                <Select
                  value={orderForm.paymentTerms}
                  onChange={(e) => setOrderForm({...orderForm, paymentTerms: e.target.value})}
                >
                  <MenuItem value="Net 30">Net 30 Days</MenuItem>
                  <MenuItem value="Net 15">Net 15 Days</MenuItem>
                  <MenuItem value="COD">Cash on Delivery</MenuItem>
                  <MenuItem value="Advance">100% Advance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Notes"
                multiline
                rows={2}
                value={orderForm.notes}
                onChange={(e) => setOrderForm({...orderForm, notes: e.target.value})}
              />
            </Grid>

            {/* Order Items */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Order Items
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={addOrderItem}
                  size="small"
                >
                  Add Item
                </Button>
              </Box>

              {orderItems.length > 0 && (
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell>Quantity</TableCell>
                        <TableCell>Rate</TableCell>
                        <TableCell>Discount %</TableCell>
                        <TableCell>Amount</TableCell>
                        <TableCell>Action</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {orderItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Autocomplete
                              options={products}
                              getOptionLabel={(option) => `${option.code} - ${option.name}`}
                              onChange={(e, newValue) => updateOrderItem(item.id, 'product', newValue)}
                              renderInput={(params) => (
                                <TextField {...params} size="small" variant="outlined" />
                              )}
                              sx={{ minWidth: 200 }}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateOrderItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                              sx={{ width: 80 }}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={item.rate}
                              onChange={(e) => updateOrderItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                              sx={{ width: 80 }}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={item.discount}
                              onChange={(e) => updateOrderItem(item.id, 'discount', parseFloat(e.target.value) || 0)}
                              sx={{ width: 80 }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              ₹{(item.amount || 0).toFixed(2)}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => removeOrderItem(item.id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell colSpan={4} sx={{ textAlign: 'right', fontWeight: 600 }}>
                          Total Amount:
                        </TableCell>
                        <TableCell>
                          <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                            ₹{getTotalAmount().toFixed(2)}
                          </Typography>
                        </TableCell>
                        <TableCell />
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {orderItems.length === 0 && (
                <Alert severity="info">
                  No items added yet. Click "Add Item" to start adding products to this order.
                </Alert>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenOrderDialog(false)}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleSaveOrder}
            startIcon={<SaveIcon />}
            disabled={!selectedCustomer || orderItems.length === 0}
          >
            Save Order
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}