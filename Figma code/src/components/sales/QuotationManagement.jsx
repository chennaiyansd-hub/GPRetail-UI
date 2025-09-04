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
  Tab,
  Tabs,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Save as SaveIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  SwapHoriz as ConvertIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  RequestQuote as QuoteIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data
const quotations = [
  { id: 1, quoteNo: 'QT001', date: '2024-01-15', customer: 'Textile Mills Ltd', amount: 45000, status: 'Pending', validity: '2024-02-15' },
  { id: 2, quoteNo: 'QT002', date: '2024-01-14', customer: 'Fashion House', amount: 32000, status: 'Approved', validity: '2024-02-14' },
  { id: 3, quoteNo: 'QT003', date: '2024-01-13', customer: 'Garment Factory', amount: 67000, status: 'Converted', validity: '2024-02-13' },
  { id: 4, quoteNo: 'QT004', date: '2024-01-12', customer: 'Export Co.', amount: 89000, status: 'Pending', validity: '2024-02-12' },
  { id: 5, quoteNo: 'QT005', date: '2024-01-11', customer: 'Local Retailer', amount: 23000, status: 'Rejected', validity: '2024-02-11' },
];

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

export function QuotationManagement() {
  const [activeTab, setActiveTab] = useState(0);
  const [openQuoteDialog, setOpenQuoteDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [quoteItems, setQuoteItems] = useState([]);
  const [quoteForm, setQuoteForm] = useState({
    quoteNo: '',
    date: new Date().toISOString().split('T')[0],
    customer: '',
    validityDate: '',
    paymentTerms: '',
    deliveryTerms: '',
    notes: '',
  });

  const columns = [
    { field: 'quoteNo', headerName: 'Quote No', width: 120 },
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'customer', headerName: 'Customer', width: 200 },
    { 
      field: 'amount', 
      headerName: 'Amount', 
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { field: 'validity', headerName: 'Valid Until', width: 120 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          size="small"
          color={
            params.value === 'Converted' ? 'success' :
            params.value === 'Approved' ? 'info' :
            params.value === 'Pending' ? 'warning' : 'error'
          }
        />
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary" title="View">
            <ViewIcon />
          </IconButton>
          <IconButton size="small" color="primary" title="Edit">
            <EditIcon />
          </IconButton>
          <IconButton size="small" color="success" title="Convert to Order">
            <ConvertIcon />
          </IconButton>
          <IconButton size="small" color="info" title="Print">
            <PrintIcon />
          </IconButton>
          <IconButton size="small" color="error" title="Delete">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const addQuoteItem = () => {
    setQuoteItems([...quoteItems, {
      id: Date.now(),
      product: '',
      quantity: 0,
      rate: 0,
      discount: 0,
      tax: 18,
      amount: 0,
    }]);
  };

  const removeQuoteItem = (id) => {
    setQuoteItems(quoteItems.filter(item => item.id !== id));
  };

  const updateQuoteItem = (id, field, value) => {
    setQuoteItems(quoteItems.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate' || field === 'discount' || field === 'tax') {
          const baseAmount = (updated.quantity * updated.rate);
          const discountAmount = baseAmount * (updated.discount / 100);
          const taxableAmount = baseAmount - discountAmount;
          const taxAmount = taxableAmount * (updated.tax / 100);
          updated.amount = taxableAmount + taxAmount;
        }
        return updated;
      }
      return item;
    }));
  };

  const getTotalAmount = () => {
    return quoteItems.reduce((total, item) => total + (item.amount || 0), 0);
  };

  const handleSaveQuotation = () => {
    console.log('Saving quotation:', { quoteForm, quoteItems });
    setOpenQuoteDialog(false);
    // Reset form
    setQuoteForm({
      quoteNo: '',
      date: new Date().toISOString().split('T')[0],
      customer: '',
      validityDate: '',
      paymentTerms: '',
      deliveryTerms: '',
      notes: '',
    });
    setQuoteItems([]);
    setSelectedCustomer(null);
  };

  const getStatusStats = () => {
    const stats = quotations.reduce((acc, quote) => {
      acc[quote.status] = (acc[quote.status] || 0) + 1;
      return acc;
    }, {});
    return stats;
  };

  const statusStats = getStatusStats();

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header Actions */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Quotation Management
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenQuoteDialog(true)}
                >
                  New Quotation
                </Button>
              </Box>

              {/* Quick Stats */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                      {quotations.length}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Total Quotations
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                      {statusStats.Pending || 0}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Pending
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                      {statusStats.Converted || 0}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Converted
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                      ₹{quotations.reduce((sum, q) => sum + q.amount, 0).toLocaleString()}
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

        {/* Quotations Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Quotations List
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={quotations}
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

      {/* New Quotation Dialog */}
      <Dialog 
        open={openQuoteDialog} 
        onClose={() => setOpenQuoteDialog(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <QuoteIcon color="primary" />
            Create New Quotation
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Quotation Header */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Quotation Number"
                value={quoteForm.quoteNo}
                onChange={(e) => setQuoteForm({...quoteForm, quoteNo: e.target.value})}
                placeholder="Auto-generated"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Quotation Date"
                type="date"
                value={quoteForm.date}
                onChange={(e) => setQuoteForm({...quoteForm, date: e.target.value})}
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
                  setQuoteForm({...quoteForm, customer: newValue?.name || ''});
                }}
                renderInput={(params) => (
                  <TextField {...params} label="Customer" fullWidth />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Valid Until"
                type="date"
                value={quoteForm.validityDate}
                onChange={(e) => setQuoteForm({...quoteForm, validityDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Payment Terms</InputLabel>
                <Select
                  value={quoteForm.paymentTerms}
                  onChange={(e) => setQuoteForm({...quoteForm, paymentTerms: e.target.value})}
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
                label="Delivery Terms"
                value={quoteForm.deliveryTerms}
                onChange={(e) => setQuoteForm({...quoteForm, deliveryTerms: e.target.value})}
                placeholder="FOB, CIF, etc."
              />
            </Grid>

            {/* Quotation Items */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Quotation Items
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={addQuoteItem}
                  size="small"
                >
                  Add Item
                </Button>
              </Box>

              {quoteItems.length > 0 && (
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell>Quantity</TableCell>
                        <TableCell>Rate</TableCell>
                        <TableCell>Discount %</TableCell>
                        <TableCell>Tax %</TableCell>
                        <TableCell>Amount</TableCell>
                        <TableCell>Action</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {quoteItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Autocomplete
                              options={products}
                              getOptionLabel={(option) => `${option.code} - ${option.name}`}
                              onChange={(e, newValue) => {
                                updateQuoteItem(item.id, 'product', newValue);
                                if (newValue) {
                                  updateQuoteItem(item.id, 'rate', newValue.price);
                                }
                              }}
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
                              onChange={(e) => updateQuoteItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                              sx={{ width: 80 }}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={item.rate}
                              onChange={(e) => updateQuoteItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                              sx={{ width: 80 }}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={item.discount}
                              onChange={(e) => updateQuoteItem(item.id, 'discount', parseFloat(e.target.value) || 0)}
                              sx={{ width: 70 }}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={item.tax}
                              onChange={(e) => updateQuoteItem(item.id, 'tax', parseFloat(e.target.value) || 0)}
                              sx={{ width: 70 }}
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
                              onClick={() => removeQuoteItem(item.id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell colSpan={5} sx={{ textAlign: 'right', fontWeight: 600 }}>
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

              {quoteItems.length === 0 && (
                <Alert severity="info">
                  No items added yet. Click "Add Item" to start adding products to this quotation.
                </Alert>
              )}
            </Grid>

            {/* Notes */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Terms & Conditions / Notes"
                multiline
                rows={3}
                value={quoteForm.notes}
                onChange={(e) => setQuoteForm({...quoteForm, notes: e.target.value})}
                placeholder="Enter terms and conditions, delivery notes, etc."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenQuoteDialog(false)}>
            Cancel
          </Button>
          <Button 
            variant="outlined"
            startIcon={<EmailIcon />}
          >
            Save & Email
          </Button>
          <Button 
            variant="contained" 
            onClick={handleSaveQuotation}
            startIcon={<SaveIcon />}
            disabled={!selectedCustomer || quoteItems.length === 0}
          >
            Save Quotation
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}