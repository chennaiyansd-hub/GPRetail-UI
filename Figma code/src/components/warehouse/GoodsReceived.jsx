import { useState, useEffect } from 'react';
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
  LinearProgress,
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
  GetApp as Download,
  Print,
  Refresh,
  Settings,
  MoreVert,
  Edit,
  Delete,
  Check,
  Close,
  Receipt,
  CheckCircle,
  Visibility,
  AttachMoney,
  Inventory,
  LocalShipping,
  Warning,
  AssignmentTurnedIn,
  LocationOn,
  Schedule,
  Analytics,
  QrCodeScanner,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for goods received
const generateGoodsData = () => {
  const suppliers = ['ABC Textiles', 'Fashion Suppliers Ltd', 'Cloth Mart', 'Textile World', 'Premium Fabrics'];
  const statuses = ['Pending Inspection', 'Inspected', 'Accepted', 'Rejected', 'Partially Accepted'];
  const transporters = ['Blue Dart', 'Fedex', 'DTDC', 'Self Transport', 'Supplier Vehicle'];
  
  return Array.from({ length: 150 }, (_, index) => ({
    id: `GRN${String(index + 1).padStart(4, '0')}`,
    grnNo: `GRN-2024-${String(index + 1).padStart(4, '0')}`,
    poNo: `PO-2024-${String(index + 1).padStart(4, '0')}`,
    receivedDate: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    supplierName: suppliers[Math.floor(Math.random() * suppliers.length)],
    transporterName: transporters[Math.floor(Math.random() * transporters.length)],
    vehicleNo: 'TN' + Math.floor(Math.random() * 100) + 'AB' + Math.floor(Math.random() * 9999),
    driverName: ['Ravi Kumar', 'Suresh Singh', 'Prakash Reddy'][Math.floor(Math.random() * 3)],
    driverPhone: '+91 ' + Math.floor(Math.random() * 9000000000 + 1000000000),
    totalQuantity: Math.floor(Math.random() * 1000) + 100,
    receivedQuantity: Math.floor(Math.random() * 1000) + 100,
    totalAmount: (Math.random() * 100000 + 10000).toFixed(2),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    inspectedBy: ['John Doe', 'Jane Smith', 'Mike Johnson'][Math.floor(Math.random() * 3)],
    notes: 'Goods received in good condition',
    items: Math.floor(Math.random() * 10) + 1,
    warehouseLocation: ['A1', 'B2', 'C3', 'D4'][Math.floor(Math.random() * 4)],
    invoiceNo: `INV-${String(index + 1).padStart(4, '0')}`,
    inspectionDate: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toLocaleDateString() : null,
    priority: ['Normal', 'High', 'Urgent'][Math.floor(Math.random() * 3)],
  }));
};

export function GoodsReceived() {
  const [goodsData, setGoodsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showNewGRNDialog, setShowNewGRNDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedGoods, setSelectedGoods] = useState(null);
  
  const [newGRN, setNewGRN] = useState({
    poNo: '',
    supplierName: '',
    transporterName: '',
    vehicleNo: '',
    driverName: '',
    driverPhone: '',
    receivedDate: new Date().toISOString().split('T')[0],
    invoiceNo: '',
    notes: '',
    warehouseLocation: 'A1',
    inspectedBy: '',
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateGoodsData();
      setGoodsData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending Inspection': return 'warning';
      case 'Inspected': return 'info';
      case 'Accepted': return 'success';
      case 'Rejected': return 'error';
      case 'Partially Accepted': return 'warning';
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

  // Enhanced Action Handlers
  const handleViewGoods = (goods) => {
    console.log('✅ VIEW ACTION WORKING - GRN:', goods.grnNo);
    setSelectedGoods(goods);
    setShowViewDialog(true);
  };

  const handleEditGoods = (goods) => {
    console.log('✅ EDIT ACTION WORKING - GRN:', goods.grnNo);
    setNewGRN({
      poNo: goods.poNo,
      supplierName: goods.supplierName,
      transporterName: goods.transporterName,
      vehicleNo: goods.vehicleNo,
      driverName: goods.driverName,
      driverPhone: goods.driverPhone,
      receivedDate: goods.receivedDate,
      invoiceNo: goods.invoiceNo,
      notes: goods.notes,
      warehouseLocation: goods.warehouseLocation,
      inspectedBy: goods.inspectedBy,
    });
    setShowNewGRNDialog(true);
  };

  const handleDeleteGoods = (goods) => {
    console.log('✅ DELETE ACTION WORKING - GRN:', goods.grnNo);
    if (window.confirm(`Are you sure you want to delete GRN ${goods.grnNo}?`)) {
      alert(`GRN ${goods.grnNo} has been deleted`);
    }
  };

  const handlePrintGRN = (goods) => {
    console.log('✅ PRINT ACTION WORKING - GRN:', goods.grnNo);
    alert(`Sending GRN ${goods.grnNo} to printer...`);
  };

  const handleAcceptGoods = (goods) => {
    console.log('✅ ACCEPT ACTION WORKING - GRN:', goods.grnNo);
    alert(`Goods ${goods.grnNo} accepted and moved to inventory`);
  };

  const handleRejectGoods = (goods) => {
    console.log('✅ REJECT ACTION WORKING - GRN:', goods.grnNo);
    alert(`Goods ${goods.grnNo} rejected and return process initiated`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected GRN entries`);
  };

  const handleCreateGRN = () => {
    console.log('Creating new GRN:', newGRN);
    setShowNewGRNDialog(false);
    alert(`GRN created successfully! GRN No: GRN-2024-${String(goodsData.length + 1).padStart(4, '0')}`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewGoods,
    onEdit: handleEditGoods,
    onPrint: handlePrintGRN,
    onAccept: handleAcceptGoods,
    onReject: handleRejectGoods,
    onDelete: handleDeleteGoods,
  };

  // Column definitions for goods received data
  const columns = [
    {
      field: 'grnNo',
      headerName: 'GRN No',
      width: 130,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'poNo',
      headerName: 'PO No',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'secondary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'receivedDate',
      headerName: 'Received Date',
      width: 120,
      type: 'date',
    },
    {
      field: 'supplierName',
      headerName: 'Supplier',
      width: 160,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Invoice: {params.row.invoiceNo}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'transporterName',
      headerName: 'Transporter',
      width: 140,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocalShipping sx={{ color: 'info.main', mr: 1, fontSize: 16 }} />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {params.value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {params.row.vehicleNo}
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      field: 'quantities',
      headerName: 'Quantity Progress',
      width: 160,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
            {params.row.receivedQuantity}/{params.row.totalQuantity}
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={(params.row.receivedQuantity / params.row.totalQuantity) * 100} 
            sx={{ height: 6, borderRadius: 3 }}
            color={params.row.receivedQuantity === params.row.totalQuantity ? 'success' : 'primary'}
          />
        </Box>
      ),
    },
    {
      field: 'totalAmount',
      headerName: 'Total Amount',
      width: 130,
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
      width: 140,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value)}
          size="small"
        />
      ),
    },
    {
      field: 'inspectedBy',
      headerName: 'Inspected By',
      width: 120,
    },
    {
      field: 'warehouseLocation',
      headerName: 'Location',
      width: 100,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocationOn sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 220,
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
                actionHandlers.onView(params.row);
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
                actionHandlers.onEdit(params.row);
              }}
            >
              <Edit sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Print GRN">
            <IconButton 
              size="small" 
              color="secondary"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onPrint(params.row);
              }}
            >
              <Print sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          {params.row.status === 'Pending Inspection' && (
            <>
              <Tooltip title="Accept">
                <IconButton 
                  size="small" 
                  color="success"
                  onClick={(e) => {
                    e.stopPropagation();
                    actionHandlers.onAccept(params.row);
                  }}
                >
                  <Check sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Reject">
                <IconButton 
                  size="small" 
                  color="error"
                  onClick={(e) => {
                    e.stopPropagation();
                    actionHandlers.onReject(params.row);
                  }}
                >
                  <Close sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
            </>
          )}
          <Tooltip title="Delete">
            <IconButton 
              size="small" 
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onDelete(params.row);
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
      tooltip: 'GRN Analytics',
      onClick: () => alert('GRN analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'GRN Settings',
      onClick: () => alert('GRN settings coming soon!'),
    },
  ];

  const goodsSummary = {
    totalReceipts: goodsData.length,
    pendingInspection: goodsData.filter(item => item.status === 'Pending Inspection').length,
    acceptedGoods: goodsData.filter(item => item.status === 'Accepted').length,
    rejectedGoods: goodsData.filter(item => item.status === 'Rejected').length,
    totalValue: goodsData.reduce((sum, item) => sum + parseFloat(item.totalAmount), 0),
    avgAcceptanceRate: goodsData.length > 0 ? (goodsData.filter(item => item.status === 'Accepted').length / goodsData.length * 100).toFixed(1) : 0,
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
      {/* Compact Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <CheckCircle color="primary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {goodsSummary.totalReceipts}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Receipts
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
                    {goodsSummary.pendingInspection}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Pending Inspection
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
                <AssignmentTurnedIn color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {goodsSummary.acceptedGoods}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Accepted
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
                <Warning color="error" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {goodsSummary.rejectedGoods}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Rejected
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
                <AttachMoney color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    ₹{goodsSummary.totalValue.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Value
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
                <Analytics color="info" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {goodsSummary.avgAcceptanceRate}%
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Acceptance Rate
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
          onClick={() => setShowNewGRNDialog(true)}
          size="small"
        >
          New GRN
        </Button>
        <Button
          variant="outlined"
          startIcon={<QrCodeScanner />}
          size="small"
        >
          Scan Barcode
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

      {/* Enhanced DataGrid with Header Right-Click */}
      <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
        {loading && <LinearProgress />}
        
        <EnhancedDataGrid
          rows={goodsData}
          columns={columns}
          loading={loading}
          checkboxSelection={true}
          onSelectionModelChange={setSelectionModel}
          onBulkAction={handleBulkAction}
          additionalToolbarActions={additionalToolbarActions}
          pageSize={25}
          pageSizeOptions={[10, 25, 50, 100]}
          density="standard"
          getRowId={(row) => row.id}
          onRowClick={(params) => console.log('Row clicked:', params.row.grnNo)}
          onRowDoubleClick={(params) => handleViewGoods(params.row)}
        />
      </Paper>

      {/* Dialogs */}
      {/* New GRN Dialog */}
      <Dialog open={showNewGRNDialog} onClose={() => setShowNewGRNDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Create New Goods Receipt Note (GRN)</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Purchase Order No"
                value={newGRN.poNo}
                onChange={(e) => setNewGRN({...newGRN, poNo: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Supplier Name"
                value={newGRN.supplierName}
                onChange={(e) => setNewGRN({...newGRN, supplierName: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Transporter Name"
                value={newGRN.transporterName}
                onChange={(e) => setNewGRN({...newGRN, transporterName: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Vehicle Number"
                value={newGRN.vehicleNo}
                onChange={(e) => setNewGRN({...newGRN, vehicleNo: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Driver Name"
                value={newGRN.driverName}
                onChange={(e) => setNewGRN({...newGRN, driverName: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Driver Phone"
                value={newGRN.driverPhone}
                onChange={(e) => setNewGRN({...newGRN, driverPhone: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Received Date"
                value={newGRN.receivedDate}
                onChange={(e) => setNewGRN({...newGRN, receivedDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Invoice Number"
                value={newGRN.invoiceNo}
                onChange={(e) => setNewGRN({...newGRN, invoiceNo: e.target.value})}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Notes"
                value={newGRN.notes}
                onChange={(e) => setNewGRN({...newGRN, notes: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewGRNDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateGRN} variant="contained">
            Create GRN
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Goods Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Goods Receipt Details</DialogTitle>
        <DialogContent>
          {selectedGoods && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="GRN No"
                  value={selectedGoods.grnNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="PO No"
                  value={selectedGoods.poNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Supplier Name"
                  value={selectedGoods.supplierName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedGoods.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Quantity Received"
                  value={`${selectedGoods.receivedQuantity}/${selectedGoods.totalQuantity}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Total Amount"
                  value={`₹${parseFloat(selectedGoods.totalAmount).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print GRN
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}