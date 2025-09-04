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
  Alert,
  Divider,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MonetizationOn as CashCloseIcon,
  AccountBalance as BankIcon,
  Receipt as ReceiptIcon,
  Save as SaveIcon,
  Calculate as CalculateIcon,
  TrendingDown as TrendingDownIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for cash closing entries
const cashClosingEntries = [
  {
    id: 1,
    date: '2024-01-15',
    shift: 'Morning',
    cashier: 'Rajesh Kumar',
    openingAmount: 5000,
    totalSales: 12500,
    cashReceived: 8200,
    cardPayments: 3800,
    upiPayments: 500,
    expenses: 200,
    expectedCash: 12000,
    actualCash: 11950,
    difference: -50,
    status: 'Completed',
    remarks: 'Minor shortage noted',
  },
  {
    id: 2,
    date: '2024-01-14',
    shift: 'Evening',
    cashier: 'Priya Sharma',
    openingAmount: 3000,
    totalSales: 8500,
    cashReceived: 5200,
    cardPayments: 2800,
    upiPayments: 500,
    expenses: 150,
    expectedCash: 8050,
    actualCash: 8050,
    difference: 0,
    status: 'Completed',
    remarks: 'Perfect balance',
  },
];

const denominations = [
  { value: '2000', label: '₹2000' },
  { value: '500', label: '₹500' },
  { value: '200', label: '₹200' },
  { value: '100', label: '₹100' },
  { value: '50', label: '₹50' },
  { value: '20', label: '₹20' },
  { value: '10', label: '₹10' },
  { value: '5', label: '₹5' },
  { value: '2', label: '₹2' },
  { value: '1', label: '₹1' },
];

export function CashClosingModule() {
  const [openClosingDialog, setOpenClosingDialog] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [closingForm, setClosingForm] = useState({
    shift: 'Morning',
    cashier: '',
    openingAmount: 0,
    totalSales: 0,
    cashReceived: 0,
    cardPayments: 0,
    upiPayments: 0,
    expenses: 0,
    denominations: {
      '2000': 0,
      '500': 0,
      '200': 0,
      '100': 0,
      '50': 0,
      '20': 0,
      '10': 0,
      '5': 0,
      '2': 0,
      '1': 0,
    },
    remarks: '',
  });

  const columns = [
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'shift', headerName: 'Shift', width: 100 },
    { field: 'cashier', headerName: 'Cashier', width: 150 },
    {
      field: 'totalSales',
      headerName: 'Total Sales',
      width: 120,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'actualCash',
      headerName: 'Actual Cash',
      width: 120,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'difference',
      headerName: 'Difference',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={`₹${params.value}`}
          size="small"
          color={params.value === 0 ? 'success' : params.value > 0 ? 'info' : 'error'}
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
          size="small"
          color={params.value === 'Completed' ? 'success' : 'warning'}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary" title="Edit">
            <EditIcon />
          </IconButton>
          <IconButton size="small" color="secondary" title="View Receipt">
            <ReceiptIcon />
          </IconButton>
          <IconButton size="small" color="error" title="Delete">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const handleDenominationChange = (denomination, count) => {
    setClosingForm(prev => ({
      ...prev,
      denominations: {
        ...prev.denominations,
        [denomination]: Math.max(0, parseInt(count) || 0),
      },
    }));
  };

  const calculateActualCash = () => {
    return Object.entries(closingForm.denominations).reduce((total, [denom, count]) => {
      return total + (parseInt(denom) * count);
    }, 0);
  };

  const calculateExpectedCash = () => {
    return closingForm.openingAmount + closingForm.cashReceived - closingForm.expenses;
  };

  const handleSaveCashClosing = () => {
    const actualCash = calculateActualCash();
    const expectedCash = calculateExpectedCash();
    const difference = actualCash - expectedCash;
    
    console.log('Saving cash closing:', {
      ...closingForm,
      actualCash,
      expectedCash,
      difference,
      date: new Date().toISOString().split('T')[0],
    });
    
    // Reset form
    setClosingForm({
      shift: 'Morning',
      cashier: '',
      openingAmount: 0,
      totalSales: 0,
      cashReceived: 0,
      cardPayments: 0,
      upiPayments: 0,
      expenses: 0,
      denominations: {
        '2000': 0,
        '500': 0,
        '200': 0,
        '100': 0,
        '50': 0,
        '20': 0,
        '10': 0,
        '5': 0,
        '2': 0,
        '1': 0,
      },
      remarks: '',
    });
    setOpenClosingDialog(false);
  };

  const actualCash = calculateActualCash();
  const expectedCash = calculateExpectedCash();
  const difference = actualCash - expectedCash;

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
                    Cash Closing Management
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Process daily cash closing with reconciliation and balance verification
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenClosingDialog(true)}
                  size="large"
                >
                  New Cash Closing
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                <CashCloseIcon sx={{ fontSize: 40, color: '#c2185b', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                  ₹{cashClosingEntries.reduce((sum, e) => sum + e.actualCash, 0).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Closed Cash
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                <CalculateIcon sx={{ fontSize: 40, color: '#388e3c', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                  {cashClosingEntries.filter(e => e.difference === 0).length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Perfect Balance
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                <TrendingDownIcon sx={{ fontSize: 40, color: '#f57c00', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                  ₹{cashClosingEntries.reduce((sum, e) => sum + Math.abs(e.difference), 0)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Variance
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                <BankIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {cashClosingEntries.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Closings
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Cash Closing History */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Cash Closing History
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={cashClosingEntries}
                  columns={columns}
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

      {/* Cash Closing Dialog */}
      <Dialog open={openClosingDialog} onClose={() => setOpenClosingDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CashCloseIcon color="primary" />
            Cash Closing Entry
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Basic Information */}
            <Grid item xs={12} md={6}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Shift</InputLabel>
                    <Select
                      value={closingForm.shift}
                      onChange={(e) => setClosingForm({ ...closingForm, shift: e.target.value })}
                    >
                      <MenuItem value="Morning">Morning</MenuItem>
                      <MenuItem value="Afternoon">Afternoon</MenuItem>
                      <MenuItem value="Evening">Evening</MenuItem>
                      <MenuItem value="Night">Night</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Cashier Name"
                    value={closingForm.cashier}
                    onChange={(e) => setClosingForm({ ...closingForm, cashier: e.target.value })}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Opening Amount"
                    type="number"
                    value={closingForm.openingAmount}
                    onChange={(e) => setClosingForm({ ...closingForm, openingAmount: parseFloat(e.target.value) || 0 })}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Total Sales"
                    type="number"
                    value={closingForm.totalSales}
                    onChange={(e) => setClosingForm({ ...closingForm, totalSales: parseFloat(e.target.value) || 0 })}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Cash Received"
                    type="number"
                    value={closingForm.cashReceived}
                    onChange={(e) => setClosingForm({ ...closingForm, cashReceived: parseFloat(e.target.value) || 0 })}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Card Payments"
                    type="number"
                    value={closingForm.cardPayments}
                    onChange={(e) => setClosingForm({ ...closingForm, cardPayments: parseFloat(e.target.value) || 0 })}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="UPI Payments"
                    type="number"
                    value={closingForm.upiPayments}
                    onChange={(e) => setClosingForm({ ...closingForm, upiPayments: parseFloat(e.target.value) || 0 })}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Expenses"
                    type="number"
                    value={closingForm.expenses}
                    onChange={(e) => setClosingForm({ ...closingForm, expenses: parseFloat(e.target.value) || 0 })}
                  />
                </Grid>
              </Grid>
            </Grid>

            {/* Denomination Count */}
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Physical Cash Count
              </Typography>
              <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: 400 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Denomination</TableCell>
                      <TableCell align="center">Count</TableCell>
                      <TableCell align="right">Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {denominations.map((denom) => {
                      const count = closingForm.denominations[denom.value];
                      const amount = parseInt(denom.value) * count;
                      return (
                        <TableRow key={denom.value}>
                          <TableCell>{denom.label}</TableCell>
                          <TableCell align="center">
                            <TextField
                              type="number"
                              size="small"
                              value={count}
                              onChange={(e) => handleDenominationChange(denom.value, e.target.value)}
                              inputProps={{ min: 0, style: { textAlign: 'center' } }}
                              sx={{ width: 80 }}
                            />
                          </TableCell>
                          <TableCell align="right">
                            ₹{amount.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>

            {/* Summary Section */}
            <Grid item xs={12}>
              <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Reconciliation Summary
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                      <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                        <Typography variant="body2" color="textSecondary">Expected Cash</Typography>
                        <Typography variant="h5" sx={{ fontWeight: 600, color: '#1976d2' }}>
                          ₹{expectedCash.toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                        <Typography variant="body2" color="textSecondary">Actual Cash</Typography>
                        <Typography variant="h5" sx={{ fontWeight: 600, color: '#388e3c' }}>
                          ₹{actualCash.toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Paper sx={{ 
                        p: 2, 
                        textAlign: 'center', 
                        backgroundColor: difference === 0 ? '#e8f5e8' : difference > 0 ? '#e3f2fd' : '#ffeaea'
                      }}>
                        <Typography variant="body2" color="textSecondary">Difference</Typography>
                        <Typography variant="h5" sx={{ 
                          fontWeight: 600, 
                          color: difference === 0 ? '#388e3c' : difference > 0 ? '#1976d2' : '#d32f2f'
                        }}>
                          ₹{difference}
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Remarks"
                multiline
                rows={3}
                value={closingForm.remarks}
                onChange={(e) => setClosingForm({ ...closingForm, remarks: e.target.value })}
                placeholder="Add notes about any discrepancies or special circumstances..."
              />
            </Grid>

            {difference !== 0 && (
              <Grid item xs={12}>
                <Alert severity={difference > 0 ? "info" : "warning"}>
                  {difference > 0 
                    ? `Cash excess of ₹${difference}. Please double-check counting and note reason for excess.`
                    : `Cash shortage of ₹${Math.abs(difference)}. Please verify all transactions and note reason for shortage.`
                  }
                </Alert>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenClosingDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSaveCashClosing}
            disabled={!closingForm.cashier || actualCash === 0}
            startIcon={<SaveIcon />}
          >
            Complete Cash Closing
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}