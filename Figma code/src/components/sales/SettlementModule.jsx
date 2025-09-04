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
  AccountBalance as SettlementIcon,
  Payment as PaymentIcon,
  Receipt as ReceiptIcon,
  Save as SaveIcon,
  Calculate as CalculateIcon,
  CheckCircle as ApproveIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for settlements
const settlements = [
  {
    id: 1,
    date: '2024-01-15',
    type: 'Daily',
    totalSales: 125000,
    cashSales: 85000,
    cardSales: 30000,
    upiSales: 10000,
    expenses: 2500,
    netAmount: 122500,
    status: 'Approved',
    settledBy: 'Rajesh Kumar',
  },
  {
    id: 2,
    date: '2024-01-14',
    type: 'Daily',
    totalSales: 98000,
    cashSales: 65000,
    cardSales: 25000,
    upiSales: 8000,
    expenses: 1800,
    netAmount: 96200,
    status: 'Pending',
    settledBy: 'Priya Sharma',
  },
  {
    id: 3,
    date: '2024-01-13',
    type: 'Weekly',
    totalSales: 750000,
    cashSales: 480000,
    cardSales: 200000,
    upiSales: 70000,
    expenses: 12000,
    netAmount: 738000,
    status: 'Processing',
    settledBy: 'Admin',
  },
];

export function SettlementModule() {
  const [openSettlementDialog, setOpenSettlementDialog] = useState(false);
  const [selectedSettlement, setSelectedSettlement] = useState(null);
  const [settlementForm, setSettlementForm] = useState({
    type: 'Daily',
    totalSales: 0,
    cashSales: 0,
    cardSales: 0,
    upiSales: 0,
    expenses: 0,
    remarks: '',
  });

  const columns = [
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'type', headerName: 'Type', width: 100 },
    {
      field: 'totalSales',
      headerName: 'Total Sales',
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'cashSales',
      headerName: 'Cash',
      width: 120,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'cardSales',
      headerName: 'Card',
      width: 120,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'netAmount',
      headerName: 'Net Amount',
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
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
            params.value === 'Approved' ? 'success' :
            params.value === 'Processing' ? 'warning' : 'default'
          }
        />
      ),
    },
    { field: 'settledBy', headerName: 'Settled By', width: 150 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 180,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary" title="Edit">
            <EditIcon />
          </IconButton>
          <IconButton size="small" color="success" title="Approve">
            <ApproveIcon />
          </IconButton>
          <IconButton size="small" color="secondary" title="Receipt">
            <ReceiptIcon />
          </IconButton>
          <IconButton size="small" color="error" title="Delete">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const calculateNetAmount = () => {
    const total = settlementForm.cashSales + settlementForm.cardSales + settlementForm.upiSales;
    return total - settlementForm.expenses;
  };

  const handleSaveSettlement = () => {
    const netAmount = calculateNetAmount();
    console.log('Saving settlement:', {
      ...settlementForm,
      netAmount,
      date: new Date().toISOString().split('T')[0],
    });
    
    // Reset form
    setSettlementForm({
      type: 'Daily',
      totalSales: 0,
      cashSales: 0,
      cardSales: 0,
      upiSales: 0,
      expenses: 0,
      remarks: '',
    });
    setOpenSettlementDialog(false);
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
                    Settlement Management
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Process daily, weekly, and monthly business settlements
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenSettlementDialog(true)}
                  size="large"
                >
                  New Settlement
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
                <CalculateIcon sx={{ fontSize: 40, color: '#388e3c', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                  ₹{settlements.reduce((sum, s) => sum + s.netAmount, 0).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Settled
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                <PaymentIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {settlements.filter(s => s.status === 'Approved').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Approved
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                <SettlementIcon sx={{ fontSize: 40, color: '#f57c00', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                  {settlements.filter(s => s.status === 'Pending').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Pending
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                <ReceiptIcon sx={{ fontSize: 40, color: '#c2185b', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                  {settlements.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Entries
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Settlements List */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Settlement Records
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={settlements}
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

      {/* Settlement Dialog */}
      <Dialog open={openSettlementDialog} onClose={() => setOpenSettlementDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SettlementIcon color="primary" />
            New Settlement Entry
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Settlement Type</InputLabel>
                <Select
                  value={settlementForm.type}
                  onChange={(e) => setSettlementForm({ ...settlementForm, type: e.target.value })}
                >
                  <MenuItem value="Daily">Daily Settlement</MenuItem>
                  <MenuItem value="Weekly">Weekly Settlement</MenuItem>
                  <MenuItem value="Monthly">Monthly Settlement</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Total Sales"
                type="number"
                value={settlementForm.totalSales}
                onChange={(e) => setSettlementForm({ ...settlementForm, totalSales: parseFloat(e.target.value) || 0 })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Cash Sales"
                type="number"
                value={settlementForm.cashSales}
                onChange={(e) => setSettlementForm({ ...settlementForm, cashSales: parseFloat(e.target.value) || 0 })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Card Sales"
                type="number"
                value={settlementForm.cardSales}
                onChange={(e) => setSettlementForm({ ...settlementForm, cardSales: parseFloat(e.target.value) || 0 })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="UPI Sales"
                type="number"
                value={settlementForm.upiSales}
                onChange={(e) => setSettlementForm({ ...settlementForm, upiSales: parseFloat(e.target.value) || 0 })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Total Expenses"
                type="number"
                value={settlementForm.expenses}
                onChange={(e) => setSettlementForm({ ...settlementForm, expenses: parseFloat(e.target.value) || 0 })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                <Typography variant="body2" color="textSecondary">Net Settlement Amount</Typography>
                <Typography variant="h5" sx={{ fontWeight: 600, color: '#2196f3' }}>
                  ₹{calculateNetAmount().toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Remarks"
                multiline
                rows={3}
                value={settlementForm.remarks}
                onChange={(e) => setSettlementForm({ ...settlementForm, remarks: e.target.value })}
                placeholder="Additional notes or comments about this settlement..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenSettlementDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSaveSettlement}
            startIcon={<SaveIcon />}
          >
            Create Settlement
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}