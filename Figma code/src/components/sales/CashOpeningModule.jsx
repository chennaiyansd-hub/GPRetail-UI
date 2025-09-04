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
  AccountBalanceWallet as CashIcon,
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
  Receipt as ReceiptIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for cash opening entries
const cashOpeningEntries = [
  {
    id: 1,
    date: '2024-01-15',
    shift: 'Morning',
    cashier: 'Rajesh Kumar',
    openingAmount: 5000,
    denominations: {
      '2000': 2,
      '500': 2,
      '200': 0,
      '100': 10,
      '50': 0,
      '20': 0,
      '10': 0,
      '5': 0,
      '2': 0,
      '1': 0,
    },
    status: 'Active',
    remarks: 'Regular opening',
  },
  {
    id: 2,
    date: '2024-01-14',
    shift: 'Evening',
    cashier: 'Priya Sharma',
    openingAmount: 3000,
    denominations: {
      '2000': 1,
      '500': 2,
      '200': 0,
      '100': 0,
      '50': 0,
      '20': 0,
      '10': 0,
      '5': 0,
      '2': 0,
      '1': 0,
    },
    status: 'Closed',
    remarks: 'Evening shift start',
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

export function CashOpeningModule() {
  const [openCashDialog, setOpenCashDialog] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [cashForm, setCashForm] = useState({
    shift: 'Morning',
    cashier: '',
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
      field: 'openingAmount',
      headerName: 'Opening Amount',
      width: 150,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={params.value === 'Active' ? 'success' : 'default'}
        />
      ),
    },
    { field: 'remarks', headerName: 'Remarks', width: 200 },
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
    setCashForm(prev => ({
      ...prev,
      denominations: {
        ...prev.denominations,
        [denomination]: Math.max(0, parseInt(count) || 0),
      },
    }));
  };

  const calculateTotalAmount = () => {
    return Object.entries(cashForm.denominations).reduce((total, [denom, count]) => {
      return total + (parseInt(denom) * count);
    }, 0);
  };

  const handleSaveCashOpening = () => {
    const totalAmount = calculateTotalAmount();
    console.log('Saving cash opening:', {
      ...cashForm,
      openingAmount: totalAmount,
      date: new Date().toISOString().split('T')[0],
    });
    
    // Reset form
    setCashForm({
      shift: 'Morning',
      cashier: '',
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
    setOpenCashDialog(false);
  };

  const totalAmount = calculateTotalAmount();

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
                    Cash Opening Management
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage daily cash opening balance and denomination counting
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenCashDialog(true)}
                  size="large"
                >
                  New Cash Opening
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                <MoneyIcon sx={{ fontSize: 40, color: '#388e3c', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                  ₹{cashOpeningEntries.filter(e => e.status === 'Active').reduce((sum, e) => sum + e.openingAmount, 0).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Active Cash
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                <CashIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {cashOpeningEntries.filter(e => e.status === 'Active').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Active Shifts
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                <TrendingUpIcon sx={{ fontSize: 40, color: '#f57c00', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                  {cashOpeningEntries.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Entries
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                <ReceiptIcon sx={{ fontSize: 40, color: '#c2185b', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                  Today
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Last Updated
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Cash Opening History */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Cash Opening History
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={cashOpeningEntries}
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

      {/* Cash Opening Dialog */}
      <Dialog open={openCashDialog} onClose={() => setOpenCashDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CashIcon color="primary" />
            New Cash Opening Entry
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Basic Information */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Shift</InputLabel>
                <Select
                  value={cashForm.shift}
                  onChange={(e) => setCashForm({ ...cashForm, shift: e.target.value })}
                >
                  <MenuItem value="Morning">Morning</MenuItem>
                  <MenuItem value="Afternoon">Afternoon</MenuItem>
                  <MenuItem value="Evening">Evening</MenuItem>
                  <MenuItem value="Night">Night</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Cashier Name"
                value={cashForm.cashier}
                onChange={(e) => setCashForm({ ...cashForm, cashier: e.target.value })}
                placeholder="Enter cashier name"
              />
            </Grid>

            {/* Denomination Count */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Denomination Count
              </Typography>
              <TableContainer component={Paper} variant="outlined">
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
                      const count = cashForm.denominations[denom.value];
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
                    <TableRow>
                      <TableCell colSpan={2} sx={{ fontWeight: 600 }}>
                        <strong>Total Opening Amount</strong>
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
                        <strong>₹{totalAmount.toLocaleString()}</strong>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Remarks"
                multiline
                rows={3}
                value={cashForm.remarks}
                onChange={(e) => setCashForm({ ...cashForm, remarks: e.target.value })}
                placeholder="Additional notes or comments..."
              />
            </Grid>

            <Grid item xs={12}>
              <Alert severity="info">
                Please count all denominations carefully. This will be your opening balance for the shift.
              </Alert>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenCashDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSaveCashOpening}
            disabled={!cashForm.cashier || totalAmount === 0}
            startIcon={<SaveIcon />}
          >
            Save Cash Opening
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}