import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  AttachMoney as MoneyIcon,
  Payment as PaymentIcon,
  Email as EmailIcon,
  Print as PrintIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Send as SendIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for accounts receivable
const receivables = [
  { 
    id: 1, 
    invoiceNo: 'INV001', 
    customer: 'Textile Mills Ltd',
    invoiceDate: '2024-01-15',
    dueDate: '2024-02-14', 
    amount: 45000, 
    paid: 0,
    balance: 45000,
    status: 'Pending',
    daysPastDue: 0
  },
  { 
    id: 2, 
    invoiceNo: 'INV002', 
    customer: 'Fashion House',
    invoiceDate: '2024-01-10',
    dueDate: '2024-02-09', 
    amount: 32000, 
    paid: 15000,
    balance: 17000,
    status: 'Partial',
    daysPastDue: 0
  },
  { 
    id: 3, 
    invoiceNo: 'INV003', 
    customer: 'Garment Factory',
    invoiceDate: '2024-01-05',
    dueDate: '2024-02-04', 
    amount: 67000, 
    paid: 0,
    balance: 67000,
    status: 'Pending',
    daysPastDue: 0
  },
  { 
    id: 4, 
    invoiceNo: 'INV004', 
    customer: 'Export Co.',
    invoiceDate: '2023-12-15',
    dueDate: '2024-01-14', 
    amount: 89000, 
    paid: 0,
    balance: 89000,
    status: 'Overdue',
    daysPastDue: 16
  },
  { 
    id: 5, 
    invoiceNo: 'INV005', 
    customer: 'Local Retailer',
    invoiceDate: '2024-01-12',
    dueDate: '2024-02-11', 
    amount: 23000, 
    paid: 23000,
    balance: 0,
    status: 'Paid',
    daysPastDue: 0
  },
];

export function AccountsReceivable() {
  const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: '',
    reference: '',
    notes: '',
  });

  const columns = [
    { field: 'invoiceNo', headerName: 'Invoice No', width: 120 },
    { field: 'customer', headerName: 'Customer', width: 200 },
    { field: 'invoiceDate', headerName: 'Invoice Date', width: 120 },
    { field: 'dueDate', headerName: 'Due Date', width: 120 },
    { 
      field: 'amount', 
      headerName: 'Invoice Amount', 
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'paid', 
      headerName: 'Paid Amount', 
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'balance',
      headerName: 'Balance', 
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'daysPastDue',
      headerName: 'Days Past Due', 
      width: 120,
      renderCell: (params) => (
        params.value > 0 ? (
          <Chip 
            label={`${params.value} days`} 
            size="small"
            color="error"
          />
        ) : (
          <Chip 
            label="Current" 
            size="small"
            color="success"
          />
        )
      )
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
            params.value === 'Paid' ? 'success' :
            params.value === 'Partial' ? 'info' :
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
          <IconButton 
            size="small" 
            color="primary" 
            title="Record Payment"
            onClick={() => {
              setSelectedInvoice(params.row);
              setPaymentForm({
                ...paymentForm,
                amount: params.row.balance.toString()
              });
              setOpenPaymentDialog(true);
            }}
            disabled={params.row.balance === 0}
          >
            <PaymentIcon />
          </IconButton>
          <IconButton size="small" color="primary" title="View">
            <ViewIcon />
          </IconButton>
          <IconButton size="small" color="info" title="Print">
            <PrintIcon />
          </IconButton>
          <IconButton size="small" color="secondary" title="Send Reminder">
            <EmailIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const getAgingStats = () => {
    const current = receivables.filter(r => r.daysPastDue === 0 && r.status !== 'Paid').reduce((sum, r) => sum + r.balance, 0);
    const days30 = receivables.filter(r => r.daysPastDue > 0 && r.daysPastDue <= 30).reduce((sum, r) => sum + r.balance, 0);
    const days60 = receivables.filter(r => r.daysPastDue > 30 && r.daysPastDue <= 60).reduce((sum, r) => sum + r.balance, 0);
    const days90 = receivables.filter(r => r.daysPastDue > 60).reduce((sum, r) => sum + r.balance, 0);
    
    return { current, days30, days60, days90 };
  };

  const agingStats = getAgingStats();
  const totalOutstanding = agingStats.current + agingStats.days30 + agingStats.days60 + agingStats.days90;

  const handleRecordPayment = () => {
    console.log('Recording payment:', { selectedInvoice, paymentForm });
    setOpenPaymentDialog(false);
    // Reset form
    setPaymentForm({
      amount: '',
      paymentDate: new Date().toISOString().split('T')[0],
      paymentMethod: '',
      reference: '',
      notes: '',
    });
    setSelectedInvoice(null);
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header Actions */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Accounts Receivable Management
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<EmailIcon />}
                    size="small"
                  >
                    Send Reminders
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                  >
                    Record Payment
                  </Button>
                </Box>
              </Box>

              {/* Aging Analysis */}
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Aging Analysis
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                      ₹{agingStats.current.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Current (0 days)
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                      ₹{agingStats.days30.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      1-30 Days
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#ffebee' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#d32f2f' }}>
                      ₹{agingStats.days60.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      31-60 Days
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#f3e5f5' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#7b1fa2' }}>
                      ₹{agingStats.days90.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      60+ Days
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Outstanding Invoices Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Outstanding Invoices
                </Typography>
                <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600 }}>
                  Total Outstanding: ₹{totalOutstanding.toLocaleString()}
                </Typography>
              </Box>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={receivables}
                  columns={columns}
                  pageSize={10}
                  rowsPerPageOptions={[10, 25, 50]}
                  checkboxSelection
                  disableSelectionOnClick
                  sx={{
                    '& .MuiDataGrid-columnHeaders': {
                      backgroundColor: '#f5f5f5',
                      fontWeight: 600,
                    },
                    '& .MuiDataGrid-row': {
                      '&:hover': {
                        backgroundColor: '#f8f9fa',
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Payment Recording Dialog */}
      <Dialog 
        open={openPaymentDialog} 
        onClose={() => setOpenPaymentDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PaymentIcon color="primary" />
            Record Payment - {selectedInvoice?.invoiceNo}
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedInvoice && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              {/* Invoice Details */}
              <Grid item xs={12}>
                <Alert severity="info">
                  Customer: {selectedInvoice.customer} | Invoice Amount: ₹{selectedInvoice.amount.toLocaleString()} | 
                  Outstanding Balance: ₹{selectedInvoice.balance.toLocaleString()}
                </Alert>
              </Grid>

              {/* Payment Form */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Payment Amount"
                  type="number"
                  value={paymentForm.amount}
                  onChange={(e) => setPaymentForm({...paymentForm, amount: e.target.value})}
                  InputProps={{
                    startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Payment Date"
                  type="date"
                  value={paymentForm.paymentDate}
                  onChange={(e) => setPaymentForm({...paymentForm, paymentDate: e.target.value})}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Payment Method</InputLabel>
                  <Select
                    value={paymentForm.paymentMethod}
                    onChange={(e) => setPaymentForm({...paymentForm, paymentMethod: e.target.value})}
                  >
                    <MenuItem value="Cash">Cash</MenuItem>
                    <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
                    <MenuItem value="Cheque">Cheque</MenuItem>
                    <MenuItem value="UPI">UPI</MenuItem>
                    <MenuItem value="Credit Card">Credit Card</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Reference Number"
                  value={paymentForm.reference}
                  onChange={(e) => setPaymentForm({...paymentForm, reference: e.target.value})}
                  placeholder="Transaction ID, Cheque No, etc."
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes"
                  multiline
                  rows={3}
                  value={paymentForm.notes}
                  onChange={(e) => setPaymentForm({...paymentForm, notes: e.target.value})}
                  placeholder="Additional notes about this payment"
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenPaymentDialog(false)}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleRecordPayment}
            startIcon={<PaymentIcon />}
            disabled={!paymentForm.amount || !paymentForm.paymentMethod}
          >
            Record Payment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}