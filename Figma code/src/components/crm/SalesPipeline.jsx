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
  Radio
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  Visibility,
  TrendingUp,
  Star,
  CheckCircle,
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
  Phone,
  Schedule,
  PersonAdd,
  PriorityHigh,
  Flag,
  AttachMoney,
  DateRange,
  Timeline,
  Assignment,
  TrendingDown
} from '@mui/icons-material';

// Enhanced deal data generator with realistic data
const generateDealData = () => {
  const dealStages = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];
  const dealTypes = ['New Business', 'Upsell', 'Renewal', 'Cross-sell'];
  const salesReps = [
    'John Smith', 'Sarah Johnson', 'Mike Wilson', 'Lisa Brown', 'David Jones',
    'Emma Davis', 'Chris Miller', 'Anna Taylor', 'Tom Anderson', 'Kate Wilson',
    'Alex Rodriguez', 'Maria Garcia', 'James Thompson', 'Nicole White', 'Ryan Lee'
  ];
  const companies = [
    'Fashion Hub Ltd.', 'Style Boutique', 'Trendy Textiles', 'Elite Fashion', 
    'Modern Wear Co.', 'Classic Clothing', 'Urban Style', 'Fabric World',
    'Textile Empire', 'Cotton Craft', 'Silk Route', 'Fashion Forward',
    'Weave Masters', 'Thread & Needle', 'Garment Gallery', 'Fabric Fantasy',
    'Premier Textiles', 'Royal Fabrics', 'Design Studio', 'Luxury Weaves',
    'Vintage Collections', 'Metro Fashion', 'Global Textiles', 'Artisan Wear'
  ];
  const contactPersons = [
    'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sunita Singh', 'Rohit Gupta',
    'Neha Agarwal', 'Vikram Shah', 'Pooja Jain', 'Arjun Mehta', 'Ritu Das',
    'Sanjay Reddy', 'Kavya Nair', 'Manoj Tiwari', 'Shreya Ghosh', 'Ravi Iyer'
  ];
  const dealNames = [
    'Q4 Textile Supply Contract', 'Spring Collection Order', 'Bulk Cotton Purchase',
    'Designer Fabric Partnership', 'Seasonal Inventory Deal', 'Premium Silk Contract',
    'Wedding Collection Order', 'Corporate Uniform Deal', 'Fabric Export Contract',
    'Wholesale Distribution Agreement', 'Custom Design Project', 'Retail Partnership Deal'
  ];

  return Array.from({ length: 18453 }, (_, index) => ({
    id: index + 1,
    dealId: `D${String(index + 1).padStart(6, '0')}`,
    dealName: dealNames[Math.floor(Math.random() * dealNames.length)],
    companyName: companies[Math.floor(Math.random() * companies.length)],
    contactPerson: contactPersons[Math.floor(Math.random() * contactPersons.length)],
    email: `contact${index + 1}@company.com`,
    phone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    dealStage: dealStages[Math.floor(Math.random() * dealStages.length)],
    dealType: dealTypes[Math.floor(Math.random() * dealTypes.length)],
    dealValue: (Math.random() * 10000000 + 500000).toFixed(2),
    probability: Math.floor(Math.random() * 100) + 1,
    salesRep: salesReps[Math.floor(Math.random() * salesReps.length)],
    expectedCloseDate: new Date(Date.now() + Math.random() * 120 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    createdDate: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastActivityDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    leadSource: ['Website', 'Referral', 'Cold Call', 'Exhibition', 'Social Media'][Math.floor(Math.random() * 5)],
    competitorInfo: ['Competitor A', 'Competitor B', 'No Competition', 'Multiple Competitors'][Math.floor(Math.random() * 4)],
    notes: `Deal for ${companies[Math.floor(Math.random() * companies.length)]} textile requirements`,
    dealOwner: salesReps[Math.floor(Math.random() * salesReps.length)],
    forecastCategory: ['Best Case', 'Commit', 'Most Likely', 'Upside'][Math.floor(Math.random() * 4)],
    industry: ['Fashion', 'Home Textiles', 'Industrial', 'Apparel', 'Export'][Math.floor(Math.random() * 5)]
  }));
};

// Table column definitions for deals
const initialTableColumns = [
  { id: 'dealId', label: 'Deal ID', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'dealName', label: 'Deal Name', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'companyName', label: 'Company', minWidth: 180, width: 180, sortable: true, filterable: true, visible: true },
  { id: 'dealStage', label: 'Stage', minWidth: 130, width: 130, sortable: true, filterable: true, visible: true },
  { id: 'dealValue', label: 'Deal Value', minWidth: 140, width: 140, sortable: true, filterable: false, visible: true },
  { id: 'probability', label: 'Probability', minWidth: 110, width: 110, sortable: true, filterable: false, visible: true },
  { id: 'salesRep', label: 'Sales Rep', minWidth: 130, width: 130, sortable: true, filterable: true, visible: true },
  { id: 'expectedCloseDate', label: 'Expected Close', minWidth: 130, width: 130, sortable: true, filterable: false, visible: true },
  { id: 'lastActivityDate', label: 'Last Activity', minWidth: 120, width: 120, sortable: true, filterable: false, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 200, width: 200, sortable: false, filterable: false, visible: true }
];

// Filter operators
const filterOperators = [
  { value: 'contains', label: 'Contains' },
  { value: 'equals', label: 'Equals' },
  { value: 'startsWith', label: 'Starts with' },
  { value: 'endsWith', label: 'Ends with' },
  { value: 'isEmpty', label: 'Is empty' },
  { value: 'isNotEmpty', label: 'Is not empty' }
];

// Delete Confirmation Dialog Component
function DeleteDealDialog({ open, deal, onClose, onConfirm }) {
  if (!deal) return null;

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
            Delete Deal
          </Typography>
          <Typography variant="body2" sx={{ color: '#666666', mt: 0.5 }}>
            This action cannot be undone
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <DialogContentText sx={{ mb: 3, fontSize: '0.95rem', color: '#444444' }}>
          Are you sure you want to delete this deal? All associated data will be permanently removed.
        </DialogContentText>

        {/* Deal Details Card */}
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
            Deal Details
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Deal ID
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {deal.dealId}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Deal Name
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {deal.dealName}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Company
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {deal.companyName}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Stage
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {deal.dealStage}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Deal Value
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#2e7d32' }}>
                ₹{Number(deal.dealValue).toLocaleString()}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Probability
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1976d2' }}>
                {deal.probability}%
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
            onConfirm(deal);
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
          Delete Deal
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
        {/* Search Box */}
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

        {/* Column List */}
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

        {/* Show/Hide All Controls */}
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

// ROBUST Header Filter Popover - Ultimate Robust Positioning
function RobustColumnFilterPopover({ 
  anchorEl,
  column, 
  onClose, 
  onApplyFilter, 
  currentFilters = []
}) {
  const [operator, setOperator] = useState('contains');
  const [filterValue, setFilterValue] = useState('');

  // Initialize with existing filter for this column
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

  // Apply filter in real-time as user types
  useEffect(() => {
    if (!column) return;

    if (filterValue.trim()) {
      console.log('🔧 Applying robust filter:', column.id, operator, filterValue.trim());
      onApplyFilter(column.id, operator, filterValue.trim());
    } else {
      // Clear filter when value is empty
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
        {/* Header */}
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

        {/* Single Filter Condition */}
        <Stack spacing={1.5}>
          {/* Operator Selection */}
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

          {/* Filter Value Input */}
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

          {/* Clear Filter Button */}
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

export function SalesPipeline({ onNavigationChange, onBack }) {
  const [dealData, setDealData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('dealId');
  const [sortDirection, setSortDirection] = useState('asc');
  const [tableColumns, setTableColumns] = useState(initialTableColumns);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'add', 'edit', 'view'
  const [selectedDeal, setSelectedDeal] = useState(null);
  
  // UI State
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [manageColumnsDialogOpen, setManageColumnsDialogOpen] = useState(false);
  
  // Delete Dialog State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [dealToDelete, setDealToDelete] = useState(null);
  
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

  // ROBUST Header filter popover state
  const [filterPopoverAnchorEl, setFilterPopoverAnchorEl] = useState(null);
  const [filterPopoverColumn, setFilterPopoverColumn] = useState(null);

  // Column resizing state
  const [resizing, setResizing] = useState(false);
  const [resizeColumn, setResizeColumn] = useState(null);
  const [startX, setStartX] = useState(0);
  const [startWidth, setStartWidth] = useState(0);

  // Table container ref for positioning context
  const tableContainerRef = useRef(null);

  // Form state for Add/Edit/View Deal
  const [dealForm, setDealForm] = useState({
    dealId: '',
    dealName: '',
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    dealStage: '',
    dealType: '',
    dealValue: '',
    probability: '',
    salesRep: '',
    expectedCloseDate: '',
    leadSource: '',
    notes: '',
    industryType: '',
    competitorInfo: '',
    forecastCategory: ''
  });

  // Enhanced navigation handler for going back to Sales Pipeline list
  const handleBackToList = useCallback(() => {
    setCurrentView('list');
    setSelectedDeal(null);
    // Reset form
    setDealForm({
      dealId: '',
      dealName: '',
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      dealStage: '',
      dealType: '',
      dealValue: '',
      probability: '',
      salesRep: '',
      expectedCloseDate: '',
      leadSource: '',
      notes: '',
      industryType: '',
      competitorInfo: '',
      forecastCategory: ''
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
            return ['CRM Menus', 'Sales Pipeline', 'Add Deal'];
          case 'edit':
            return ['CRM Menus', 'Sales Pipeline', 'Edit Deal'];
          case 'view':
            return ['CRM Menus', 'Sales Pipeline', 'View Deal'];
          default:
            return ['CRM Menus', 'Sales Pipeline'];
        }
      };

      const breadcrumbs = getBreadcrumbPath();
      
      // Always allow going back - either to list or to CRM main menu
      const canGoBack = true;
      
      // Provide the appropriate back handler based on current view
      let backHandler;
      if (currentView === 'list') {
        // From main Sales Pipeline page, go back to CRM Menus
        backHandler = handleBackToCRMMenus;
      } else {
        // From Add/Edit/View pages, go back to Sales Pipeline list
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
    const data = generateDealData();
    setDealData(data);
    setFilteredData(data);
  }, []);

  // Enhanced filtering and sorting
  useEffect(() => {
    let filtered = dealData.filter(item => {
      const matchesSearch = 
        item.dealName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.dealId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());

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
  }, [searchTerm, dealData, sortField, sortDirection, filterConditions]);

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

  const handleSort = (direction) => {
    if (selectedColumn && selectedColumn.sortable) {
      setSortField(selectedColumn.id);
      setSortDirection(direction);
    }
    handleContextMenuClose();
  };

  // Header filter handlers
  const handleFilterPopoverOpen = (event, column) => {
    console.log('🔧 Opening filter for column:', column.label);
    
    event.preventDefault();
    event.stopPropagation();
    
    setContextMenu(null);
    setSelectedColumn(null);
    
    const buttonElement = event.currentTarget;
    let anchorElement = null;
    
    // Find the table header cell
    let currentElement = buttonElement;
    while (currentElement && currentElement.tagName !== 'TH' && currentElement !== document.body) {
      currentElement = currentElement.parentElement;
    }
    
    if (currentElement && currentElement.tagName === 'TH') {
      anchorElement = currentElement;
    }
    
    if (!anchorElement) {
      const closestTh = buttonElement.closest('th');
      if (closestTh) {
        anchorElement = closestTh;
      }
    }
    
    if (!anchorElement) {
      anchorElement = buttonElement;
    }
    
    if (anchorElement && anchorElement.getBoundingClientRect) {
      const rect = anchorElement.getBoundingClientRect();
      
      if (rect.width > 0 && rect.height > 0) {
        setFilterPopoverAnchorEl(anchorElement);
        setFilterPopoverColumn(column);
      }
    }
  };

  const handleFilterPopoverClose = () => {
    setFilterPopoverAnchorEl(null);
    setFilterPopoverColumn(null);
  };

  // Apply header filter function
  const handleApplyHeaderFilter = useCallback((columnId, operator, value) => {
    if (value === '') {
      setFilterConditions(prev => prev.filter(f => f.column !== columnId));
    } else {
      setFilterConditions(prev => {
        const withoutCurrent = prev.filter(f => f.column !== columnId);
        return [...withoutCurrent, { 
          id: Date.now(), 
          column: columnId, 
          operator, 
          value 
        }];
      });
    }
  }, []);

  // Enhanced filter handlers
  const handleAddFilter = () => {
    if (newFilterColumn && newFilterValue) {
      const newCondition = {
        id: Date.now(),
        column: newFilterColumn,
        operator: newFilterOperator,
        value: newFilterValue
      };
      setFilterConditions(prev => [...prev, newCondition]);
      setNewFilterColumn('');
      setNewFilterOperator('contains');
      setNewFilterValue('');
    }
  };

  const handleRemoveFilter = (filterId) => {
    setFilterConditions(prev => prev.filter(f => f.id !== filterId));
  };

  const handleClearAllFilters = () => {
    setFilterConditions([]);
    setNewFilterColumn('');
    setNewFilterOperator('contains');
    setNewFilterValue('');
  };

  // Export functionality
  const handleExportData = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Deal ID,Deal Name,Company,Stage,Deal Value,Probability,Sales Rep,Expected Close\n"
      + filteredData.map(deal => 
          [deal.dealId, deal.dealName, deal.companyName, deal.dealStage, 
           deal.dealValue, deal.probability, deal.salesRep, deal.expectedCloseDate].join(",")
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sales_pipeline_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Action handlers
  const handleViewDeal = (deal) => {
    setSelectedDeal(deal);
    setDealForm({
      dealId: deal.dealId,
      dealName: deal.dealName,
      companyName: deal.companyName,
      contactPerson: deal.contactPerson,
      email: deal.email,
      phone: deal.phone,
      dealStage: deal.dealStage,
      dealType: deal.dealType,
      dealValue: deal.dealValue,
      probability: deal.probability,
      salesRep: deal.salesRep,
      expectedCloseDate: deal.expectedCloseDate,
      leadSource: deal.leadSource,
      notes: deal.notes,
      industryType: deal.industry,
      competitorInfo: deal.competitorInfo,
      forecastCategory: deal.forecastCategory
    });
    setCurrentView('view');
  };

  const handleEditDeal = (deal) => {
    setSelectedDeal(deal);
    setDealForm({
      dealId: deal.dealId,
      dealName: deal.dealName,
      companyName: deal.companyName,
      contactPerson: deal.contactPerson,
      email: deal.email,
      phone: deal.phone,
      dealStage: deal.dealStage,
      dealType: deal.dealType,
      dealValue: deal.dealValue,
      probability: deal.probability,
      salesRep: deal.salesRep,
      expectedCloseDate: deal.expectedCloseDate,
      leadSource: deal.leadSource,
      notes: deal.notes,
      industryType: deal.industry,
      competitorInfo: deal.competitorInfo,
      forecastCategory: deal.forecastCategory
    });
    setCurrentView('edit');
  };

  const handleAddDeal = () => {
    setDealForm({
      dealId: '',
      dealName: '',
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      dealStage: '',
      dealType: '',
      dealValue: '',
      probability: '',
      salesRep: '',
      expectedCloseDate: '',
      leadSource: '',
      notes: '',
      industryType: '',
      competitorInfo: '',
      forecastCategory: ''
    });
    setCurrentView('add');
  };

  const handleSaveDeal = () => {
    if (currentView === 'edit') {
      setDealData(prev => 
        prev.map(d => 
          d.id === selectedDeal.id 
            ? { ...d, ...dealForm }
            : d
        )
      );
      console.log('Updated deal:', dealForm);
    } else if (currentView === 'add') {
      console.log('Adding new deal:', dealForm);
    }
    handleBackToList();
  };

  const handleDeleteDeal = (deal) => {
    setDealToDelete(deal);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = (deal) => {
    setDealData(prev => prev.filter(d => d.id !== deal.id));
    console.log('Deleted deal:', deal);
    setDeleteDialogOpen(false);
    setDealToDelete(null);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setDealToDelete(null);
  };

  const handleDealFormChange = (field, value) => {
    setDealForm(prev => ({ ...prev, [field]: value }));
  };

  // Status and probability chip functions
  const getStageChip = (stage) => {
    const colors = {
      'Prospecting': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
      'Qualification': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
      'Proposal': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ba68c8' },
      'Negotiation': { bg: '#fce4ec', color: '#c2185b', border: '#f48fb1' },
      'Closed Won': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
      'Closed Lost': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' }
    };
    
    const colorConfig = colors[stage] || colors['Prospecting'];
    
    return (
      <Chip
        label={stage}
        size="small"
        variant="outlined"
        sx={{ 
          fontSize: '0.75rem',
          fontWeight: 500,
          minWidth: 80,
          bgcolor: colorConfig.bg,
          color: colorConfig.color,
          borderColor: colorConfig.border,
          '& .MuiChip-label': {
            px: 1
          }
        }}
      />
    );
  };

  const getProbabilityChip = (probability) => {
    let colorConfig;
    if (probability >= 80) {
      colorConfig = { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' };
    } else if (probability >= 60) {
      colorConfig = { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' };
    } else if (probability >= 40) {
      colorConfig = { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' };
    } else {
      colorConfig = { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' };
    }
    
    return (
      <Chip
        label={`${probability}%`}
        size="small"
        variant="outlined"
        sx={{ 
          fontSize: '0.75rem',
          fontWeight: 500,
          minWidth: 60,
          bgcolor: colorConfig.bg,
          color: colorConfig.color,
          borderColor: colorConfig.border,
          '& .MuiChip-label': {
            px: 1
          }
        }}
      />
    );
  };

  const visibleColumns = tableColumns.filter(col => col.visible);
  const filterableColumns = tableColumns.filter(col => col.filterable);

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, filteredData.length);

  // Calculate current month data
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const thisMonthDeals = filteredData.filter(deal => {
    const createdDate = new Date(deal.createdDate);
    return createdDate.getMonth() === currentMonth && createdDate.getFullYear() === currentYear;
  });

  // Render form for Add/Edit/View Deal
  const renderDealForm = () => {
    const isViewMode = currentView === 'view';
    const formTitle = isViewMode ? 'View Deal Details' : 
                     currentView === 'add' ? 'Add New Deal' : 
                     `Edit Deal - ${selectedDeal?.dealName}`;

    return (
      <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#fafafa' }}>
        <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
          <Paper sx={{ p: 3, maxWidth: 900, mx: 'auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {formTitle}
              </Typography>
              {isViewMode && (
                <Chip 
                  label="Read Only" 
                  color="primary" 
                  variant="outlined" 
                  size="small"
                  sx={{ fontWeight: 500 }}
                />
              )}
            </Box>
            
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Deal Name *"
                  value={dealForm.dealName}
                  onChange={(e) => handleDealFormChange('dealName', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Company Name *"
                  value={dealForm.companyName}
                  onChange={(e) => handleDealFormChange('companyName', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Contact Person *"
                  value={dealForm.contactPerson}
                  onChange={(e) => handleDealFormChange('contactPerson', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Email"
                  type="email"
                  value={dealForm.email}
                  onChange={(e) => handleDealFormChange('email', e.target.value)}
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small" required>
                  <InputLabel>Deal Stage</InputLabel>
                  <Select
                    value={dealForm.dealStage}
                    label="Deal Stage"
                    onChange={(e) => handleDealFormChange('dealStage', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Prospecting">Prospecting</MenuItem>
                    <MenuItem value="Qualification">Qualification</MenuItem>
                    <MenuItem value="Proposal">Proposal</MenuItem>
                    <MenuItem value="Negotiation">Negotiation</MenuItem>
                    <MenuItem value="Closed Won">Closed Won</MenuItem>
                    <MenuItem value="Closed Lost">Closed Lost</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Deal Type</InputLabel>
                  <Select
                    value={dealForm.dealType}
                    label="Deal Type"
                    onChange={(e) => handleDealFormChange('dealType', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="New Business">New Business</MenuItem>
                    <MenuItem value="Upsell">Upsell</MenuItem>
                    <MenuItem value="Renewal">Renewal</MenuItem>
                    <MenuItem value="Cross-sell">Cross-sell</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Deal Value *"
                  type="number"
                  value={dealForm.dealValue}
                  onChange={(e) => handleDealFormChange('dealValue', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Probability (%)"
                  type="number"
                  value={dealForm.probability}
                  onChange={(e) => handleDealFormChange('probability', e.target.value)}
                  disabled={isViewMode}
                  inputProps={{ min: 0, max: 100 }}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Sales Rep</InputLabel>
                  <Select
                    value={dealForm.salesRep}
                    label="Sales Rep"
                    onChange={(e) => handleDealFormChange('salesRep', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="John Smith">John Smith</MenuItem>
                    <MenuItem value="Sarah Johnson">Sarah Johnson</MenuItem>
                    <MenuItem value="Mike Wilson">Mike Wilson</MenuItem>
                    <MenuItem value="Lisa Brown">Lisa Brown</MenuItem>
                    <MenuItem value="David Jones">David Jones</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Expected Close Date"
                  type="date"
                  value={dealForm.expectedCloseDate}
                  onChange={(e) => handleDealFormChange('expectedCloseDate', e.target.value)}
                  disabled={isViewMode}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Lead Source</InputLabel>
                  <Select
                    value={dealForm.leadSource}
                    label="Lead Source"
                    onChange={(e) => handleDealFormChange('leadSource', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Website">Website</MenuItem>
                    <MenuItem value="Referral">Referral</MenuItem>
                    <MenuItem value="Cold Call">Cold Call</MenuItem>
                    <MenuItem value="Exhibition">Exhibition</MenuItem>
                    <MenuItem value="Social Media">Social Media</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  size="small"
                  label="Notes"
                  value={dealForm.notes}
                  onChange={(e) => handleDealFormChange('notes', e.target.value)}
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>

              {/* Additional fields for view mode */}
              {isViewMode && selectedDeal && (
                <>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Deal ID"
                      value={selectedDeal.dealId}
                      disabled
                      sx={{
                        '& .MuiInputBase-input': {
                          bgcolor: '#f5f5f5'
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Created Date"
                      value={selectedDeal.createdDate}
                      disabled
                      sx={{
                        '& .MuiInputBase-input': {
                          bgcolor: '#f5f5f5'
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Last Activity"
                      value={selectedDeal.lastActivityDate}
                      disabled
                      sx={{
                        '& .MuiInputBase-input': {
                          bgcolor: '#f5f5f5'
                        }
                      }}
                    />
                  </Grid>
                </>
              )}
            </Grid>

            <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button 
                onClick={handleBackToList}
                variant="outlined"
                size="small"
                sx={{ px: 3 }}
              >
                {isViewMode ? 'Close' : 'Cancel'}
              </Button>
              {!isViewMode && (
                <Button 
                  onClick={handleSaveDeal}
                  variant="contained"
                  size="small"
                  sx={{ px: 3, bgcolor: '#42a5f5' }}
                >
                  {currentView === 'add' ? 'Save Deal' : 'Save Changes'}
                </Button>
              )}
              {isViewMode && (
                <Button 
                  onClick={() => {
                    setCurrentView('edit');
                    if (onNavigationChange) {
                      onNavigationChange({
                        breadcrumbs: ['CRM Menus', 'Sales Pipeline', 'Edit Deal'],
                        canGoBack: true,
                        onBack: handleBackToList
                      });
                    }
                  }}
                  variant="contained"
                  size="small"
                  startIcon={<Edit />}
                  sx={{ px: 3, bgcolor: '#42a5f5' }}
                >
                  Edit Deal
                </Button>
              )}
            </Box>
          </Paper>
        </Box>
      </Box>
    );
  };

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
                    Sales Pipeline Management
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#666666',
                    fontSize: '0.6125rem'
                  }}>
                    Track deals through your sales funnel and manage opportunities
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#f3f4f6' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TrendingUp sx={{ color: '#6366f1', fontSize: 18 }} />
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
                            Total Deals
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#e0f2fe' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Timeline sx={{ color: '#0288d1', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(d => !['Closed Won', 'Closed Lost'].includes(d.dealStage)).length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Open Deals
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#f0fdf4' }}>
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
                            {filteredData.filter(d => d.dealStage === 'Closed Won').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Won Deals
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fef3e2' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AttachMoney sx={{ color: '#f59e0b', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(d => Number(d.dealValue) >= 5000000).length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            High Value
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#eff6ff' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <DateRange sx={{ color: '#3b82f6', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {thisMonthDeals.length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            This Month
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
                {/* Add Deal Button */}
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleAddDeal}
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
                  Add Deal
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
                    onClick={handleExportData}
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
                        placeholder="Search deals..."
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
          <Box sx={{ 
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
                          onContextMenu={(e) => handleHeaderRightClick(e, column)}
                          onMouseEnter={() => setHoveredColumn(column.id)}
                          onMouseLeave={() => setHoveredColumn(null)}
                          sx={{
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            bgcolor: '#f8f9fa',
                            borderBottom: '1px solid #dee2e6',
                            cursor: 'context-menu',
                            position: 'sticky',
                            top: 0,
                            py: 0.75,
                            px: 1.5,
                            width: column.width,
                            minWidth: column.minWidth,
                            maxWidth: column.width,
                            zIndex: 10,
                            '&:hover': {
                              bgcolor: '#e9ecef'
                            }
                          }}
                        >
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            position: 'relative'
                          }}>
                            {column.label}
                            
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              {/* Sort indicator */}
                              {column.sortable && sortField === column.id && (
                                <Box sx={{ ml: 0.5 }}>
                                  {sortDirection === 'asc' ? 
                                    <ArrowUpward sx={{ fontSize: 12 }} /> : 
                                    <ArrowDownward sx={{ fontSize: 12 }} />
                                  }
                                </Box>
                              )}
                              
                              {/* Filter indicator */}
                              {filterConditions.some(f => f.column === column.id) && (
                                <FilterAlt sx={{ fontSize: 12, color: '#42a5f5', fontWeight: 'bold' }} />
                              )}
                              
                              {/* Filter menu icon */}
                              {column.filterable && hoveredColumn === column.id && (
                                <Tooltip title="Filter Column">
                                  <IconButton
                                    size="small"
                                    sx={{ 
                                      p: 0.5,
                                      opacity: 0.9,
                                      '&:hover': { 
                                        opacity: 1,
                                        bgcolor: 'rgba(66, 165, 245, 0.1)'
                                      }
                                    }}
                                    onClick={(e) => handleFilterPopoverOpen(e, column)}
                                  >
                                    <MoreVert sx={{ 
                                      fontSize: 16,
                                      color: '#333',
                                      fontWeight: 'bold'
                                    }} />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </Box>
                          </Box>
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredData
                      .slice(startIndex, endIndex)
                      .map((deal, index) => (
                        <TableRow 
                          key={deal.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' },
                            height: 48
                          }}
                        >
                          {visibleColumns.map((column) => {
                            const value = deal[column.id];
                            
                            if (column.id === 'dealStage') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  {getStageChip(value)}
                                </TableCell>
                              );
                            } else if (column.id === 'probability') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  {getProbabilityChip(value)}
                                </TableCell>
                              );
                            } else if (column.id === 'dealValue') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Typography sx={{ fontWeight: 500, color: '#2e7d32', fontSize: '0.8125rem' }}>
                                    ₹{Number(value).toLocaleString()}
                                  </Typography>
                                </TableCell>
                              );
                            } else if (column.id === 'actions') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Stack direction="row" spacing={0.5}>
                                    <Tooltip title="View Deal">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewDeal(deal)}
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
                                    <Tooltip title="Edit Deal">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEditDeal(deal)}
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
                                    <Tooltip title="Call Contact">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Call contact:', deal.phone)}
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
                                        <Phone sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Schedule Activity">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Schedule activity for:', deal.dealName)}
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
                                        <Schedule sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Move Stage">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Move stage for:', deal.dealName)}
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
                                        <Timeline sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Deal">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleDeleteDeal(deal)}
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
        renderDealForm()
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteDealDialog
        open={deleteDialogOpen}
        deal={dealToDelete}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
      />

      {/* Enhanced Column Management Dialog */}
      <EnhancedColumnManager
        open={manageColumnsDialogOpen}
        columns={tableColumns}
        onClose={() => setManageColumnsDialogOpen(false)}
        onColumnsChange={setTableColumns}
      />

      {/* ROBUST Header Filter Popover */}
      <RobustColumnFilterPopover
        anchorEl={filterPopoverAnchorEl}
        column={filterPopoverColumn}
        onClose={handleFilterPopoverClose}
        onApplyFilter={handleApplyHeaderFilter}
        currentFilters={filterConditions}
      />

      {/* Context Menu for Header Right-Click */}
      <Menu
        open={contextMenu !== null}
        onClose={handleContextMenuClose}
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
      >
        {selectedColumn?.sortable && [
          <MenuItem key="sort-asc" onClick={() => handleSort('asc')}>
            <ListItemIcon>
              <ArrowUpward fontSize="small" />
            </ListItemIcon>
            <ListItemText>Sort A-Z</ListItemText>
          </MenuItem>,
          <MenuItem key="sort-desc" onClick={() => handleSort('desc')}>
            <ListItemIcon>
              <ArrowDownward fontSize="small" />
            </ListItemIcon>
            <ListItemText>Sort Z-A</ListItemText>
          </MenuItem>
        ]}
        
        <MenuItem onClick={() => setManageColumnsDialogOpen(true)}>
          <ListItemIcon>
            <ManageAccounts fontSize="small" />
          </ListItemIcon>
          <ListItemText>Manage Columns</ListItemText>
        </MenuItem>
      </Menu>

      {/* Enhanced Filter Dialog */}
      <Paper 
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1300,
          bgcolor: 'rgba(0, 0, 0, 0.5)',
          display: filterDialogOpen ? 'flex' : 'none',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onClick={() => setFilterDialogOpen(false)}
      >
        <Paper
          sx={{
            width: '90%',
            maxWidth: 700,
            maxHeight: '80vh',
            overflow: 'auto',
            borderRadius: 3,
            p: 2.5
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <Typography variant="h6" sx={{ 
            fontSize: '1.125rem',
            fontWeight: 600,
            color: '#1a1a1a',
            pb: 1,
            borderBottom: '1px solid #e0e0e0',
            mb: 2.5
          }}>
            Filter Deals
          </Typography>
          
          {/* Active Filters */}
          {filterConditions.length > 0 && (
            <Box sx={{ mb: 2.5 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Active Filters
              </Typography>
              <Stack spacing={0.75}>
                {filterConditions.map((condition) => (
                  <Box key={condition.id} sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1.5,
                    p: 1.5,
                    bgcolor: '#f8f9fa',
                    borderRadius: 2,
                    border: '1px solid #e0e0e0'
                  }}>
                    <Typography variant="body2" sx={{ minWidth: 100, fontSize: '0.8125rem' }}>
                      {initialTableColumns.find(col => col.id === condition.column)?.label}
                    </Typography>
                    <Typography variant="body2" sx={{ minWidth: 70, color: '#666', fontSize: '0.8125rem' }}>
                      {filterOperators.find(op => op.value === condition.operator)?.label}
                    </Typography>
                    <Typography variant="body2" sx={{ flex: 1, fontSize: '0.8125rem' }}>
                      "{condition.value}"
                    </Typography>
                    <IconButton 
                      size="small" 
                      onClick={() => handleRemoveFilter(condition.id)}
                      sx={{ color: '#f44336', p: 0.5 }}
                    >
                      <Close sx={{ fontSize: 14 }} />
                    </IconButton>
                  </Box>
                ))}
              </Stack>
            </Box>
          )}

          {/* Add New Filter */}
          <Box sx={{ 
            p: 2,
            border: '2px solid #e0e0e0',
            borderRadius: 3,
            bgcolor: '#fafafa'
          }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.875rem' }}>
              Add New Filter
            </Typography>
            
            <Grid container spacing={1} alignItems="center">
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Columns</InputLabel>
                  <Select
                    value={newFilterColumn}
                    label="Columns"
                    onChange={(e) => setNewFilterColumn(e.target.value)}
                    sx={{ 
                      bgcolor: 'white',
                      fontSize: '0.8125rem',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#42a5f5',
                        borderWidth: 1
                      }
                    }}
                  >
                    {filterableColumns.map((column) => (
                      <MenuItem key={column.id} value={column.id} sx={{ fontSize: '0.8125rem' }}>
                        {column.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Operator</InputLabel>
                  <Select
                    value={newFilterOperator}
                    label="Operator"
                    onChange={(e) => setNewFilterOperator(e.target.value)}
                    sx={{ 
                      bgcolor: 'white',
                      fontSize: '0.8125rem',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#42a5f5',
                        borderWidth: 1
                      }
                    }}
                  >
                    {filterOperators.map((operator) => (
                      <MenuItem key={operator.value} value={operator.value} sx={{ fontSize: '0.8125rem' }}>
                        {operator.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Value"
                  value={newFilterValue}
                  onChange={(e) => setNewFilterValue(e.target.value)}
                  placeholder="Enter filter value..."
                  sx={{ 
                    bgcolor: 'white',
                    '& .MuiOutlinedInput-root': {
                      fontSize: '0.8125rem',
                      '& fieldset': {
                        borderColor: '#42a5f5',
                        borderWidth: 1
                      }
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: '0.8125rem'
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} md={1}>
                <Button
                  variant="contained"
                  onClick={handleAddFilter}
                  disabled={!newFilterColumn || !newFilterValue}
                  sx={{ 
                    bgcolor: '#42a5f5',
                    height: 36,
                    minWidth: 36,
                    p: 0
                  }}
                >
                  <Add sx={{ fontSize: 16 }} />
                </Button>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ mt: 2.5, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button 
              onClick={() => setFilterDialogOpen(false)}
              variant="text"
              size="small"
              sx={{ 
                color: '#42a5f5',
                textTransform: 'none',
                fontSize: '0.8125rem'
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleClearAllFilters}
              variant="text"
              size="small"
              sx={{ 
                color: '#f44336',
                textTransform: 'none',
                fontSize: '0.8125rem'
              }}
            >
              Clear All
            </Button>
            <Button 
              onClick={() => setFilterDialogOpen(false)}
              variant="contained"
              size="small"
              sx={{ 
                bgcolor: '#42a5f5',
                textTransform: 'none',
                fontSize: '0.8125rem',
                px: 2.5,
                borderRadius: 2
              }}
            >
              Apply Filters
            </Button>
          </Box>
        </Paper>
      </Paper>
    </Box>
  );
}