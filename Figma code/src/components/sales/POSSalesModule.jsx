import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Print as PrintIcon,
  Receipt as ReceiptIcon,
  ShoppingCart as CartIcon,
  Payment as PaymentIcon,
  Remove as RemoveIcon,
  Calculate as CalculateIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for POS sales
const posSales = [
  {
    id: 1,
    billNo: 'POS001',
    date: '2024-01-15',
    customerName: 'Walk-in Customer',
    items: 3,
    subtotal: 2500,
    discount: 125,
    tax: 238,
    total: 2613,
    paymentMethod: 'Cash',
    status: 'Completed'
  },
  {
    id: 2,
    billNo: 'POS002',
    date: '2024-01-15',
    customerName: 'Rajesh Kumar',
    items: 5,
    subtotal: 4200,
    discount: 420,
    tax: 378,
    total: 4158,
    paymentMethod: 'Card',
    status: 'Completed'
  },
  {
    id: 3,
    billNo: 'POS003',
    date: '2024-01-15',
    customerName: 'Priya Sharma',
    items: 2,
    subtotal: 1800,
    discount: 0,
    tax: 180,
    total: 1980,
    paymentMethod: 'UPI',
    status: 'Completed'
  },
];

// Mock products for POS
const products = [
  { id: 1, name: 'Cotton Shirt - White', code: 'CS001', price: 850, stock: 25 },
  { id: 2, name: 'Silk Saree - Red', code: 'SS002', price: 2500, stock: 8 },
  { id: 3, name: 'Denim Jeans - Blue', code: 'DJ003', price: 1200, stock: 15 },
  { id: 4, name: 'Cotton Kurta - Navy', code: 'CK004', price: 750, stock: 20 },
];

export function POSSalesModule() {
  const [openPOSDialog, setOpenPOSDialog] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('Walk-in Customer');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [discount, setDiscount] = useState(0);

  const columns = [
    { field: 'billNo', headerName: 'Bill No', width: 100 },
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'customerName', headerName: 'Customer', width: 180 },
    { field: 'items', headerName: 'Items', width: 80 },
    {
      field: 'total',
      headerName: 'Total',
      width: 120,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    { field: 'paymentMethod', headerName: 'Payment', width: 100 },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={params.value === 'Completed' ? 'success' : 'default'}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary" title="Print Receipt">
            <PrintIcon />
          </IconButton>
          <IconButton size="small" color="secondary" title="View Details">
            <ReceiptIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const addToCart = () => {
    if (!selectedProduct) return;
    
    const product = products.find(p => p.id === parseInt(selectedProduct));
    if (!product) return;

    const existingItem = cartItems.find(item => item.productId === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        total: product.price * quantity
      }]);
    }
    
    setSelectedProduct('');
    setQuantity(1);
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(cartItems.map(item =>
      item.productId === productId
        ? { ...item, quantity: newQuantity, total: item.price * newQuantity }
        : item
    ));
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);
    const discountAmount = (subtotal * discount) / 100;
    const taxableAmount = subtotal - discountAmount;
    const tax = (taxableAmount * 10) / 100; // 10% tax
    const total = taxableAmount + tax;
    
    return { subtotal, discountAmount, tax, total };
  };

  const { subtotal, discountAmount, tax, total } = calculateTotals();

  const handleCompleteSale = () => {
    console.log('Completing POS sale:', {
      customerName,
      cartItems,
      subtotal,
      discount: discountAmount,
      tax,
      total,
      paymentMethod
    });
    
    // Reset form
    setCartItems([]);
    setCustomerName('Walk-in Customer');
    setPaymentMethod('Cash');
    setDiscount(0);
    setOpenPOSDialog(false);
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Point of Sale (POS)
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Process retail sales transactions quickly and efficiently
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<CartIcon />}
                  onClick={() => setOpenPOSDialog(true)}
                  size="large"
                >
                  New Sale
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                  {posSales.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Today's Sales
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {posSales.reduce((sum, sale) => sum + sale.items, 0)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Items Sold
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                  ₹{posSales.reduce((sum, sale) => sum + sale.total, 0).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Revenue
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                  ₹{Math.round(posSales.reduce((sum, sale) => sum + sale.total, 0) / posSales.length)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Avg. Sale Value
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Sales History */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Recent Sales
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={posSales}
                  columns={columns}
                  pageSize={10}
                  rowsPerPageOptions={[10]}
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

      {/* POS Sale Dialog */}
      <Dialog open={openPOSDialog} onClose={() => setOpenPOSDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CartIcon color="primary" />
            Point of Sale - New Transaction
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Product Selection */}
            <Grid item xs={12} md={8}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>Add Products</Typography>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel>Select Product</InputLabel>
                        <Select
                          value={selectedProduct}
                          onChange={(e) => setSelectedProduct(e.target.value)}
                        >
                          {products.map((product) => (
                            <MenuItem key={product.id} value={product.id}>
                              {product.name} - ₹{product.price} (Stock: {product.stock})
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <TextField
                        fullWidth
                        label="Quantity"
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        inputProps={{ min: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={addToCart}
                        disabled={!selectedProduct}
                      >
                        Add to Cart
                      </Button>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Cart Items */}
              <Card variant="outlined" sx={{ mt: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>Cart Items</Typography>
                  {cartItems.length === 0 ? (
                    <Alert severity="info">No items in cart. Add products to continue.</Alert>
                  ) : (
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Product</TableCell>
                            <TableCell align="right">Price</TableCell>
                            <TableCell align="center">Quantity</TableCell>
                            <TableCell align="right">Total</TableCell>
                            <TableCell align="center">Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {cartItems.map((item) => (
                            <TableRow key={item.productId}>
                              <TableCell>{item.name}</TableCell>
                              <TableCell align="right">₹{item.price}</TableCell>
                              <TableCell align="center">
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                                  <IconButton
                                    size="small"
                                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                  >
                                    <RemoveIcon />
                                  </IconButton>
                                  <Typography>{item.quantity}</Typography>
                                  <IconButton
                                    size="small"
                                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                  >
                                    <AddIcon />
                                  </IconButton>
                                </Box>
                              </TableCell>
                              <TableCell align="right">₹{item.total}</TableCell>
                              <TableCell align="center">
                                <IconButton
                                  size="small"
                                  color="error"
                                  onClick={() => removeFromCart(item.productId)}
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Bill Summary */}
            <Grid item xs={12} md={4}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>Bill Summary</Typography>
                  
                  <TextField
                    fullWidth
                    label="Customer Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    sx={{ mb: 2 }}
                  />

                  <TextField
                    fullWidth
                    label="Discount (%)"
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)))}
                    sx={{ mb: 2 }}
                    inputProps={{ min: 0, max: 100, step: 0.1 }}
                  />

                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Payment Method</InputLabel>
                    <Select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                      <MenuItem value="Cash">Cash</MenuItem>
                      <MenuItem value="Card">Card</MenuItem>
                      <MenuItem value="UPI">UPI</MenuItem>
                      <MenuItem value="Net Banking">Net Banking</MenuItem>
                    </Select>
                  </FormControl>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ space: 'between', mb: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography>Subtotal:</Typography>
                      <Typography>₹{subtotal.toFixed(2)}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography>Discount:</Typography>
                      <Typography>-₹{discountAmount.toFixed(2)}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography>Tax (10%):</Typography>
                      <Typography>₹{tax.toFixed(2)}</Typography>
                    </Box>
                    <Divider sx={{ my: 1 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>Total:</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>₹{total.toFixed(2)}</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenPOSDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleCompleteSale}
            disabled={cartItems.length === 0}
            startIcon={<PaymentIcon />}
          >
            Complete Sale
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}