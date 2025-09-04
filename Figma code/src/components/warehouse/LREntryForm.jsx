import { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  Stack,
  AppBar,
  Toolbar,
  Chip,
  Avatar,
  Divider,
} from "@mui/material";
import {
  Add,
  Print,
  Save,
  LocalShipping,
  BusinessCenter,
  LocationOn,
  CalendarToday,
  AttachMoney,
  Person,
} from "@mui/icons-material";

import { generateTransportData } from './helpers/DataGenerators.js';
import { TRANSPORT_TYPES, VEHICLE_TYPES } from './constants/WarehouseConstants.js';
import { getTransportColumns } from './helpers/ColumnDefinitions.js';
import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

export function LREntryForm() {
  const [transportData, setTransportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewLRDialog, setShowNewLRDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedLR, setSelectedLR] = useState(null);
  const [selectionModel, setSelectionModel] = useState([]);

  const [newLR, setNewLR] = useState({
    consignor: "",
    consignorAddress: "",
    consignorPhone: "",
    consignee: "",
    consigneeAddress: "",
    consigneePhone: "",
    vehicleNumber: "",
    vehicleType: "",
    driverName: "",
    driverPhone: "",
    from: "",
    to: "",
    bookingDate: new Date().toISOString().split("T")[0],
    deliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    freight: "",
    advance: "",
    balance: "",
    packageCount: "",
    weight: "",
    description: "",
    remarks: "",
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateTransportData(150);
      setTransportData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const handleCreateLR = () => {
    console.log("Creating new LR entry:", newLR);
    setShowNewLRDialog(false);
    alert(`LR Entry created successfully! LR No: LR-2024-${String(transportData.length + 1).padStart(4, '0')}`);
  };

  const handleViewLR = (lr) => {
    console.log('✅ VIEW ACTION WORKING - LR:', lr.lrNumber);
    setSelectedLR(lr);
    setShowViewDialog(true);
  };

  const handleEditLR = (lr) => {
    console.log('✅ EDIT ACTION WORKING - LR:', lr.lrNumber);
    alert(`Opening editor for LR ${lr.lrNumber}`);
  };

  const handlePrintLR = (lr) => {
    console.log('✅ PRINT ACTION WORKING - LR:', lr.lrNumber);
    alert(`Sending LR ${lr.lrNumber} to printer...`);
  };

  const handleDeleteLR = (lr) => {
    console.log('✅ DELETE ACTION WORKING - LR:', lr.lrNumber);
    if (confirm(`Are you sure you want to delete LR ${lr.lrNumber}?`)) {
      alert(`LR ${lr.lrNumber} has been deleted`);
    }
  };

  const handleTrackLR = (lr) => {
    console.log('✅ TRACK ACTION WORKING - LR:', lr.lrNumber);
    alert(`Opening tracking page for LR ${lr.lrNumber}`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected LR entries`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewLR,
    onEdit: handleEditLR,
    onPrint: handlePrintLR,
    onDelete: handleDeleteLR,
    onTrack: handleTrackLR,
  };

  // Get columns with action handlers
  const columns = getTransportColumns(actionHandlers);

  const transportSummary = {
    totalLRs: transportData.length,
    inTransit: transportData.filter(item => item.status === 'In Transit').length,
    delivered: transportData.filter(item => item.status === 'Delivered').length,
    pending: transportData.filter(item => item.status === 'Pending').length,
    totalFreight: transportData.reduce((sum, item) => sum + parseFloat(item.freight), 0),
    totalAdvance: transportData.reduce((sum, item) => sum + parseFloat(item.advance), 0),
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "background.default", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: "#1976d2", mb: 3 }}>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Transport Entry (LR) Management
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Right-click on table headers for sorting and filtering options
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowNewLRDialog(true)}
              sx={{ bgcolor: "success.main", "&:hover": { bgcolor: "success.dark" } }}
            >
              New LR Entry
            </Button>
            <IconButton color="inherit" onClick={() => window.print()}>
              <Print />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3 }}>
        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ background: "linear-gradient(135deg, #42a5f5 0%, #2196f3 100%)", color: "white" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <LocalShipping sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transportSummary.totalLRs}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total LRs
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ background: "linear-gradient(135deg, #ff9800 0%, #f57c00 100%)", color: "white" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <BusinessCenter sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transportSummary.inTransit}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  In Transit
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ background: "linear-gradient(135deg, #4caf50 0%, #388e3c 100%)", color: "white" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <LocationOn sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transportSummary.delivered}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Delivered
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ background: "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)", color: "white" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <CalendarToday sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {transportSummary.pending}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Pending
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ background: "linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)", color: "white" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <AttachMoney sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{transportSummary.totalFreight.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Freight
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card sx={{ background: "linear-gradient(135deg, #00bcd4 0%, #0097a7 100%)", color: "white" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Person sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₹{transportSummary.totalAdvance.toLocaleString()}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Advance
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Enhanced DataGrid with Header Right-Click */}
        <Box sx={{ mb: 3 }}>
          <EnhancedDataGrid
            rows={transportData}
            columns={columns}
            loading={loading}
            checkboxSelection={true}
            onSelectionModelChange={setSelectionModel}
            onBulkAction={handleBulkAction}
            pageSize={25}
            pageSizeOptions={[10, 25, 50, 100]}
            density="standard"
            getRowId={(row) => row.id}
            onRowClick={(params) => console.log('Row clicked:', params.row.lrNumber)}
            onRowDoubleClick={(params) => handleViewLR(params.row)}
          />
        </Box>
      </Box>

      {/* New LR Entry Dialog */}
      <Dialog open={showNewLRDialog} onClose={() => setShowNewLRDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Create New LR Entry</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Consignor Details */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main" }}>
                Consignor Details
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Consignor Name"
                value={newLR.consignor}
                onChange={(e) => setNewLR({ ...newLR, consignor: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Consignor Phone"
                value={newLR.consignorPhone}
                onChange={(e) => setNewLR({ ...newLR, consignorPhone: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="From Location"
                value={newLR.from}
                onChange={(e) => setNewLR({ ...newLR, from: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Consignor Address"
                value={newLR.consignorAddress}
                onChange={(e) => setNewLR({ ...newLR, consignorAddress: e.target.value })}
              />
            </Grid>

            {/* Consignee Details */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main", mt: 2 }}>
                Consignee Details
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Consignee Name"
                value={newLR.consignee}
                onChange={(e) => setNewLR({ ...newLR, consignee: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Consignee Phone"
                value={newLR.consigneePhone}
                onChange={(e) => setNewLR({ ...newLR, consigneePhone: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="To Location"
                value={newLR.to}
                onChange={(e) => setNewLR({ ...newLR, to: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Consignee Address"
                value={newLR.consigneeAddress}
                onChange={(e) => setNewLR({ ...newLR, consigneeAddress: e.target.value })}
              />
            </Grid>

            {/* Vehicle & Driver Details */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main", mt: 2 }}>
                Vehicle & Driver Details
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Vehicle Number"
                value={newLR.vehicleNumber}
                onChange={(e) => setNewLR({ ...newLR, vehicleNumber: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Vehicle Type</InputLabel>
                <Select
                  value={newLR.vehicleType}
                  label="Vehicle Type"
                  onChange={(e) => setNewLR({ ...newLR, vehicleType: e.target.value })}
                >
                  {VEHICLE_TYPES.map((type) => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Driver Name"
                value={newLR.driverName}
                onChange={(e) => setNewLR({ ...newLR, driverName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Driver Phone"
                value={newLR.driverPhone}
                onChange={(e) => setNewLR({ ...newLR, driverPhone: e.target.value })}
              />
            </Grid>

            {/* Shipment Details */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main", mt: 2 }}>
                Shipment Details
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                type="date"
                label="Booking Date"
                value={newLR.bookingDate}
                onChange={(e) => setNewLR({ ...newLR, bookingDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                type="date"
                label="Expected Delivery"
                value={newLR.deliveryDate}
                onChange={(e) => setNewLR({ ...newLR, deliveryDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                type="number"
                label="Package Count"
                value={newLR.packageCount}
                onChange={(e) => setNewLR({ ...newLR, packageCount: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                type="number"
                label="Weight (kg)"
                value={newLR.weight}
                onChange={(e) => setNewLR({ ...newLR, weight: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Goods Description"
                value={newLR.description}
                onChange={(e) => setNewLR({ ...newLR, description: e.target.value })}
              />
            </Grid>

            {/* Payment Details */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, color: "primary.main", mt: 2 }}>
                Payment Details
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Freight Amount"
                value={newLR.freight}
                onChange={(e) => setNewLR({ ...newLR, freight: e.target.value })}
                InputProps={{
                  startAdornment: <Typography variant="body2">₹</Typography>,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Advance Paid"
                value={newLR.advance}
                onChange={(e) => setNewLR({ ...newLR, advance: e.target.value })}
                InputProps={{
                  startAdornment: <Typography variant="body2">₹</Typography>,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Balance Amount"
                value={newLR.balance}
                onChange={(e) => setNewLR({ ...newLR, balance: e.target.value })}
                InputProps={{
                  startAdornment: <Typography variant="body2">₹</Typography>,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Remarks"
                value={newLR.remarks}
                onChange={(e) => setNewLR({ ...newLR, remarks: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewLRDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateLR} variant="contained" startIcon={<Save />}>
            Create LR Entry
          </Button>
        </DialogActions>
      </Dialog>

      {/* View LR Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>View LR Entry Details</DialogTitle>
        <DialogContent>
          {selectedLR && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="LR Number"
                  value={selectedLR.lrNumber}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Booking Date"
                  value={selectedLR.bookingDate}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Consignor"
                  value={selectedLR.consignor}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Consignee"
                  value={selectedLR.consignee}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="From - To"
                  value={`${selectedLR.from} → ${selectedLR.to}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedLR.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Vehicle Number"
                  value={selectedLR.vehicleNumber}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Freight Amount"
                  value={`₹${parseFloat(selectedLR.freight).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print LR
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}