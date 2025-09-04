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
  Autocomplete,
  InputAdornment,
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
  Undo,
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
  Receipt,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for purchase returns
const generateReturnData = () => {
  const suppliers = ['ABC Textiles', 'Fashion Suppliers Ltd', 'Cloth Mart', 'Textile World', 'Premium Fabrics'];
  const reasons = ['Damaged Goods', 'Wrong Item', 'Quality Issues', 'Excess Quantity', 'Defective Product'];
  const statuses = ['Draft', 'Submitted', 'Approved', 'In Transit', 'Completed', 'Rejected'];
  
  return Array.from({ length: 100 }, (_, index) => ({
    id: `RET${String(index + 1).padStart(4, '0')}`,
    returnNo: `RET-2024-${String(index + 1).padStart(4, '0')}`,
    originalPO: `PO-2024-${String(Math.floor(Math.random() * 1000) + 1).padStart(4, '0')}`,
    originalInvoice: `INV-${String(Math.floor(Math.random() * 1000) + 1).padStart(4, '0')}`,
    returnDate: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    supplierName: suppliers[Math.floor(Math.random() * suppliers.length)],
    reason: reasons[Math.floor(Math.random() * reasons.length)],
    returnQuantity: Math.floor(Math.random() * 100) + 1,
    returnValue: (Math.random() * 50000 + 1000).toFixed(2),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    approvedBy: ['Manager', 'Admin', 'Supervisor'][Math.floor(Math.random() * 3)],
    expectedRefund: (Math.random() * 50000 + 1000).toFixed(2),
    actualRefund: Math.random() > 0.5 ? (Math.random() * 50000 + 1000).toFixed(2) : '0.00',
    returnType: ['Full Return', 'Partial Return', 'Exchange'][Math.floor(Math.random() * 3)],
    transportMethod: ['Supplier Pickup', 'Self Transport', 'Courier Service'][Math.floor(Math.random() * 3)],
    warehouseLocation: ['A1', 'B2', 'C3', 'D4'][Math.floor(Math.random() * 4)],
    qualityIssues: Math.random() > 0.7 ? 'Yes' : 'No',
    creditNoteNo: Math.random() > 0.6 ? `CN-${String(index + 1).padStart(4, '0')}` : null,
    processingDays: Math.floor(Math.random() * 15) + 1,
    priority: ['Normal', 'High', 'Urgent'][Math.floor(Math.random() * 3)],
    notes: 'Standard return process',
    createdBy: ['Admin User', 'Purchase Manager', 'Operator'][Math.floor(Math.random() * 3)],
  }));
};

export function PurchaseReturn() {
  const [returnData, setReturnData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showNewReturnDialog, setShowNewReturnDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState(null);
  
  const [newReturn, setNewReturn] = useState({
    originalPO: '',
    supplierName: '',
    reason: 'Damaged Goods',
    returnQuantity: '',
    returnValue: '',
    returnType: 'Full Return',
    transportMethod: 'Supplier Pickup',
    warehouseLocation: 'A1',
    notes: '',
    priority: 'Normal',
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateReturnData();
      setReturnData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'Approved': return 'info';
      case 'In Transit': return 'warning';
      case 'Submitted': return 'primary';
      case 'Draft': return 'default';
      case 'Rejected': return 'error';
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

  const getReturnTypeColor = (type) => {
    switch (type) {
      case 'Full Return': return 'error';
      case 'Partial Return': return 'warning';
      case 'Exchange': return 'info';
      default: return 'default';
    }
  };

  // Enhanced Action Handlers
  const handleViewReturn = (returnItem) => {
    console.log('✅ VIEW ACTION WORKING - Return:', returnItem.returnNo);
    setSelectedReturn(returnItem);
    setShowViewDialog(true);
  };

  const handleEditReturn = (returnItem) => {
    console.log('✅ EDIT ACTION WORKING - Return:', returnItem.returnNo);
    setNewReturn({
      originalPO: returnItem.originalPO,
      supplierName: returnItem.supplierName,
      reason: returnItem.reason,
      returnQuantity: returnItem.returnQuantity.toString(),
      returnValue: returnItem.returnValue,
      returnType: returnItem.returnType,
      transportMethod: returnItem.transportMethod,
      warehouseLocation: returnItem.warehouseLocation,
      notes: returnItem.notes,
      priority: returnItem.priority,
    });
    setShowNewReturnDialog(true);
  };

  const handleDeleteReturn = (returnItem) => {
    console.log('✅ DELETE ACTION WORKING - Return:', returnItem.returnNo);
    if (window.confirm(`Are you sure you want to delete return ${returnItem.returnNo}?`)) {
      alert(`Return ${returnItem.returnNo} has been deleted`);
    }
  };

  const handlePrintReturn = (returnItem) => {
    console.log('✅ PRINT ACTION WORKING - Return:', returnItem.returnNo);
    alert(`Printing return document ${returnItem.returnNo}...`);
  };

  const handleApproveReturn = (returnItem) => {
    console.log('✅ APPROVE ACTION WORKING - Return:', returnItem.returnNo);
    alert(`Return ${returnItem.returnNo} approved for processing`);
  };

  const handleProcessReturn = (returnItem) => {
    console.log('✅ PROCESS ACTION WORKING - Return:', returnItem.returnNo);
    alert(`Processing return ${returnItem.returnNo}...`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected return entries`);
  };

  const handleCreateReturn = () => {
    console.log('Creating new return:', newReturn);
    setShowNewReturnDialog(false);
    alert(`Purchase return created successfully! Return No: RET-2024-${String(returnData.length + 1).padStart(4, '0')}`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewReturn,
    onEdit: handleEditReturn,
    onPrint: handlePrintReturn,
    onApprove: handleApproveReturn,
    onProcess: handleProcessReturn,
    onDelete: handleDeleteReturn,
  };

  // Column definitions for purchase return data
  const columns = [
    {
      field: 'returnNo',
      headerName: 'Return No',
      width: 130,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'returnDate',
      headerName: 'Return Date',
      width: 120,
      type: 'date',
    },
    {
      field: 'originalPO',
      headerName: 'Original PO',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'secondary.main' }}>
          {params.value}
        </Typography>
      ),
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
            {params.row.originalInvoice}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'reason',
      headerName: 'Return Reason',
      width: 140,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          variant="outlined"
          color="warning"
        />
      ),
    },
    {
      field: 'returnType',
      headerName: 'Return Type',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={getReturnTypeColor(params.value)}
          variant="outlined"
        />
      ),
    },
    {
      field: 'returnQuantity',
      headerName: 'Quantity',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'returnValue',
      headerName: 'Return Value',
      width: 130,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'error.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'expectedRefund',
      headerName: 'Expected Refund',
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
      field: 'transportMethod',
      headerName: 'Transport',
      width: 130,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocalShipping sx={{ color: 'info.main', mr: 1, fontSize: 16 }} />
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      ),
    },
    {
      field: 'processingDays',
      headerName: 'Processing Days',
      width: 120,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
    },
    {
      field: 'creditNoteNo',
      headerName: 'Credit Note',
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ 
          fontWeight: 500, 
          color: params.value ? 'success.main' : 'text.secondary',
          fontStyle: params.value ? 'normal' : 'italic'
        }}>
          {params.value || 'Pending'}
        </Typography>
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
          <Tooltip title="Print">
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
          {params.row.status === 'Submitted' && (
            <Tooltip title="Approve">
              <IconButton 
                size="small" 
                color="success"
                onClick={(e) => {
                  e.stopPropagation();
                  actionHandlers.onApprove(params.row);
                }}
              >
                <Check sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
          {params.row.status === 'Approved' && (
            <Tooltip title="Process">
              <IconButton 
                size="small" 
                color="info"
                onClick={(e) => {
                  e.stopPropagation();
                  actionHandlers.onProcess(params.row);
                }}
              >
                <Undo sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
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
      tooltip: 'Return Analytics',
      onClick: () => alert('Return analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Return Settings',
      onClick: () => alert('Return settings coming soon!'),
    },
  ];

  const returnSummary = {
    totalReturns: returnData.length,
    pendingApproval: returnData.filter(item => item.status === 'Submitted').length,
    inProcess: returnData.filter(item => item.status === 'In Transit').length,
    completed: returnData.filter(item => item.status === 'Completed').length,
    totalReturnValue: returnData.reduce((sum, item) => sum + parseFloat(item.returnValue), 0),
    totalRefundValue: returnData.reduce((sum, item) => sum + parseFloat(item.expectedRefund), 0),
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
      {/* Compact Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Undo color="primary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {returnSummary.totalReturns}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Returns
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
                    {returnSummary.pendingApproval}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Pending Approval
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
                <LocalShipping color="info" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {returnSummary.inProcess}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    In Process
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
                    {returnSummary.completed}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Completed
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
                    ₹{returnSummary.totalReturnValue.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Return Value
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
                    ₹{returnSummary.totalRefundValue.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Expected Refund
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
          onClick={() => setShowNewReturnDialog(true)}
          size="small"
        >
          New Return
        </Button>
        <Button
          variant="outlined"
          startIcon={<QrCodeScanner />}
          size="small"
        >
          Scan Product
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
          rows={returnData}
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
          onRowClick={(params) => console.log('Row clicked:', params.row.returnNo)}
          onRowDoubleClick={(params) => handleViewReturn(params.row)}
        />
      </Paper>

      {/* Dialogs */}
      {/* New Return Dialog */}
      <Dialog open={showNewReturnDialog} onClose={() => setShowNewReturnDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Purchase Return</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Original Purchase Order"
                value={newReturn.originalPO}
                onChange={(e) => setNewReturn({...newReturn, originalPO: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Supplier Name"
                value={newReturn.supplierName}
                onChange={(e) => setNewReturn({...newReturn, supplierName: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Return Reason</InputLabel>
                <Select
                  value={newReturn.reason}
                  label="Return Reason"
                  onChange={(e) => setNewReturn({...newReturn, reason: e.target.value})}
                >
                  <MenuItem value="Damaged Goods">Damaged Goods</MenuItem>
                  <MenuItem value="Wrong Item">Wrong Item</MenuItem>
                  <MenuItem value="Quality Issues">Quality Issues</MenuItem>
                  <MenuItem value="Excess Quantity">Excess Quantity</MenuItem>
                  <MenuItem value="Defective Product">Defective Product</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Return Type</InputLabel>
                <Select
                  value={newReturn.returnType}
                  label="Return Type"
                  onChange={(e) => setNewReturn({...newReturn, returnType: e.target.value})}
                >
                  <MenuItem value="Full Return">Full Return</MenuItem>
                  <MenuItem value="Partial Return">Partial Return</MenuItem>
                  <MenuItem value="Exchange">Exchange</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Return Quantity"
                value={newReturn.returnQuantity}
                onChange={(e) => setNewReturn({...newReturn, returnQuantity: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Return Value"
                value={newReturn.returnValue}
                onChange={(e) => setNewReturn({...newReturn, returnValue: e.target.value})}
                InputProps={{
                  startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                }}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Transport Method</InputLabel>
                <Select
                  value={newReturn.transportMethod}
                  label="Transport Method"
                  onChange={(e) => setNewReturn({...newReturn, transportMethod: e.target.value})}
                >
                  <MenuItem value="Supplier Pickup">Supplier Pickup</MenuItem>
                  <MenuItem value="Self Transport">Self Transport</MenuItem>
                  <MenuItem value="Courier Service">Courier Service</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={newReturn.priority}
                  label="Priority"
                  onChange={(e) => setNewReturn({...newReturn, priority: e.target.value})}
                >
                  <MenuItem value="Normal">Normal</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Urgent">Urgent</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Notes"
                value={newReturn.notes}
                onChange={(e) => setNewReturn({...newReturn, notes: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewReturnDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateReturn} variant="contained">
            Create Return
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Return Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Purchase Return Details</DialogTitle>
        <DialogContent>
          {selectedReturn && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Return No"
                  value={selectedReturn.returnNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Original PO"
                  value={selectedReturn.originalPO}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Supplier"
                  value={selectedReturn.supplierName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Return Reason"
                  value={selectedReturn.reason}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Return Value"
                  value={`₹${parseFloat(selectedReturn.returnValue).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedReturn.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Return
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}