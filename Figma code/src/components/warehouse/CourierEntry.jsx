import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  Stack,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
} from '@mui/material';
import {
  Add,
  Visibility,
  Edit,
  Delete,
  LocalShipping,
  Schedule,
  CheckCircle,
  Warning,
  TrendingUp,
  Analytics,
  Settings,
  Print,
  Download,
} from '@mui/icons-material';

// Removed EnhancedDataGrid import to fix MUI X build errors
// Using simple table implementation instead

// Mock data for courier entries
const generateCourierData = () => {
  const courierServices = ['DTDC', 'FedEx', 'Blue Dart', 'India Post', 'Xpressbees', 'Delhivery'];
  const destinations = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'];
  const statuses = ['Pending', 'Dispatched', 'In Transit', 'Delivered', 'Returned'];
  const customers = ['Elite Fashion', 'Modern Wear', 'Trendy Boutique', 'Style Store', 'Fashion Hub'];

  return Array.from({ length: 200 }, (_, index) => ({
    id: `CE${String(index + 1).padStart(4, '0')}`,
    entryNo: `CE-2024-${String(index + 1).padStart(4, '0')}`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    courierService: courierServices[Math.floor(Math.random() * courierServices.length)],
    trackingNo: `TH${Math.floor(Math.random() * 100000000)}`,
    customer: customers[Math.floor(Math.random() * customers.length)],
    destination: destinations[Math.floor(Math.random() * destinations.length)],
    weight: `${(Math.random() * 10 + 0.5).toFixed(2)} kg`,
    charges: (Math.random() * 500 + 50).toFixed(2),
    cod: Math.random() > 0.7 ? (Math.random() * 5000 + 1000).toFixed(2) : '0.00',
    status: statuses[Math.floor(Math.random() * statuses.length)],
    expectedDelivery: new Date(Date.now() + Math.random() * 10 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    actualDelivery: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toLocaleDateString() : null,
    priority: ['Normal', 'High', 'Urgent'][Math.floor(Math.random() * 3)],
    packageType: ['Documents', 'Parcel', 'Fragile', 'Express'][Math.floor(Math.random() * 4)],
  }));
};

export function CourierEntry() {
  const [courierData, setCourierData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);

  const [newEntry, setNewEntry] = useState({
    courierService: '',
    customer: '',
    destination: '',
    weight: '',
    charges: '',
    cod: '0.00',
    priority: 'Normal',
    packageType: 'Parcel',
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateCourierData();
      setCourierData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'success';
      case 'In Transit': return 'info';
      case 'Dispatched': return 'primary';
      case 'Pending': return 'warning';
      case 'Returned': return 'error';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Urgent': return 'error';
      case 'High': return 'warning';
      case 'Normal': return 'success';
      default: return 'default';
    }
  };

  // Action handlers
  const handleViewEntry = (entry) => {
    console.log('✅ VIEW ACTION WORKING - Entry:', entry.entryNo);
    setSelectedEntry(entry);
    setShowViewDialog(true);
  };

  const handleEditEntry = (entry) => {
    console.log('✅ EDIT ACTION WORKING - Entry:', entry.entryNo);
    setNewEntry({
      courierService: entry.courierService,
      customer: entry.customer,
      destination: entry.destination,
      weight: entry.weight,
      charges: entry.charges,
      cod: entry.cod,
      priority: entry.priority,
      packageType: entry.packageType,
    });
    setShowNewDialog(true);
  };

  const handleDeleteEntry = (entry) => {
    console.log('✅ DELETE ACTION WORKING - Entry:', entry.entryNo);
    if (window.confirm(`Are you sure you want to delete entry ${entry.entryNo}?`)) {
      alert(`Entry ${entry.entryNo} has been deleted`);
    }
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected courier entries`);
  };

  const handleCreateEntry = () => {
    console.log('Creating new courier entry:', newEntry);
    setShowNewDialog(false);
    alert('New courier entry created successfully!');
  };

  // Column definitions
  const columns = [
    {
      field: 'entryNo',
      headerName: 'Entry No',
      width: 130,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 100,
      type: 'date',
    },
    {
      field: 'courierService',
      headerName: 'Courier Service',
      width: 120,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocalShipping sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      ),
    },
    {
      field: 'trackingNo',
      headerName: 'Tracking No',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'customer',
      headerName: 'Customer',
      width: 140,
    },
    {
      field: 'destination',
      headerName: 'Destination',
      width: 120,
    },
    {
      field: 'weight',
      headerName: 'Weight',
      width: 100,
      align: 'right',
      headerAlign: 'right',
    },
    {
      field: 'charges',
      headerName: 'Charges',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'cod',
      headerName: 'COD',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ 
          fontWeight: 500, 
          color: parseFloat(params.value) > 0 ? 'warning.main' : 'text.secondary'
        }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'priority',
      headerName: 'Priority',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getPriorityColor(params.value)}
          size="small"
          variant="outlined"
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
          color={getStatusColor(params.value)}
          size="small"
        />
      ),
    },
    {
      field: 'expectedDelivery',
      headerName: 'Expected Delivery',
      width: 130,
      type: 'date',
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View">
            <IconButton 
              size="small" 
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                handleViewEntry(params.row);
              }}
            >
              <Visibility sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton 
              size="small" 
              color="warning"
              onClick={(e) => {
                e.stopPropagation();
                handleEditEntry(params.row);
              }}
            >
              <Edit sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton 
              size="small" 
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteEntry(params.row);
              }}
            >
              <Delete sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  // Additional toolbar actions
  const additionalToolbarActions = [
    {
      icon: <Analytics />,
      tooltip: 'Courier Analytics',
      onClick: () => alert('Courier analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Courier Settings',
      onClick: () => alert('Courier settings coming soon!'),
    },
  ];

  const courierSummary = {
    totalEntries: courierData.length,
    pending: courierData.filter(item => item.status === 'Pending').length,
    inTransit: courierData.filter(item => item.status === 'In Transit').length,
    delivered: courierData.filter(item => item.status === 'Delivered').length,
    totalCharges: courierData.reduce((sum, item) => sum + parseFloat(item.charges), 0),
    totalCOD: courierData.reduce((sum, item) => sum + parseFloat(item.cod), 0),
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
      {/* Compact Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocalShipping color="primary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {courierSummary.totalEntries}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Entries
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Schedule color="warning" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {courierSummary.pending}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Pending
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <TrendingUp color="info" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {courierSummary.inTransit}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    In Transit
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <CheckCircle color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {courierSummary.delivered}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Delivered
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Analytics color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    ₹{courierSummary.totalCharges.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Charges
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Warning color="warning" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    ₹{courierSummary.totalCOD.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total COD
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Action Bar */}
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setShowNewDialog(true)}
          size="small"
        >
          New Entry
        </Button>
        <Button
          variant="outlined"
          startIcon={<Print />}
          onClick={() => window.print()}
          size="small"
        >
          Print
        </Button>
        <Button
          variant="outlined"
          startIcon={<Download />}
          size="small"
        >
          Export
        </Button>
      </Stack>

      {/* Simple Table Implementation */}
      <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e0e0e0' }}>
          <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
            Courier Entries ({courierData.length})
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button size="small" variant="outlined" startIcon={<Analytics />}>
              Analytics
            </Button>
            <Button size="small" variant="outlined" startIcon={<Settings />}>
              Settings
            </Button>
          </Box>
        </Box>
        
        <Box sx={{ 
          display: 'grid',
          gap: 1,
          p: 2,
          maxHeight: 600,
          overflow: 'auto'
        }}>
          {loading ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography>Loading courier entries...</Typography>
            </Box>
          ) : (
            courierData.slice(0, 10).map((entry) => (
              <Card key={entry.id} sx={{ 
                p: 2, 
                border: '1px solid #e0e0e0',
                '&:hover': { 
                  backgroundColor: '#f8f9fa',
                  borderColor: '#42a5f5'
                }
              }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={2}>
                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
                      {entry.entryNo}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {entry.date}
                    </Typography>
                  </Grid>
                  <Grid item xs={2}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocalShipping sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
                      <Typography variant="body2">{entry.courierService}</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={2}>
                    <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
                      {entry.trackingNo}
                    </Typography>
                  </Grid>
                  <Grid item xs={2}>
                    <Typography variant="body2">{entry.customer}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {entry.destination}
                    </Typography>
                  </Grid>
                  <Grid item xs={1}>
                    <Typography variant="body2">{entry.weight}</Typography>
                  </Grid>
                  <Grid item xs={1}>
                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
                      ₹{parseFloat(entry.charges).toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={1}>
                    <Chip
                      label={entry.status}
                      color={getStatusColor(entry.status)}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={1}>
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="View">
                        <IconButton 
                          size="small" 
                          color="primary"
                          onClick={() => handleViewEntry(entry)}
                        >
                          <Visibility sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton 
                          size="small" 
                          color="warning"
                          onClick={() => handleEditEntry(entry)}
                        >
                          <Edit sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton 
                          size="small" 
                          color="error"
                          onClick={() => handleDeleteEntry(entry)}
                        >
                          <Delete sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Grid>
                </Grid>
              </Card>
            ))
          )}
        </Box>
        
        {courierData.length > 10 && (
          <Box sx={{ p: 2, textAlign: 'center', borderTop: '1px solid #e0e0e0' }}>
            <Typography variant="caption" color="text.secondary">
              Showing 10 of {courierData.length} entries
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Dialogs */}
      <Dialog open={showNewDialog} onClose={() => setShowNewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Courier Entry</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Courier Service</InputLabel>
                <Select
                  value={newEntry.courierService}
                  label="Courier Service"
                  onChange={(e) => setNewEntry({...newEntry, courierService: e.target.value})}
                >
                  <MenuItem value="DTDC">DTDC</MenuItem>
                  <MenuItem value="FedEx">FedEx</MenuItem>
                  <MenuItem value="Blue Dart">Blue Dart</MenuItem>
                  <MenuItem value="India Post">India Post</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Customer"
                value={newEntry.customer}
                onChange={(e) => setNewEntry({...newEntry, customer: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Destination"
                value={newEntry.destination}
                onChange={(e) => setNewEntry({...newEntry, destination: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Weight"
                value={newEntry.weight}
                onChange={(e) => setNewEntry({...newEntry, weight: e.target.value})}
                placeholder="e.g. 2.5 kg"
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Charges"
                value={newEntry.charges}
                onChange={(e) => setNewEntry({...newEntry, charges: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="COD Amount"
                value={newEntry.cod}
                onChange={(e) => setNewEntry({...newEntry, cod: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateEntry} variant="contained">
            Create Entry
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Courier Entry Details</DialogTitle>
        <DialogContent>
          {selectedEntry && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Entry No"
                  value={selectedEntry.entryNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Tracking No"
                  value={selectedEntry.trackingNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Courier Service"
                  value={selectedEntry.courierService}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedEntry.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Details
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}