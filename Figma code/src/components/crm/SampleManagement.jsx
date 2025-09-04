import { useState, useEffect, useCallback, useRef } from 'react';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Grid,
  Card,
  CardContent,
  Stack,
  InputAdornment,
  Menu,
  ListItemIcon,
  ListItemText,
  Collapse,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Divider,
  Tooltip,
  Popover,
  RadioGroup,
  Radio,
  Alert,
  Snackbar,
  LinearProgress
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  Visibility,
  CheckCircle,
  Schedule,
  FilterList,
  Download,
  ViewColumn,
  Close,
  ManageAccounts,
  FirstPage,
  LastPage,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  FilterAlt,
  VisibilityOff,
  ArrowUpward,
  ArrowDownward,
  Warning,
  Print,
  Tune,
  MoreVert,
  Assignment,
  LocalShipping,
  Approval,
  ThumbUp,
  ThumbDown,
  Inventory,
  Send,
  TrendingUp,
  Palette,
  Star,
  PendingActions,
  GetApp,
  EmailOutlined,
  CloudDownload
} from '@mui/icons-material';

// Constants for sample management
const initialTableColumns = [
  { id: 'sampleId', label: 'Sample ID', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'customerName', label: 'Customer Name', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'sampleType', label: 'Sample Type', minWidth: 150, width: 150, sortable: true, filterable: true, visible: true },
  { id: 'pattern', label: 'Pattern', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'status', label: 'Status', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'purpose', label: 'Purpose', minWidth: 140, width: 140, sortable: true, filterable: true, visible: true },
  { id: 'salesRep', label: 'Sales Rep', minWidth: 130, width: 130, sortable: true, filterable: true, visible: true },
  { id: 'sentDate', label: 'Sent Date', minWidth: 110, width: 110, sortable: true, filterable: false, visible: true },
  { id: 'conversion', label: 'Conversion', minWidth: 120, width: 120, sortable: true, filterable: false, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 320, width: 320, sortable: false, filterable: false, visible: true }
];

const filterOperators = [
  { value: 'contains', label: 'Contains' },
  { value: 'equals', label: 'Equals' },
  { value: 'startsWith', label: 'Starts with' },
  { value: 'endsWith', label: 'Ends with' },
  { value: 'isEmpty', label: 'Is empty' },
  { value: 'isNotEmpty', label: 'Is not empty' }
];

const initialSampleForm = {
  sampleId: '',
  customerName: '',
  sampleType: '',
  pattern: '',
  color: '',
  status: '',
  purpose: '',
  salesRep: '',
  sentDate: '',
  expectedReturn: '',
  quantity: '',
  cost: '',
  trackingNumber: '',
  feedback: '',
  notes: ''
};

const statuses = ['Sent', 'Delivered', 'Approved', 'Rejected', 'Pending Review', 'Returned'];
const sampleTypes = ['Cotton Fabric', 'Silk Fabric', 'Polyester Blend', 'Wool Fabric', 'Linen Fabric', 'Denim Fabric', 'Crepe Fabric'];
const patterns = ['Solid', 'Striped', 'Floral', 'Geometric', 'Abstract', 'Checked', 'Polka Dot', 'Paisley'];
const purposes = ['New Product', 'Quality Check', 'Color Match', 'Bulk Order', 'Custom Design', 'R&D Testing', 'Customer Trial'];
const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange', 'Pink', 'Black', 'White', 'Navy', 'Maroon', 'Teal'];
const salesReps = [
  'John Smith', 'Sarah Johnson', 'Mike Wilson', 'Lisa Brown', 'David Jones',
  'Emma Davis', 'Chris Miller', 'Anna Taylor', 'Tom Anderson', 'Kate Wilson',
  'Alex Rodriguez', 'Maria Garcia', 'James Thompson', 'Nicole White', 'Ryan Lee'
];

const customerNames = [
  'Fashion Hub Ltd.', 'Style Boutique', 'Trendy Textiles', 'Elite Fashion', 
  'Modern Wear Co.', 'Classic Clothing', 'Urban Style', 'Fabric World',
  'Textile Empire', 'Cotton Craft', 'Silk Route', 'Fashion Forward',
  'Weave Masters', 'Thread & Needle', 'Garment Gallery', 'Fabric Fantasy'
];

// Generate sample data - Enhanced with more realistic business data
const generateSampleData = () => {
  return Array.from({ length: 15432 }, (_, index) => ({
    id: index + 1,
    sampleId: `SAM${String(index + 1).padStart(5, '0')}`,
    customerName: customerNames[Math.floor(Math.random() * customerNames.length)],
    sampleType: sampleTypes[Math.floor(Math.random() * sampleTypes.length)],
    pattern: patterns[Math.floor(Math.random() * patterns.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    purpose: purposes[Math.floor(Math.random() * purposes.length)],
    salesRep: salesReps[Math.floor(Math.random() * salesReps.length)],
    sentDate: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    expectedReturn: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    quantity: Math.floor(Math.random() * 20) + 1,
    cost: (Math.random() * 1000 + 50).toFixed(2),
    trackingNumber: `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    feedback: Math.random() > 0.5 ? ['Excellent quality', 'Good color match', 'Need adjustments', 'Perfect for our needs'][Math.floor(Math.random() * 4)] : '',
    conversionProbability: Math.floor(Math.random() * 100) + 1,
    dimensions: `${(Math.random() * 10 + 1).toFixed(1)}m x ${(Math.random() * 2 + 0.5).toFixed(1)}m`,
    weight: (Math.random() * 5 + 0.1).toFixed(2),
    createdDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastModified: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
    estimatedValue: (Math.random() * 100000 + 10000).toFixed(2)
  }));
};

// Helper functions
const getStatusChip = (status) => {
  const colors = {
    'Sent': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
    'Delivered': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ba68c8' },
    'Approved': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
    'Rejected': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' },
    'Pending Review': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Returned': { bg: '#fafafa', color: '#616161', border: '#bdbdbd' }
  };
  
  const colorConfig = colors[status] || colors['Sent'];
  
  return {
    fontSize: '0.75rem',
    fontWeight: 500,
    minWidth: 80,
    bgcolor: colorConfig.bg,
    color: colorConfig.color,
    borderColor: colorConfig.border,
    '& .MuiChip-label': {
      px: 1
    }
  };
};

const handleExportData = (filteredData) => {
  const csvContent = "data:text/csv;charset=utf-8," 
    + "Sample ID,Customer Name,Sample Type,Pattern,Color,Status,Purpose,Sales Rep,Sent Date,Conversion Probability\n"
    + filteredData.map(sample => 
        [sample.sampleId, sample.customerName, sample.sampleType, sample.pattern, sample.color,
         sample.status, sample.purpose, sample.salesRep, sample.sentDate, sample.conversionProbability].join(",")
      ).join("\n");
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "sample_management_export.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Delete Confirmation Dialog Component
function DeleteSampleDialog({ open, sample, onClose, onConfirm }) {
  if (!sample) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }
      }}
    >
      <DialogTitle sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        pb: 1,
        borderBottom: '1px solid #e0e0e0'
      }}>
        <Warning sx={{ color: '#f57c00', fontSize: 28 }} />
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
            Delete Sample
          </Typography>
          <Typography variant="body2" sx={{ color: '#666666', mt: 0.5 }}>
            This action cannot be undone
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <DialogContentText sx={{ mb: 3, fontSize: '0.95rem', color: '#444444' }}>
          Are you sure you want to delete this sample? All associated data will be permanently removed.
        </DialogContentText>

        <Paper sx={{ 
          p: 2, 
          bgcolor: '#fafafa', 
          border: '1px solid #e0e0e0',
          borderRadius: 2 
        }}>
          <Typography variant="subtitle2" sx={{ 
            color: '#42a5f5', 
            fontWeight: 600, 
            mb: 2,
            fontSize: '0.875rem'
          }}>
            Sample Details
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Sample ID
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {sample.sampleId}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Customer Name
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {sample.customerName}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Sample Type
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {sample.sampleType}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Pattern
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {sample.pattern}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Purpose
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {sample.purpose}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Conversion Probability
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#2e7d32' }}>
                {sample.conversionProbability}%
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 1, justifyContent: 'flex-end' }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderColor: '#e0e0e0',
            color: '#666666',
            textTransform: 'none',
            px: 3,
            '&:hover': {
              borderColor: '#42a5f5',
              bgcolor: 'rgba(66, 165, 245, 0.04)'
            }
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            onConfirm(sample);
            onClose();
          }}
          variant="contained"
          sx={{
            bgcolor: '#f44336',
            color: 'white',
            textTransform: 'none',
            px: 3,
            '&:hover': {
              bgcolor: '#d32f2f'
            }
          }}
        >
          Delete Sample
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// Enhanced Column Management Dialog Component
function EnhancedColumnManager({ open, columns, onClose, onColumnsChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [localColumns, setLocalColumns] = useState(columns);

  useEffect(() => {
    setLocalColumns(columns);
  }, [columns]);

  const filteredColumns = localColumns.filter(col => 
    col.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleColumn = (columnId) => {
    const updatedColumns = localColumns.map(col =>
      col.id === columnId ? { ...col, visible: !col.visible } : col
    );
    setLocalColumns(updatedColumns);
  };

  const handleShowAll = () => {
    const updatedColumns = localColumns.map(col => ({ ...col, visible: true }));
    setLocalColumns(updatedColumns);
  };

  const handleHideAll = () => {
    const updatedColumns = localColumns.map(col => 
      col.id === 'actions' ? col : { ...col, visible: false }
    );
    setLocalColumns(updatedColumns);
  };

  const handleReset = () => {
    setLocalColumns(initialTableColumns);
    setSearchTerm('');
  };

  const handleApply = () => {
    onColumnsChange(localColumns);
    onClose();
  };

  if (!open) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 400,
          maxWidth: 400,
          borderRadius: 3,
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
        }
      }}
    >
      <DialogTitle sx={{ 
        pb: 2, 
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ViewColumn sx={{ color: '#42a5f5', fontSize: 20 }} />
          <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
            Manage Columns
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small">
          <Close sx={{ fontSize: 20 }} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ p: 2, borderBottom: '1px solid #f0f0f0' }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search columns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ fontSize: 18, color: '#42a5f5' }} />
                </InputAdornment>
              ),
              sx: {
                borderRadius: 2,
                bgcolor: '#f8f9fa',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#42a5f5'
                }
              }
            }}
          />
        </Box>

        <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
          {filteredColumns.map((column) => (
            <Box
              key={column.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                p: 2,
                borderBottom: '1px solid #f5f5f5',
                '&:hover': {
                  bgcolor: 'rgba(66, 165, 245, 0.04)'
                }
              }}
            >
              <Checkbox
                checked={column.visible}
                onChange={() => handleToggleColumn(column.id)}
                disabled={column.id === 'actions'}
                sx={{
                  color: '#42a5f5',
                  '&.Mui-checked': {
                    color: '#42a5f5'
                  }
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  ml: 1,
                  fontWeight: 500,
                  color: column.id === 'actions' ? '#999' : '#2c2c2c'
                }}
              >
                {column.label}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ 
          p: 2, 
          borderTop: '1px solid #f0f0f0',
          bgcolor: '#fafafa',
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}>
          <Checkbox
            indeterminate={
              localColumns.filter(col => col.id !== 'actions' && col.visible).length > 0 &&
              localColumns.filter(col => col.id !== 'actions' && col.visible).length < 
              localColumns.filter(col => col.id !== 'actions').length
            }
            checked={localColumns.filter(col => col.id !== 'actions').every(col => col.visible)}
            onChange={(e) => e.target.checked ? handleShowAll() : handleHideAll()}
            sx={{
              color: '#42a5f5',
              '&.Mui-checked': {
                color: '#42a5f5'
              }
            }}
          />
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#2c2c2c' }}>
            Show/Hide All
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Button
            onClick={handleReset}
            size="small"
            sx={{
              color: '#666',
              textTransform: 'none',
              fontSize: '0.75rem'
            }}
          >
            Reset
          </Button>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1, borderTop: '1px solid #e0e0e0' }}>
        <Button
          onClick={onClose}
          variant="outlined"
          size="small"
          sx={{
            borderColor: '#e0e0e0',
            color: '#666666',
            textTransform: 'none'
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleApply}
          variant="contained"
          size="small"
          sx={{
            bgcolor: '#42a5f5',
            textTransform: 'none',
            px: 3
          }}
        >
          Apply
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// Column Filter Popover
function RobustColumnFilterPopover({ 
  anchorEl,
  column, 
  onClose, 
  onApplyFilter, 
  currentFilters = []
}) {
  const [operator, setOperator] = useState('contains');
  const [filterValue, setFilterValue] = useState('');

  useEffect(() => {
    if (column) {
      const existingFilter = currentFilters.find(f => f.column === column.id);
      if (existingFilter) {
        setOperator(existingFilter.operator || 'contains');
        setFilterValue(existingFilter.value || '');
      } else {
        setOperator('contains');
        setFilterValue('');
      }
    }
  }, [column, currentFilters]);

  useEffect(() => {
    if (!column) return;

    if (filterValue.trim()) {
      onApplyFilter(column.id, operator, filterValue.trim());
    } else {
      onApplyFilter(column.id, '', '');
    }
  }, [filterValue, operator, column, onApplyFilter]);

  if (!column || !anchorEl) return null;

  return (
    <Popover
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      disableAutoFocus
      disableEnforceFocus
      disableRestoreFocus
      slotProps={{
        paper: {
          sx: {
            width: 280,
            borderRadius: 2,
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            border: '1px solid #e0e0e0',
            mt: 0.5,
            zIndex: 1400,
          }
        }
      }}
    >
      <Box sx={{ p: 2 }}>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          mb: 2,
          pb: 1.5,
          borderBottom: '1px solid #f0f0f0'
        }}>
          <Typography variant="subtitle2" sx={{ 
            fontWeight: 600, 
            color: '#2c2c2c',
            fontSize: '0.875rem'
          }}>
            Filter: {column.label}
          </Typography>
          <IconButton 
            size="small" 
            onClick={onClose}
            sx={{ p: 0.5 }}
          >
            <Close sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>

        <Stack spacing={1.5}>
          <FormControl size="small" fullWidth>
            <InputLabel sx={{ fontSize: '0.8125rem' }}>Operator</InputLabel>
            <Select
              value={operator}
              label="Operator"
              onChange={(e) => setOperator(e.target.value)}
              sx={{
                fontSize: '0.8125rem',
                height: 36,
                bgcolor: '#f8f9fa',
                '& .MuiSelect-select': {
                  py: 0.5
                }
              }}
            >
              {filterOperators.map((op) => (
                <MenuItem key={op.value} value={op.value} sx={{ fontSize: '0.8125rem' }}>
                  {op.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            size="small"
            placeholder="Enter filter value..."
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
            autoFocus
            sx={{
              '& .MuiOutlinedInput-root': {
                fontSize: '0.8125rem',
                height: 36,
                bgcolor: '#f8f9fa',
                '& fieldset': {
                  borderColor: '#e0e0e0'
                },
                '&:hover fieldset': {
                  borderColor: '#42a5f5'
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#42a5f5'
                }
              }
            }}
          />

          {filterValue && (
            <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1 }}>
              <Button
                size="small"
                onClick={() => setFilterValue('')}
                sx={{
                  color: '#666',
                  fontSize: '0.75rem',
                  textTransform: 'none',
                  px: 2,
                  '&:hover': {
                    bgcolor: 'rgba(0,0,0,0.04)'
                  }
                }}
              >
                Clear Filter
              </Button>
            </Box>
          )}
        </Stack>
      </Box>
    </Popover>
  );
}

export function SampleManagement({ onNavigationChange, onBack }) {
  const [sampleData, setSampleData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('sampleId');
  const [sortDirection, setSortDirection] = useState('asc');
  const [tableColumns, setTableColumns] = useState(initialTableColumns);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'add', 'edit', 'view'
  const [selectedSample, setSelectedSample] = useState(null);
  
  // UI State
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [manageColumnsDialogOpen, setManageColumnsDialogOpen] = useState(false);
  
  // Delete Dialog State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [sampleToDelete, setSampleToDelete] = useState(null);
  
  // Enhanced Filter State
  const [filterConditions, setFilterConditions] = useState([]);
  const [newFilterColumn, setNewFilterColumn] = useState('');
  const [newFilterOperator, setNewFilterOperator] = useState('contains');
  const [newFilterValue, setNewFilterValue] = useState('');
  
  // Context menu state
  const [contextMenu, setContextMenu] = useState(null);
  const [selectedColumn, setSelectedColumn] = useState(null);

  // Column hover state for showing filter icons
  const [hoveredColumn, setHoveredColumn] = useState(null);

  // Header filter popover state
  const [filterPopoverAnchorEl, setFilterPopoverAnchorEl] = useState(null);
  const [filterPopoverColumn, setFilterPopoverColumn] = useState(null);

  // Column resizing state
  const [resizing, setResizing] = useState(false);
  const [resizeColumn, setResizeColumn] = useState(null);
  const [startX, setStartX] = useState(0);
  const [startWidth, setStartWidth] = useState(0);

  // Table container ref for positioning context
  const tableContainerRef = useRef(null);

  // Notification state
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

  // Form state for Add/Edit/View Sample
  const [sampleForm, setSampleForm] = useState({
    sampleId: '',
    customerName: '',
    sampleType: '',
    pattern: '',
    color: '',
    status: '',
    purpose: '',
    salesRep: '',
    sentDate: '',
    expectedReturn: '',
    quantity: '',
    cost: '',
    trackingNumber: '',
    feedback: '',
    notes: ''
  });

  // Enhanced navigation handler for going back to Sample Management list
  const handleBackToList = useCallback(() => {
    setCurrentView('list');
    setSelectedSample(null);
    // Reset form
    setSampleForm({
      sampleId: '',
      customerName: '',
      sampleType: '',
      pattern: '',
      color: '',
      status: '',
      purpose: '',
      salesRep: '',
      sentDate: '',
      expectedReturn: '',
      quantity: '',
      cost: '',
      trackingNumber: '',
      feedback: '',
      notes: ''
    });
  }, []);

  // Enhanced navigation handler for going back to CRM Menus
  const handleBackToCRMMenus = useCallback(() => {
    if (onBack) {
      onBack(); // This will call handleBackToMain in CRMManagement.jsx
    }
  }, [onBack]);

  // Update navigation when view changes
  useEffect(() => {
    if (onNavigationChange) {
      const getBreadcrumbPath = () => {
        switch (currentView) {
          case 'add':
            return ['CRM Menus', 'Sample Management', 'Send Sample'];
          case 'edit':
            return ['CRM Menus', 'Sample Management', 'Edit Sample'];
          case 'view':
            return ['CRM Menus', 'Sample Management', 'View Sample'];
          default:
            return ['CRM Menus', 'Sample Management'];
        }
      };

      const breadcrumbs = getBreadcrumbPath();
      
      // Always allow going back - either to list or to CRM main menu
      const canGoBack = true;
      
      // Provide the appropriate back handler based on current view
      let backHandler;
      if (currentView === 'list') {
        // From main Sample Management page, go back to CRM Menus
        backHandler = handleBackToCRMMenus;
      } else {
        // From Add/Edit/View pages, go back to Sample Management list
        backHandler = handleBackToList;
      }

      onNavigationChange({
        breadcrumbs,
        canGoBack,
        onBack: backHandler
      });
    }
  }, [currentView, onNavigationChange, handleBackToList, handleBackToCRMMenus]);

  useEffect(() => {
    const data = generateSampleData();
    setSampleData(data);
    setFilteredData(data);
  }, []);

  // Enhanced filtering and sorting
  useEffect(() => {
    let filtered = sampleData.filter(item => {
      const matchesSearch = 
        item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sampleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sampleType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.pattern.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.salesRep.toLowerCase().includes(searchTerm.toLowerCase());

      // Apply advanced filters
      const matchesFilters = filterConditions.every(condition => {
        if (!condition.column || !condition.value) return true;
        
        const itemValue = String(item[condition.column] || '').toLowerCase();
        const filterValue = condition.value.toLowerCase();
        
        switch (condition.operator) {
          case 'contains':
            return itemValue.includes(filterValue);
          case 'equals':
            return itemValue === filterValue;
          case 'startsWith':
            return itemValue.startsWith(filterValue);
          case 'endsWith':
            return itemValue.endsWith(filterValue);
          case 'isEmpty':
            return itemValue === '';
          case 'isNotEmpty':
            return itemValue !== '';
          default:
            return itemValue.includes(filterValue);
        }
      });
      
      return matchesSearch && matchesFilters;
    });

    // Apply sorting
    if (sortField) {
      filtered.sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        
        if (typeof aValue === 'string') {
          return sortDirection === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        } else {
          return sortDirection === 'asc' 
            ? aValue - bValue
            : bValue - aValue;
        }
      });
    }
    
    setFilteredData(filtered);
    setPage(1);
  }, [searchTerm, sampleData, sortField, sortDirection, filterConditions]);

  // Context menu handlers
  const handleHeaderRightClick = useCallback((event, column) => {
    if (event.type === 'contextmenu') {
      event.preventDefault();
      event.stopPropagation();
      
      setContextMenu(
        contextMenu === null
          ? { mouseX: event.clientX + 2, mouseY: event.clientY - 6 }
          : null
      );
      setSelectedColumn(column);
    }
  }, [contextMenu]);

  const handleContextMenuClose = () => {
    setContextMenu(null);
    setSelectedColumn(null);
  };

  // Filter handlers
  const handleApplyColumnFilter = useCallback((columnId, operator, value) => {
    if (value) {
      setFilterConditions(prev => {
        const existing = prev.findIndex(f => f.column === columnId);
        const newCondition = { column: columnId, operator, value };
        
        if (existing >= 0) {
          const updated = [...prev];
          updated[existing] = newCondition;
          return updated;
        } else {
          return [...prev, newCondition];
        }
      });
    } else {
      // Clear filter for this column
      setFilterConditions(prev => prev.filter(f => f.column !== columnId));
    }
  }, []);

  const handleClearAllFilters = () => {
    setFilterConditions([]);
    setSearchTerm('');
  };

  // Notification handler
  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  // Delete handlers
  const handleDeleteClick = (sample) => {
    setSampleToDelete(sample);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = (sample) => {
    setSampleData(prev => prev.filter(s => s.id !== sample.id));
    showNotification(`Sample "${sample.sampleId}" has been deleted successfully.`, 'success');
    setSampleToDelete(null);
    setDeleteDialogOpen(false);
  };

  // Working Action Handlers - Enhanced with form population
  const handleViewSample = (sample) => {
    setSelectedSample(sample);
    setSampleForm({
      sampleId: sample.sampleId,
      customerName: sample.customerName,
      sampleType: sample.sampleType,
      pattern: sample.pattern,
      color: sample.color,
      status: sample.status,
      purpose: sample.purpose,
      salesRep: sample.salesRep,
      sentDate: sample.sentDate,
      expectedReturn: sample.expectedReturn,
      quantity: sample.quantity,
      cost: sample.cost,
      trackingNumber: sample.trackingNumber,
      feedback: sample.feedback,
      notes: sample.notes
    });
    setCurrentView('view');
  };

  const handleEditSample = (sample) => {
    setSelectedSample(sample);
    setSampleForm({
      sampleId: sample.sampleId,
      customerName: sample.customerName,
      sampleType: sample.sampleType,
      pattern: sample.pattern,
      color: sample.color,
      status: sample.status,
      purpose: sample.purpose,
      salesRep: sample.salesRep,
      sentDate: sample.sentDate,
      expectedReturn: sample.expectedReturn,
      quantity: sample.quantity,
      cost: sample.cost,
      trackingNumber: sample.trackingNumber,
      feedback: sample.feedback,
      notes: sample.notes
    });
    setCurrentView('edit');
  };

  const handleSendSample = () => {
    setSampleForm({
      sampleId: '',
      customerName: '',
      sampleType: '',
      pattern: '',
      color: '',
      status: 'Sent',
      purpose: '',
      salesRep: '',
      sentDate: new Date().toLocaleDateString(),
      expectedReturn: '',
      quantity: '',
      cost: '',
      trackingNumber: '',
      feedback: '',
      notes: ''
    });
    setCurrentView('add');
  };

  const handleTrackShipment = (sample) => {
    showNotification(`Tracking shipment: ${sample.trackingNumber}`, 'info');
    console.log('Tracking shipment:', sample.trackingNumber);
  };

  const handleRequestFeedback = (sample) => {
    showNotification(`Requesting feedback for sample ${sample.sampleId}`, 'success');
    console.log('Requesting feedback:', sample.sampleId);
  };

  const handleMarkApproved = (sample) => {
    showNotification(`Sample ${sample.sampleId} marked as approved`, 'success');
    console.log('Marking approved:', sample.sampleId);
  };

  const handleMarkRejected = (sample) => {
    showNotification(`Sample ${sample.sampleId} marked as rejected`, 'warning');
    console.log('Marking rejected:', sample.sampleId);
  };

  const handleFollowUp = (sample) => {
    showNotification(`Following up on sample ${sample.sampleId}`, 'info');
    console.log('Following up:', sample.sampleId);
  };

  const handleDownloadSample = (sample) => {
    showNotification(`Downloading sample details for ${sample.sampleId}`, 'info');
    console.log('Downloading sample:', sample.sampleId);
  };

  const handleEmailSample = (sample) => {
    showNotification(`Emailing sample details for ${sample.sampleId}`, 'info');
    console.log('Emailing sample:', sample.sampleId);
  };

  const visibleColumns = tableColumns.filter(col => col.visible);
  const filterableColumns = tableColumns.filter(col => col.filterable);

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, filteredData.length);

  // Calculate sample statistics
  const approvedSamples = filteredData.filter(s => s.status === 'Approved').length;
  const conversionRate = filteredData.length > 0 ? (approvedSamples / filteredData.length * 100).toFixed(1) : 0;
  const avgConversionProbability = filteredData.length > 0 ? 
    Math.round(filteredData.reduce((sum, s) => sum + s.conversionProbability, 0) / filteredData.length) : 0;

  // Main component rendering
  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#fafafa',
      overflow: 'hidden'
    }}>
      {/* Content Area */}
      {currentView === 'list' ? (
        <>
          {/* Stats and Controls Section */}
          <Paper elevation={0} sx={{ 
            borderBottom: '1px solid #e0e0e0',
            bgcolor: '#ffffff',
            zIndex: 9,
            flexShrink: 0
          }}>
            <Box sx={{ px: 2, py: 1 }}>
              {/* Title and Stats Row */}
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                mb: 1.5
              }}>
                <Box>
                  <Typography variant="h4" sx={{ 
                    fontWeight: 600, 
                    color: '#1a1a1a',
                    fontSize: '1.05rem',
                    mb: 0.25
                  }}>
                    Sample Management
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#666666',
                    fontSize: '0.6125rem'
                  }}>
                    Track fabric samples, customer approvals and conversions
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#f3f4f6' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Assignment sx={{ color: '#6366f1', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Total Samples
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#eff6ff' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocalShipping sx={{ color: '#3b82f6', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(s => s.status === 'Sent').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            In Transit
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#ecfdf5' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircle sx={{ color: '#10b981', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {conversionRate}%
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Approval Rate
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fff7ed' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PendingActions sx={{ color: '#f59e0b', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(s => s.status === 'Pending Review').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Pending Review
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#e0f2fe' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TrendingUp sx={{ color: '#0288d1', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {avgConversionProbability}%
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Avg Conversion
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              </Box>

              {/* Controls Row */}
              <Box sx={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2
              }}>
                {/* Send Sample Button */}
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleSendSample}
                  sx={{ 
                    bgcolor: '#e3f2fd',
                    color: '#1565c0',
                    '&:hover': { 
                      bgcolor: '#bbdefb',
                      color: '#0d47a1' 
                    },
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 2,
                    py: 0.5,
                    borderRadius: 2,
                    fontSize: '0.8125rem',
                    boxShadow: 'none',
                    border: '1px solid #90caf9'
                  }}
                >
                  Send Sample
                </Button>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <IconButton
                    onClick={() => setManageColumnsDialogOpen(true)}
                    sx={{
                      bgcolor: '#f8f9fa',
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      width: 32,
                      height: 32,
                      '&:hover': { 
                        bgcolor: '#e9ecef',
                        borderColor: '#42a5f5'
                      }
                    }}
                  >
                    <ViewColumn sx={{ fontSize: 14, color: '#495057' }} />
                  </IconButton>

                  <IconButton
                    onClick={() => setFilterDialogOpen(true)}
                    sx={{
                      bgcolor: '#f8f9fa',
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      width: 32,
                      height: 32,
                      '&:hover': { 
                        bgcolor: '#e9ecef',
                        borderColor: '#42a5f5'
                      }
                    }}
                  >
                    <FilterList sx={{ fontSize: 14, color: '#495057' }} />
                  </IconButton>

                  <IconButton
                    onClick={() => handleExportData(filteredData)}
                    sx={{
                      bgcolor: '#f8f9fa',
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      width: 32,
                      height: 32,
                      '&:hover': { 
                        bgcolor: '#e9ecef',
                        borderColor: '#4caf50'
                      }
                    }}
                  >
                    <Download sx={{ fontSize: 14, color: '#495057' }} />
                  </IconButton>

                  {/* Search Button */}
                  <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    {!searchExpanded && (
                      <IconButton
                        onClick={() => setSearchExpanded(true)}
                        sx={{
                          bgcolor: '#f8f9fa',
                          border: '1px solid #e0e0e0',
                          borderRadius: 2,
                          width: 32,
                          height: 32,
                          '&:hover': { 
                            bgcolor: '#e9ecef',
                            borderColor: '#42a5f5'
                          }
                        }}
                      >
                        <Search sx={{ fontSize: 14, color: '#495057' }} />
                      </IconButton>
                    )}

                    <Collapse in={searchExpanded} orientation="horizontal">
                      <TextField
                        size="small"
                        placeholder="Search samples..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onBlur={() => {
                          setTimeout(() => setSearchExpanded(false), 100);
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Search sx={{ fontSize: 14, color: '#42a5f5' }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton 
                                size="small" 
                                onClick={() => {
                                  setSearchExpanded(false);
                                  setSearchTerm('');
                                }}
                                sx={{ p: 0.25 }}
                              >
                                <Close sx={{ fontSize: 12 }} />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{ 
                          width: 240,
                          '& .MuiOutlinedInput-root': {
                            fontSize: '0.8125rem',
                            height: 32,
                            bgcolor: 'white'
                          }
                        }}
                        autoFocus
                      />
                    </Collapse>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Paper>

          {/* Data Grid Section */}
          <Box sx={ { 
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            mx: 2,
            mb: 1.5
          }}>
            <Paper elevation={1} sx={{ 
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid #e0e0e0',
              borderRadius: 2,
              overflow: 'hidden'
            }}>
              <TableContainer 
                ref={tableContainerRef}
                sx={{ 
                  flex: 1,
                  overflow: 'auto',
                  position: 'relative'
                }}
              >
                <Table stickyHeader size="small" sx={{ minWidth: '100%' }}>
                  <TableHead>
                    <TableRow>
                      {visibleColumns.map((column, index) => (
                        <TableCell
                          key={column.id}
                          sx={{
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            bgcolor: '#f8f9fa',
                            borderBottom: '1px solid #dee2e6',
                            position: 'sticky',
                            top: 0,
                            py: 0.75,
                            px: 1.5,
                            width: column.width,
                            minWidth: column.minWidth,
                            maxWidth: column.width,
                            zIndex: 10
                          }}
                        >
                          {column.label}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredData
                      .slice(startIndex, endIndex)
                      .map((sample, index) => (
                        <TableRow 
                          key={sample.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' },
                            height: 48
                          }}
                        >
                          {visibleColumns.map((column) => {
                            const value = sample[column.id];
                            
                            if (column.id === 'status') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Chip
                                    label={value}
                                    size="small"
                                    variant="outlined"
                                    sx={getStatusChip(value)}
                                  />
                                </TableCell>
                              );
                            } else if (column.id === 'conversion') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <LinearProgress 
                                      variant="determinate" 
                                      value={sample.conversionProbability} 
                                      sx={{ 
                                        flex: 1, height: 6, borderRadius: 3,
                                        backgroundColor: '#e0e0e0',
                                        '& .MuiLinearProgress-bar': {
                                          backgroundColor: sample.conversionProbability >= 70 ? '#4caf50' : 
                                                         sample.conversionProbability >= 40 ? '#ff9800' : '#f44336'
                                        }
                                      }} 
                                    />
                                    <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, minWidth: 35 }}>
                                      {sample.conversionProbability}%
                                    </Typography>
                                  </Box>
                                </TableCell>
                              );
                            } else if (column.id === 'actions') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Stack direction="row" spacing={0.5}>
                                    <Tooltip title="View Sample">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewSample(sample)}
                                        sx={{
                                          bgcolor: '#f0f8ff',
                                          color: '#4dabf7',
                                          border: '1px solid #bae6fd',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#e0f2fe',
                                            borderColor: '#7dd3fc'
                                          }
                                        }}
                                      >
                                        <Visibility sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Edit Sample">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEditSample(sample)}
                                        sx={{
                                          bgcolor: '#fff8e1',
                                          color: '#ffb74d',
                                          border: '1px solid #ffe0b2',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#fff3e0',
                                            borderColor: '#ffcc02'
                                          }
                                        }}
                                      >
                                        <Edit sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Track Shipment">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleTrackShipment(sample)}
                                        sx={{
                                          bgcolor: '#f1f8e9',
                                          color: '#81c784',
                                          border: '1px solid #c8e6c9',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#e8f5e8',
                                            borderColor: '#a5d6a7'
                                          }
                                        }}
                                      >
                                        <LocalShipping sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Request Feedback">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleRequestFeedback(sample)}
                                        sx={{
                                          bgcolor: '#e8f5e8',
                                          color: '#66bb6a',
                                          border: '1px solid #a5d6a7',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#dcedc8',
                                            borderColor: '#8bc34a'
                                          }
                                        }}
                                      >
                                        <Send sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Mark Approved">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleMarkApproved(sample)}
                                        disabled={sample.status === 'Approved'}
                                        sx={{
                                          bgcolor: '#e3f2fd',
                                          color: '#42a5f5',
                                          border: '1px solid #90caf9',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#bbdefb',
                                            borderColor: '#64b5f6'
                                          }
                                        }}
                                      >
                                        <ThumbUp sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Mark Rejected">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleMarkRejected(sample)}
                                        disabled={sample.status === 'Rejected'}
                                        sx={{
                                          bgcolor: '#fce4ec',
                                          color: '#f06292',
                                          border: '1px solid #f8bbd9',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#f3e5f5',
                                            borderColor: '#ce93d8'
                                          }
                                        }}
                                      >
                                        <ThumbDown sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Download Sample">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleDownloadSample(sample)}
                                        sx={{
                                          bgcolor: '#f3e5f5',
                                          color: '#ab47bc',
                                          border: '1px solid #ce93d8',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#e1bee7',
                                            borderColor: '#ba68c8'
                                          }
                                        }}
                                      >
                                        <CloudDownload sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Email Sample">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEmailSample(sample)}
                                        sx={{
                                          bgcolor: '#fff3e0',
                                          color: '#ff9800',
                                          border: '1px solid #ffcc02',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#ffe0b2',
                                            borderColor: '#ffb300'
                                          }
                                        }}
                                      >
                                        <EmailOutlined sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Sample">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleDeleteClick(sample)}
                                        sx={{
                                          bgcolor: '#ffebee',
                                          color: '#ef5350',
                                          border: '1px solid #ffcdd2',
                                          width: 28,
                                          height: 28,
                                          '&:hover': {
                                            bgcolor: '#fce4ec',
                                            borderColor: '#f8bbd9'
                                          }
                                        }}
                                      >
                                        <Delete sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                  </Stack>
                                </TableCell>
                              );
                            } else {
                              return (
                                <TableCell 
                                  key={column.id}
                                  sx={{ 
                                    fontSize: '0.8125rem',
                                    py: 1,
                                    px: 1.5,
                                    width: column.width,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap'
                                  }}
                                >
                                  {value}
                                </TableCell>
                              );
                            }
                          })}
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Enhanced Footer with Centered Navigation and Compact Dropdown */}
              <Box sx={{ 
                borderTop: '1px solid #e0e0e0',
                bgcolor: '#f8f9fa',
                p: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative'
              }}>
                {/* Centered Page Navigation */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <IconButton
                    onClick={() => setPage(1)}
                    disabled={page === 1}
                    size="small"
                    sx={{ 
                      border: '1px solid #e0e0e0',
                      bgcolor: 'white',
                      width: 28,
                      height: 28,
                      '&:hover': { bgcolor: '#f5f5f5' }
                    }}
                  >
                    <FirstPage sx={{ fontSize: 14 }} />
                  </IconButton>
                  
                  <IconButton
                    onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    size="small"
                    sx={{ 
                      border: '1px solid #e0e0e0',
                      bgcolor: 'white',
                      width: 28,
                      height: 28,
                      '&:hover': { bgcolor: '#f5f5f5' }
                    }}
                  >
                    <KeyboardArrowLeft sx={{ fontSize: 14 }} />
                  </IconButton>
                  
                  <Box sx={{ 
                    mx: 1,
                    px: 1.5,
                    py: 0.5,
                    border: '1px solid #e0e0e0',
                    borderRadius: 1,
                    bgcolor: 'white',
                    minWidth: 140,
                    textAlign: 'center'
                  }}>
                    <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
                      {startIndex + 1}-{endIndex} of {filteredData.length.toLocaleString()}
                    </Typography>
                  </Box>
                  
                  <IconButton
                    onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={page === totalPages}
                    size="small"
                    sx={{ 
                      border: '1px solid #e0e0e0',
                      bgcolor: 'white',
                      width: 28,
                      height: 28,
                      '&:hover': { bgcolor: '#f5f5f5' }
                    }}
                  >
                    <KeyboardArrowRight sx={{ fontSize: 14 }} />
                  </IconButton>
                  
                  <IconButton
                    onClick={() => setPage(totalPages)}
                    disabled={page === totalPages}
                    size="small"
                    sx={{ 
                      border: '1px solid #e0e0e0',
                      bgcolor: 'white',
                      width: 28,
                      height: 28,
                      '&:hover': { bgcolor: '#f5f5f5' }
                    }}
                  >
                    <LastPage sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>

                {/* Right - Compact Rows per page dropdown */}
                <Box sx={{ 
                  position: 'absolute',
                  right: 16,
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1 
                }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.75rem',
                    color: '#666666',
                    fontWeight: 500 
                  }}>
                    Page Size:
                  </Typography>
                  <FormControl size="small" sx={{ minWidth: 60 }}>
                    <Select
                      value={rowsPerPage}
                      onChange={(e) => {
                        setRowsPerPage(parseInt(e.target.value, 10));
                        setPage(1);
                      }}
                      sx={{ 
                        fontSize: '0.75rem',
                        height: 24,
                        backgroundColor: 'white',
                        border: '1px solid #e0e0e0',
                        borderRadius: 1,
                        '& .MuiOutlinedInput-notchedOutline': {
                          border: 'none'
                        },
                        '& .MuiSelect-select': {
                          py: 0.25,
                          px: 1,
                          pr: '20px !important'
                        },
                        '& .MuiSelect-icon': {
                          fontSize: 14,
                          right: 4
                        }
                      }}
                    >
                      <MenuItem value={10} sx={{ fontSize: '0.75rem', minHeight: 24, py: 0.5 }}>10</MenuItem>
                      <MenuItem value={25} sx={{ fontSize: '0.75rem', minHeight: 24, py: 0.5 }}>25</MenuItem>
                      <MenuItem value={50} sx={{ fontSize: '0.75rem', minHeight: 24, py: 0.5 }}>50</MenuItem>
                      <MenuItem value={100} sx={{ fontSize: '0.75rem', minHeight: 24, py: 0.5 }}>100</MenuItem>
                      <MenuItem value={200} sx={{ fontSize: '0.75rem', minHeight: 24, py: 0.5 }}>200</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
            </Paper>
          </Box>
        </>
      ) : (
        <Box sx={{ p: 3, bgcolor: '#fafafa', height: '100%' }}>
          <Typography variant="h6">
            {currentView === 'add' ? 'Send New Sample' : 
             currentView === 'edit' ? 'Edit Sample' : 
             'View Sample Details'}
          </Typography>
          <Button 
            onClick={handleBackToList}
            variant="outlined" 
            sx={{ mt: 2 }}
          >
            Back to List
          </Button>
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteSampleDialog
        open={deleteDialogOpen}
        sample={sampleToDelete}
        onClose={() => {
          setDeleteDialogOpen(false);
          setSampleToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
      />

      {/* Column Management Dialog */}
      <EnhancedColumnManager
        open={manageColumnsDialogOpen}
        columns={tableColumns}
        onClose={() => setManageColumnsDialogOpen(false)}
        onColumnsChange={setTableColumns}
      />

      {/* Column Filter Popover */}
      <RobustColumnFilterPopover
        anchorEl={filterPopoverAnchorEl}
        column={filterPopoverColumn}
        onClose={() => {
          setFilterPopoverAnchorEl(null);
          setFilterPopoverColumn(null);
        }}
        onApplyFilter={handleApplyColumnFilter}
        currentFilters={filterConditions}
      />

      {/* Context Menu */}
      <Menu
        open={contextMenu !== null}
        onClose={handleContextMenuClose}
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
      >
        {selectedColumn && [
          <MenuItem key="filter" onClick={() => {
            setFilterPopoverColumn(selectedColumn);
            handleContextMenuClose();
          }}>
            <ListItemIcon>
              <FilterAlt fontSize="small" />
            </ListItemIcon>
            <ListItemText>Filter Column</ListItemText>
          </MenuItem>,
          <MenuItem key="hide" onClick={() => {
            setTableColumns(prev => prev.map(col => 
              col.id === selectedColumn.id ? { ...col, visible: false } : col
            ));
            handleContextMenuClose();
          }}>
            <ListItemIcon>
              <VisibilityOff fontSize="small" />
            </ListItemIcon>
            <ListItemText>Hide Column</ListItemText>
          </MenuItem>
        ]}
      </Menu>

      {/* Notification Snackbar */}
      <Snackbar
        open={notification.open}
        autoHideDuration={3000}
        onClose={() => setNotification(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setNotification(prev => ({ ...prev, open: false }))} 
          severity={notification.severity}
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}