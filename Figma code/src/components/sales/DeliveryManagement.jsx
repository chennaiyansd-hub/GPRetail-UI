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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Stepper,
  Step,
  StepLabel,
  Avatar,
} from '@mui/material';
import {
  Add as AddIcon,
  LocalShipping as ShippingIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Print as PrintIcon,
  QrCode as QrCodeIcon,
  LocationOn as LocationIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock delivery data
const deliveries = [
  { 
    id: 1, 
    deliveryNo: 'DEL001', 
    orderNo: 'SO001',
    date: '2024-01-15', 
    customer: 'Textile Mills Ltd',
    destination: 'Mumbai, Maharashtra',
    driver: 'Ramesh Kumar',
    vehicle: 'MH-12-AB-1234',
    status: 'In Transit',
    expectedDate: '2024-01-17'
  },
  { 
    id: 2, 
    deliveryNo: 'DEL002', 
    orderNo: 'SO002',
    date: '2024-01-14', 
    customer: 'Fashion House',
    destination: 'Delhi, NCR',
    driver: 'Suresh Singh',
    vehicle: 'DL-08-CD-5678',
    status: 'Delivered',
    expectedDate: '2024-01-16'
  },
  { 
    id: 3, 
    deliveryNo: 'DEL003', 
    orderNo: 'SO003',
    date: '2024-01-13', 
    customer: 'Garment Factory',
    destination: 'Bangalore, Karnataka',
    driver: 'Ajay Sharma',
    vehicle: 'KA-03-EF-9012',
    status: 'Shipped',
    expectedDate: '2024-01-18'
  },
  { 
    id: 4, 
    deliveryNo: 'DEL004', 
    orderNo: 'SO004',
    date: '2024-01-12', 
    customer: 'Export Co.',
    destination: 'Chennai, Tamil Nadu',
    driver: 'Ravi Patel',
    vehicle: 'TN-09-GH-3456',
    status: 'Delayed',
    expectedDate: '2024-01-15'
  },
];

const deliverySteps = ['Order Confirmed', 'Packed', 'Shipped', 'In Transit', 'Delivered'];

export function DeliveryManagement() {
  const [openTrackDialog, setOpenTrackDialog] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState(null);

  const columns = [
    { field: 'deliveryNo', headerName: 'Delivery No', width: 120 },
    { field: 'orderNo', headerName: 'Order No', width: 120 },
    { field: 'date', headerName: 'Ship Date', width: 120 },
    { field: 'customer', headerName: 'Customer', width: 180 },
    { field: 'destination', headerName: 'Destination', width: 180 },
    { field: 'driver', headerName: 'Driver', width: 130 },
    { field: 'vehicle', headerName: 'Vehicle', width: 130 },
    { field: 'expectedDate', headerName: 'Expected', width: 120 },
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
            params.value === 'In Transit' ? 'info' :
            params.value === 'Shipped' ? 'primary' :
            params.value === 'Delayed' ? 'error' : 'warning'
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
          <IconButton 
            size="small" 
            color="primary" 
            title="Track"
            onClick={() => {
              setSelectedDelivery(params.row);
              setOpenTrackDialog(true);
            }}
          >
            <LocationIcon />
          </IconButton>
          <IconButton size="small" color="primary" title="Print">
            <PrintIcon />
          </IconButton>
          <IconButton size="small" color="primary" title="Edit">
            <EditIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const getStatusStats = () => {
    const stats = {
      total: deliveries.length,
      shipped: deliveries.filter(d => d.status === 'Shipped').length,
      inTransit: deliveries.filter(d => d.status === 'In Transit').length,
      delivered: deliveries.filter(d => d.status === 'Delivered').length,
      delayed: deliveries.filter(d => d.status === 'Delayed').length,
    };
    return stats;
  };

  const getActiveStep = (status) => {
    switch (status) {
      case 'Packed': return 1;
      case 'Shipped': return 2;
      case 'In Transit': return 3;
      case 'Delivered': return 4;
      case 'Delayed': return 3;
      default: return 0;
    }
  };

  const stats = getStatusStats();

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header Actions */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Delivery Management
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                >
                  New Delivery
                </Button>
              </Box>

              {/* Quick Stats */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                      {stats.total}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Total Deliveries
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e1f5fe' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#0288d1' }}>
                      {stats.inTransit}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      In Transit
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                      {stats.delivered}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Delivered
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#ffebee' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#d32f2f' }}>
                      {stats.delayed}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Delayed
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Deliveries Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Active Deliveries
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={deliveries}
                  columns={columns}
                  pageSize={5}
                  rowsPerPageOptions={[5, 10, 20]}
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

      {/* Delivery Tracking Dialog */}
      <Dialog 
        open={openTrackDialog} 
        onClose={() => setOpenTrackDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationIcon color="primary" />
            Track Delivery - {selectedDelivery?.deliveryNo}
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedDelivery && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              {/* Delivery Details */}
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                      Delivery Information
                    </Typography>
                    <List dense>
                      <ListItem>
                        <ListItemText 
                          primary="Order Number" 
                          secondary={selectedDelivery.orderNo}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Customer" 
                          secondary={selectedDelivery.customer}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Destination" 
                          secondary={selectedDelivery.destination}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Driver" 
                          secondary={selectedDelivery.driver}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Vehicle" 
                          secondary={selectedDelivery.vehicle}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Expected Delivery" 
                          secondary={selectedDelivery.expectedDate}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>

              {/* Delivery Progress */}
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                      Delivery Progress
                    </Typography>
                    <Stepper 
                      activeStep={getActiveStep(selectedDelivery.status)} 
                      orientation="vertical"
                    >
                      {deliverySteps.map((label, index) => (
                        <Step key={label}>
                          <StepLabel
                            icon={
                              <Avatar 
                                sx={{ 
                                  width: 32, 
                                  height: 32,
                                  backgroundColor: index <= getActiveStep(selectedDelivery.status) 
                                    ? '#4caf50' : '#e0e0e0',
                                  color: index <= getActiveStep(selectedDelivery.status) 
                                    ? '#ffffff' : '#9e9e9e'
                                }}
                              >
                                {index <= getActiveStep(selectedDelivery.status) ? (
                                  <CheckIcon sx={{ fontSize: 16 }} />
                                ) : (
                                  <ScheduleIcon sx={{ fontSize: 16 }} />
                                )}
                              </Avatar>
                            }
                          >
                            <Typography 
                              variant="body2" 
                              sx={{ 
                                fontWeight: index <= getActiveStep(selectedDelivery.status) ? 600 : 400,
                                color: index <= getActiveStep(selectedDelivery.status) ? 'text.primary' : 'text.secondary'
                              }}
                            >
                              {label}
                            </Typography>
                          </StepLabel>
                        </Step>
                      ))}
                    </Stepper>
                  </CardContent>
                </Card>
              </Grid>

              {/* Status Alert */}
              <Grid item xs={12}>
                {selectedDelivery.status === 'Delayed' && (
                  <Paper sx={{ p: 2, backgroundColor: '#ffebee', border: '1px solid #ffcdd2' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <WarningIcon sx={{ color: '#d32f2f' }} />
                      <Typography variant="body1" sx={{ fontWeight: 600, color: '#d32f2f' }}>
                        Delivery Delayed
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ mt: 1, color: '#d32f2f' }}>
                      This delivery is running behind schedule. Expected delivery date has been updated.
                      Please contact the driver for more information.
                    </Typography>
                  </Paper>
                )}
                {selectedDelivery.status === 'Delivered' && (
                  <Paper sx={{ p: 2, backgroundColor: '#e8f5e8', border: '1px solid #c8e6c9' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CheckIcon sx={{ color: '#388e3c' }} />
                      <Typography variant="body1" sx={{ fontWeight: 600, color: '#388e3c' }}>
                        Successfully Delivered
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ mt: 1, color: '#388e3c' }}>
                      This delivery has been completed successfully and received by the customer.
                    </Typography>
                  </Paper>
                )}
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenTrackDialog(false)}>
            Close
          </Button>
          <Button variant="outlined" startIcon={<PrintIcon />}>
            Print Tracking
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}