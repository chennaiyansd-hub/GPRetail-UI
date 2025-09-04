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
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Print as PrintIcon,
  Send as SendIcon,
  LocalShipping as DeliveryIcon,
  Search as SearchIcon,
  GetApp as ExportIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for delivery challans
const deliveryChallans = [
  {
    id: 1,
    challanNo: 'DC001',
    customerName: 'ABC Textiles Ltd',
    date: '2024-01-15',
    items: 25,
    totalValue: 85000,
    status: 'Delivered',
    vehicleNo: 'GJ01AB1234',
    driverName: 'Rahul Patel'
  },
  {
    id: 2,
    challanNo: 'DC002',
    customerName: 'XYZ Fashion House',
    date: '2024-01-16',
    items: 18,
    totalValue: 65000,
    status: 'In Transit',
    vehicleNo: 'GJ02CD5678',
    driverName: 'Amit Shah'
  },
  {
    id: 3,
    challanNo: 'DC003',
    customerName: 'PQR Garments',
    date: '2024-01-17',
    items: 32,
    totalValue: 120000,
    status: 'Prepared',
    vehicleNo: '',
    driverName: ''
  },
];

export function DeliveryChallanModule() {
  const [openChallanDialog, setOpenChallanDialog] = useState(false);
  const [selectedChallan, setSelectedChallan] = useState(null);
  const [challanForm, setChallanForm] = useState({
    customerName: '',
    vehicleNo: '',
    driverName: '',
    date: '',
    remarks: '',
  });

  const columns = [
    { field: 'challanNo', headerName: 'Challan No', width: 120 },
    { field: 'customerName', headerName: 'Customer', width: 200 },
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'items', headerName: 'Items', width: 80 },
    {
      field: 'totalValue',
      headerName: 'Value',
      width: 120,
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
            params.value === 'Delivered' ? 'success' :
            params.value === 'In Transit' ? 'warning' : 'default'
          }
        />
      ),
    },
    { field: 'vehicleNo', headerName: 'Vehicle', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary" title="Edit">
            <EditIcon />
          </IconButton>
          <IconButton size="small" color="secondary" title="Print">
            <PrintIcon />
          </IconButton>
          <IconButton size="small" color="info" title="Send">
            <SendIcon />
          </IconButton>
          <IconButton size="small" color="error" title="Delete">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const handleSaveChallan = () => {
    console.log('Saving delivery challan:', challanForm);
    setOpenChallanDialog(false);
    setChallanForm({
      customerName: '',
      vehicleNo: '',
      driverName: '',
      date: '',
      remarks: '',
    });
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
                    Delivery Challan Management
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Create and manage delivery challans for shipments
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenChallanDialog(true)}
                >
                  New Challan
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {deliveryChallans.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Challans
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                  {deliveryChallans.filter(c => c.status === 'In Transit').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  In Transit
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                  {deliveryChallans.filter(c => c.status === 'Delivered').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Delivered
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                  ₹{deliveryChallans.reduce((sum, c) => sum + c.totalValue, 0).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Value
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Challans List */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Delivery Challans
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button variant="outlined" startIcon={<SearchIcon />} size="small">
                    Search
                  </Button>
                  <Button variant="outlined" startIcon={<ExportIcon />} size="small">
                    Export
                  </Button>
                </Box>
              </Box>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={deliveryChallans}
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

      {/* Create/Edit Challan Dialog */}
      <Dialog open={openChallanDialog} onClose={() => setOpenChallanDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DeliveryIcon color="primary" />
            {selectedChallan ? 'Edit Delivery Challan' : 'Create New Delivery Challan'}
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Customer</InputLabel>
                <Select
                  value={challanForm.customerName}
                  onChange={(e) => setChallanForm({ ...challanForm, customerName: e.target.value })}
                >
                  <MenuItem value="ABC Textiles Ltd">ABC Textiles Ltd</MenuItem>
                  <MenuItem value="XYZ Fashion House">XYZ Fashion House</MenuItem>
                  <MenuItem value="PQR Garments">PQR Garments</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Date"
                type="date"
                value={challanForm.date}
                onChange={(e) => setChallanForm({ ...challanForm, date: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Vehicle Number"
                value={challanForm.vehicleNo}
                onChange={(e) => setChallanForm({ ...challanForm, vehicleNo: e.target.value })}
                placeholder="e.g., GJ01AB1234"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Driver Name"
                value={challanForm.driverName}
                onChange={(e) => setChallanForm({ ...challanForm, driverName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Remarks"
                multiline
                rows={3}
                value={challanForm.remarks}
                onChange={(e) => setChallanForm({ ...challanForm, remarks: e.target.value })}
                placeholder="Additional notes or special instructions..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenChallanDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveChallan}>
            {selectedChallan ? 'Update' : 'Create'} Challan
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}