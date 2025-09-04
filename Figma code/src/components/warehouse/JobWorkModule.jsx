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
  Work,
  Person,
  Business,
  CalendarToday,
  PictureAsPdf,
  TableChart,
  Description,
  Email,
  Save,
  Send,
  Visibility,
  ContentCopy,
  PaymentOutlined,
  LocalShipping,
  Info,
  AttachMoney,
  Inventory,
  ShoppingBag,
  Store,
  QrCodeScanner,
  Warning,
  AssignmentTurnedIn,
  LocationOn,
  Schedule,
  Assignment,
  PlaylistAddCheck,
  Phone,
  Apartment,
  Factory,
  Engineering,
  Analytics,
  Star,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for job work orders
const generateJobWorkData = () => {
  const contractors = ['ABC Textiles Pvt Ltd', 'Fashion Works', 'Stitch Masters', 'Quality Tailors', 'Precision Crafts'];
  const jobTypes = ['Stitching', 'Embroidery', 'Printing', 'Dyeing', 'Finishing', 'Cutting'];
  const statuses = ['Ordered', 'In Progress', 'Quality Check', 'Completed', 'Delivered', 'Rejected'];
  const priorities = ['High', 'Medium', 'Low'];
  
  return Array.from({ length: 100 }, (_, index) => ({
    id: `JW${String(index + 1).padStart(4, '0')}`,
    jobWorkNo: `JW-2024-${String(index + 1).padStart(4, '0')}`,
    orderDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    contractorName: contractors[Math.floor(Math.random() * contractors.length)],
    contractorContact: '+91 ' + Math.floor(Math.random() * 9000000000 + 1000000000),
    jobType: jobTypes[Math.floor(Math.random() * jobTypes.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    totalItems: Math.floor(Math.random() * 20) + 1,
    totalQuantity: Math.floor(Math.random() * 1000) + 50,
    completedQuantity: Math.floor(Math.random() * 900) + 25,
    estimatedCost: (Math.random() * 50000 + 5000).toFixed(2),
    actualCost: Math.random() > 0.5 ? (Math.random() * 45000 + 4500).toFixed(2) : '0.00',
    status: statuses[Math.floor(Math.random() * statuses.length)],
    expectedDelivery: new Date(Date.now() + Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    deliveredDate: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toLocaleDateString() : null,
    qualityRating: Math.floor(Math.random() * 5) + 1,
    notes: 'Job work as per specifications',
    createdBy: ['Admin User', 'Production Manager', 'Quality Head'][Math.floor(Math.random() * 3)],
    paymentStatus: ['Pending', 'Partially Paid', 'Paid'][Math.floor(Math.random() * 3)],
    completionPercentage: Math.floor(Math.random() * 100),
    sampleApproved: Math.random() > 0.3,
    warehouseLocation: ['A1', 'B2', 'C3', 'D4'][Math.floor(Math.random() * 4)],
  }));
};

const contractorsList = ['ABC Textiles Pvt Ltd', 'Fashion Works', 'Stitch Masters', 'Quality Tailors', 'Precision Crafts'];
const jobTypesList = ['Stitching', 'Embroidery', 'Printing', 'Dyeing', 'Finishing', 'Cutting'];

export function JobWorkModule() {
  const [jobWorkData, setJobWorkData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showNewJobDialog, setShowNewJobDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  
  const [newJobWork, setNewJobWork] = useState({
    contractorName: '',
    contractorContact: '',
    jobType: 'Stitching',
    priority: 'Medium',
    orderDate: new Date().toISOString().split('T')[0],
    expectedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes: '',
    paymentTerms: '30 Days',
    qualityRequirements: '',
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateJobWorkData();
      setJobWorkData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Ordered': return 'info';
      case 'In Progress': return 'primary';
      case 'Quality Check': return 'warning';
      case 'Completed': return 'success';
      case 'Delivered': return 'success';
      case 'Rejected': return 'error';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'error';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'default';
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'error';
      case 'Partially Paid': return 'warning';
      case 'Paid': return 'success';
      default: return 'default';
    }
  };

  // Enhanced Action Handlers
  const handleViewJobWork = (job) => {
    console.log('✅ VIEW ACTION WORKING - Job:', job.jobWorkNo);
    setSelectedJob(job);
    setShowViewDialog(true);
  };

  const handleEditJobWork = (job) => {
    console.log('✅ EDIT ACTION WORKING - Job:', job.jobWorkNo);
    setNewJobWork({
      contractorName: job.contractorName,
      contractorContact: job.contractorContact,
      jobType: job.jobType,
      priority: job.priority,
      orderDate: job.orderDate,
      expectedDelivery: job.expectedDelivery,
      notes: job.notes,
      paymentTerms: '30 Days',
      qualityRequirements: '',
    });
    setShowNewJobDialog(true);
  };

  const handleDeleteJobWork = (job) => {
    console.log('✅ DELETE ACTION WORKING - Job:', job.jobWorkNo);
    if (window.confirm(`Are you sure you want to delete job work ${job.jobWorkNo}?`)) {
      alert(`Job work ${job.jobWorkNo} has been deleted`);
    }
  };

  const handlePrintJobWork = (job) => {
    console.log('✅ PRINT ACTION WORKING - Job:', job.jobWorkNo);
    alert(`Sending job work order ${job.jobWorkNo} to printer...`);
  };

  const handleCompleteJobWork = (job) => {
    console.log('✅ COMPLETE ACTION WORKING - Job:', job.jobWorkNo);
    alert(`Job work ${job.jobWorkNo} marked as completed`);
  };

  const handleQualityCheck = (job) => {
    console.log('✅ QUALITY CHECK ACTION WORKING - Job:', job.jobWorkNo);
    alert(`Quality check initiated for job work ${job.jobWorkNo}`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected job work entries`);
  };

  const handleCreateJobWork = () => {
    console.log('Creating new job work order:', newJobWork);
    setShowNewJobDialog(false);
    alert(`Job work order created successfully! Job No: JW-2024-${String(jobWorkData.length + 1).padStart(4, '0')}`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewJobWork,
    onEdit: handleEditJobWork,
    onPrint: handlePrintJobWork,
    onComplete: handleCompleteJobWork,
    onQualityCheck: handleQualityCheck,
    onDelete: handleDeleteJobWork,
  };

  // Column definitions for job work data
  const columns = [
    {
      field: 'jobWorkNo',
      headerName: 'Job Work No',
      width: 130,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'orderDate',
      headerName: 'Order Date',
      width: 120,
      type: 'date',
    },
    {
      field: 'contractorName',
      headerName: 'Contractor',
      width: 160,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.contractorContact}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'jobType',
      headerName: 'Job Type',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          variant="outlined"
          color="primary"
        />
      ),
    },
    {
      field: 'expectedDelivery',
      headerName: 'Expected Delivery',
      width: 140,
      type: 'date',
    },
    {
      field: 'progress',
      headerName: 'Progress',
      width: 160,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
            {params.row.completedQuantity}/{params.row.totalQuantity}
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={(params.row.completedQuantity / params.row.totalQuantity) * 100} 
            sx={{ height: 6, borderRadius: 3 }}
            color={(params.row.completedQuantity / params.row.totalQuantity) >= 1 ? 'success' : 'primary'}
          />
        </Box>
      ),
    },
    {
      field: 'estimatedCost',
      headerName: 'Estimated Cost',
      width: 130,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'warning.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'actualCost',
      headerName: 'Actual Cost',
      width: 130,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ 
          fontWeight: 500, 
          color: parseFloat(params.value) > 0 ? 'success.main' : 'text.secondary'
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
      field: 'qualityRating',
      headerName: 'Quality',
      width: 100,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i}
              sx={{ 
                fontSize: 14, 
                color: i < params.value ? 'warning.main' : 'grey.300' 
              }} 
            />
          ))}
          <Typography variant="caption" sx={{ ml: 0.5 }}>
            {params.value}/5
          </Typography>
        </Box>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value)}
          size="small"
        />
      ),
    },
    {
      field: 'paymentStatus',
      headerName: 'Payment',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getPaymentStatusColor(params.value)}
          size="small"
          variant="outlined"
        />
      ),
    },
    {
      field: 'sampleApproved',
      headerName: 'Sample',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value ? 'Approved' : 'Pending'}
          color={params.value ? 'success' : 'warning'}
          size="small"
          variant="outlined"
        />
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
          {params.row.status === 'In Progress' && (
            <Tooltip title="Quality Check">
              <IconButton 
                size="small" 
                color="warning"
                onClick={(e) => {
                  e.stopPropagation();
                  actionHandlers.onQualityCheck(params.row);
                }}
              >
                <Assignment sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
          {params.row.status === 'Quality Check' && (
            <Tooltip title="Complete">
              <IconButton 
                size="small" 
                color="success"
                onClick={(e) => {
                  e.stopPropagation();
                  actionHandlers.onComplete(params.row);
                }}
              >
                <Check sx={{ fontSize: 16 }} />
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
      tooltip: 'Job Work Analytics',
      onClick: () => alert('Job work analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Job Work Settings',
      onClick: () => alert('Job work settings coming soon!'),
    },
  ];

  const jobWorkSummary = {
    totalJobs: jobWorkData.length,
    inProgress: jobWorkData.filter(item => item.status === 'In Progress').length,
    completed: jobWorkData.filter(item => item.status === 'Completed').length,
    delivered: jobWorkData.filter(item => item.status === 'Delivered').length,
    totalValue: jobWorkData.reduce((sum, item) => sum + parseFloat(item.estimatedCost), 0),
    averageRating: jobWorkData.length > 0 ? (jobWorkData.reduce((sum, item) => sum + item.qualityRating, 0) / jobWorkData.length).toFixed(1) : 0,
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
      {/* Compact Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Work color="primary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {jobWorkSummary.totalJobs}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Jobs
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
                <Engineering color="info" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {jobWorkSummary.inProgress}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    In Progress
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
                <Check color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {jobWorkSummary.completed}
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
                <LocalShipping color="secondary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {jobWorkSummary.delivered}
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
                <AttachMoney color="warning" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    ₹{jobWorkSummary.totalValue.toLocaleString()}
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
                <Star color="warning" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {jobWorkSummary.averageRating}/5
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Avg Rating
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
          onClick={() => setShowNewJobDialog(true)}
          size="small"
        >
          Create Job Work
        </Button>
        <Button
          variant="outlined"
          startIcon={<Factory />}
          size="small"
        >
          Contractors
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
          rows={jobWorkData}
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
          onRowClick={(params) => console.log('Row clicked:', params.row.jobWorkNo)}
          onRowDoubleClick={(params) => handleViewJobWork(params.row)}
        />
      </Paper>

      {/* Dialogs */}
      {/* New Job Work Dialog */}
      <Dialog open={showNewJobDialog} onClose={() => setShowNewJobDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Create New Job Work Order</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Autocomplete
                options={contractorsList}
                value={newJobWork.contractorName}
                onChange={(e, newValue) => setNewJobWork({...newJobWork, contractorName: newValue || ''})}
                renderInput={(params) => (
                  <TextField {...params} label="Contractor Name" required />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Contractor Contact"
                value={newJobWork.contractorContact}
                onChange={(e) => setNewJobWork({...newJobWork, contractorContact: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Job Type</InputLabel>
                <Select
                  value={newJobWork.jobType}
                  label="Job Type"
                  onChange={(e) => setNewJobWork({...newJobWork, jobType: e.target.value})}
                >
                  {jobTypesList.map(type => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={newJobWork.priority}
                  label="Priority"
                  onChange={(e) => setNewJobWork({...newJobWork, priority: e.target.value})}
                >
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Order Date"
                value={newJobWork.orderDate}
                onChange={(e) => setNewJobWork({...newJobWork, orderDate: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Expected Delivery"
                value={newJobWork.expectedDelivery}
                onChange={(e) => setNewJobWork({...newJobWork, expectedDelivery: e.target.value})}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Quality Requirements"
                value={newJobWork.qualityRequirements}
                onChange={(e) => setNewJobWork({...newJobWork, qualityRequirements: e.target.value})}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Notes"
                value={newJobWork.notes}
                onChange={(e) => setNewJobWork({...newJobWork, notes: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowNewJobDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateJobWork} variant="contained">
            Create Job Work Order
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Job Work Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Job Work Details</DialogTitle>
        <DialogContent>
          {selectedJob && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Job Work No"
                  value={selectedJob.jobWorkNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Contractor"
                  value={selectedJob.contractorName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Job Type"
                  value={selectedJob.jobType}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedJob.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Progress"
                  value={`${selectedJob.completedQuantity}/${selectedJob.totalQuantity} (${((selectedJob.completedQuantity / selectedJob.totalQuantity) * 100).toFixed(1)}%)`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Quality Rating"
                  value={`${selectedJob.qualityRating}/5 stars`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Estimated Cost"
                  value={`₹${parseFloat(selectedJob.estimatedCost).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Payment Status"
                  value={selectedJob.paymentStatus}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Job Order
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}