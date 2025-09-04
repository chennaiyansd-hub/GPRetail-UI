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
  People,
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
  MoreVert
} from '@mui/icons-material';

// Enhanced customer data generator with more realistic data
const generateCustomerData = () => {
  const customerTypes = ['Wholesale', 'Retail', 'Distributor', 'Corporate'];
  const statuses = ['Active', 'Inactive', 'VIP', 'Blocked'];
  const categories = ['Premium', 'Regular', 'Budget'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Surat'];
  const companyNames = [
    'Fashion Hub Ltd.', 'Style Boutique', 'Trendy Textiles', 'Elite Fashion', 
    'Modern Wear Co.', 'Classic Clothing', 'Urban Style', 'Fabric World',
    'Textile Empire', 'Cotton Craft', 'Silk Route', 'Fashion Forward',
    'Weave Masters', 'Thread & Needle', 'Garment Gallery', 'Fabric Fantasy'
  ];
  const contactPersons = [
    'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sunita Singh', 'Rohit Gupta',
    'Neha Agarwal', 'Vikram Shah', 'Pooja Jain', 'Arjun Mehta', 'Ritu Das'
  ];

  return Array.from({ length: 175979 }, (_, index) => ({
    id: index + 1,
    customerCode: `C${String(index + 1).padStart(6, '0')}`,
    name: companyNames[Math.floor(Math.random() * companyNames.length)],
    contactPerson: contactPersons[Math.floor(Math.random() * contactPersons.length)],
    email: `customer${index + 1}@example.com`,
    phone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    customerType: customerTypes[Math.floor(Math.random() * customerTypes.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    city: cities[Math.floor(Math.random() * cities.length)],
    state: 'Maharashtra',
    status: statuses[Math.floor(Math.random() * statuses.length)],
    totalOrders: Math.floor(Math.random() * 150) + 1,
    totalRevenue: (Math.random() * 2000000 + 100000).toFixed(2),
    lastOrderDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    creditLimit: (Math.random() * 1000000 + 200000).toFixed(2),
    outstandingAmount: (Math.random() * 100000).toFixed(2),
    gstNumber: `27AAAAA0000A1Z${Math.floor(Math.random() * 10)}`,
    registrationDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    rating: (Math.random() * 2 + 3).toFixed(1)
  }));
};

// Table column definitions with enhanced features and resizable widths
const initialTableColumns = [
  { id: 'customerCode', label: 'Customer Code', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'name', label: 'Company Name', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'contactPerson', label: 'Contact Person', minWidth: 150, width: 150, sortable: true, filterable: true, visible: true },
  { id: 'customerType', label: 'Type', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'status', label: 'Status', minWidth: 100, width: 100, sortable: true, filterable: true, visible: true },
  { id: 'city', label: 'City', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'phone', label: 'Phone', minWidth: 150, width: 150, sortable: false, filterable: true, visible: true },
  { id: 'totalOrders', label: 'Orders', minWidth: 100, width: 100, sortable: true, filterable: false, visible: true },
  { id: 'totalRevenue', label: 'Revenue', minWidth: 140, width: 140, sortable: true, filterable: false, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 140, width: 140, sortable: false, filterable: false, visible: true }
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
function DeleteCustomerDialog({ open, customer, onClose, onConfirm }) {
  if (!customer) return null;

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
            Delete Customer
          </Typography>
          <Typography variant="body2" sx={{ color: '#666666', mt: 0.5 }}>
            This action cannot be undone
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <DialogContentText sx={{ mb: 3, fontSize: '0.95rem', color: '#444444' }}>
          Are you sure you want to delete this customer? All associated data will be permanently removed.
        </DialogContentText>

        {/* Customer Details Card */}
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
            Customer Details
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Customer Code
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {customer.customerCode}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Company Name
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {customer.name}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Contact Person
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {customer.contactPerson}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Customer Type
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {customer.customerType}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Total Orders
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {customer.totalOrders}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Total Revenue
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#2e7d32' }}>
                ₹{Number(customer.totalRevenue).toLocaleString()}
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
            onConfirm(customer);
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
          Delete Customer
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

// COMPLETELY REWRITTEN Header Filter Popover - Ultimate Robust Positioning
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

  console.log('🔧 Rendering robust filter popover for column:', column.label);
  console.log('🔧 Anchor element:', anchorEl);
  console.log('🔧 Anchor element position:', anchorEl.getBoundingClientRect());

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
            zIndex: 1400, // Higher z-index to ensure it appears above table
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

export function CustomerManagement({ onNavigationChange, onBack }) {
  const [customerData, setCustomerData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('customerCode');
  const [sortDirection, setSortDirection] = useState('asc');
  const [tableColumns, setTableColumns] = useState(initialTableColumns);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'add', 'edit', 'view'
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  
  // UI State
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [manageColumnsDialogOpen, setManageColumnsDialogOpen] = useState(false);
  
  // Delete Dialog State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  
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

  // ROBUST Header filter popover state - Multiple anchor strategies
  const [filterPopoverAnchorEl, setFilterPopoverAnchorEl] = useState(null);
  const [filterPopoverColumn, setFilterPopoverColumn] = useState(null);

  // Column resizing state
  const [resizing, setResizing] = useState(false);
  const [resizeColumn, setResizeColumn] = useState(null);
  const [startX, setStartX] = useState(0);
  const [startWidth, setStartWidth] = useState(0);

  // Table container ref for positioning context
  const tableContainerRef = useRef(null);

  // Form state for Add/Edit/View Customer
  const [customerForm, setCustomerForm] = useState({
    customerCode: '',
    companyName: '',
    contactPerson: '',
    customerType: '',
    primaryPhone: '',
    email: '',
    city: '',
    state: '',
    gstNumber: ''
  });

  // Enhanced navigation handler for going back to Customer Management list
  const handleBackToList = useCallback(() => {
    setCurrentView('list');
    setSelectedCustomer(null);
    // Reset form
    setCustomerForm({
      customerCode: '',
      companyName: '',
      contactPerson: '',
      customerType: '',
      primaryPhone: '',
      email: '',
      city: '',
      state: '',
      gstNumber: ''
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
            return ['CRM Menus', 'Customer Management', 'Add Customer'];
          case 'edit':
            return ['CRM Menus', 'Customer Management', 'Edit Customer'];
          case 'view':
            return ['CRM Menus', 'Customer Management', 'View Customer'];
          default:
            return ['CRM Menus', 'Customer Management'];
        }
      };

      const breadcrumbs = getBreadcrumbPath();
      
      // Always allow going back - either to list or to CRM main menu
      const canGoBack = true;
      
      // Provide the appropriate back handler based on current view
      let backHandler;
      if (currentView === 'list') {
        // From main Customer Management page, go back to CRM Menus
        backHandler = handleBackToCRMMenus;
      } else {
        // From Add/Edit/View pages, go back to Customer Management list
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
    const data = generateCustomerData();
    setCustomerData(data);
    setFilteredData(data);
  }, []);

  // Enhanced filtering and sorting
  useEffect(() => {
    let filtered = customerData.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.customerCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email.toLowerCase().includes(searchTerm.toLowerCase());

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
  }, [searchTerm, customerData, sortField, sortDirection, filterConditions]);

  // Fixed Context menu handlers - Allow both right-click and filter functionality
  const handleHeaderRightClick = useCallback((event, column) => {
    // Only prevent default for right-click events, not other interactions
    if (event.type === 'contextmenu') {
      event.preventDefault();
      event.stopPropagation(); // Stop propagation to prevent conflicts
      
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

  // COMPLETELY REWRITTEN Header filter handlers - Ultimate robust positioning
  const handleFilterPopoverOpen = (event, column) => {
    console.log('🔧 === ROBUST FILTER OPENING DEBUG ===');
    console.log('🔧 Column:', column.label);
    console.log('🔧 Event type:', event.type);
    console.log('🔧 Event target:', event.target);
    console.log('🔧 Event currentTarget:', event.currentTarget);
    
    // Prevent event bubbling
    event.preventDefault();
    event.stopPropagation();
    
    // Close any existing context menu
    setContextMenu(null);
    setSelectedColumn(null);
    
    // Strategy 1: Try to find the table header cell using multiple methods
    const buttonElement = event.currentTarget;
    let anchorElement = null;
    
    console.log('🔧 Button element:', buttonElement);
    console.log('🔧 Button position:', buttonElement.getBoundingClientRect());
    
    // Method 1: Direct parent traversal to find TableCell
    let currentElement = buttonElement;
    while (currentElement && currentElement.tagName !== 'TH' && currentElement !== document.body) {
      currentElement = currentElement.parentElement;
      console.log('🔧 Traversing element:', currentElement?.tagName, currentElement);
    }
    
    if (currentElement && currentElement.tagName === 'TH') {
      anchorElement = currentElement;
      console.log('🔧 Found TH via traversal:', anchorElement);
      console.log('🔧 TH position:', anchorElement.getBoundingClientRect());
    }
    
    // Method 2: If Method 1 fails, use closest() as fallback
    if (!anchorElement) {
      const closestTh = buttonElement.closest('th');
      if (closestTh) {
        anchorElement = closestTh;
        console.log('🔧 Found TH via closest():', anchorElement);
        console.log('🔧 TH position:', anchorElement.getBoundingClientRect());
      }
    }
    
    // Method 3: If both fail, use the button itself as anchor
    if (!anchorElement) {
      anchorElement = buttonElement;
      console.log('🔧 Using button as fallback anchor:', anchorElement);
      console.log('🔧 Button position:', anchorElement.getBoundingClientRect());
    }
    
    // Final check: Ensure we have a valid anchor
    if (anchorElement && anchorElement.getBoundingClientRect) {
      const rect = anchorElement.getBoundingClientRect();
      console.log('🔧 Final anchor rect:', rect);
      
      // Only proceed if element is visible and has dimensions
      if (rect.width > 0 && rect.height > 0) {
        setFilterPopoverAnchorEl(anchorElement);
        setFilterPopoverColumn(column);
        console.log('🔧 ✅ Successfully set anchor element');
      } else {
        console.log('🔧 ❌ Anchor element has no dimensions');
      }
    } else {
      console.log('🔧 ❌ No valid anchor element found');
    }
    
    console.log('🔧 === END DEBUG ===');
  };

  const handleFilterPopoverClose = () => {
    console.log('🔧 Closing robust filter popover');
    setFilterPopoverAnchorEl(null);
    setFilterPopoverColumn(null);
  };

  // SIMPLIFIED Apply header filter function - Single filter per column only
  const handleApplyHeaderFilter = useCallback((columnId, operator, value) => {
    console.log('🔧 Applying robust header filter:', { columnId, operator, value });
    
    if (value === '') {
      // Remove filter for this column
      setFilterConditions(prev => {
        const updated = prev.filter(f => f.column !== columnId);
        console.log('🔧 Removed filter, updated conditions:', updated);
        return updated;
      });
    } else {
      // Add or update filter for this column (single filter only)
      setFilterConditions(prev => {
        const withoutCurrent = prev.filter(f => f.column !== columnId);
        const updated = [...withoutCurrent, { 
          id: Date.now(), 
          column: columnId, 
          operator, 
          value 
        }];
        
        console.log('🔧 Added/updated filter, updated conditions:', updated);
        return updated;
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
      + "Customer Code,Company Name,Contact Person,Type,Status,City,Phone,Orders,Revenue\n"
      + filteredData.map(customer => 
          [customer.customerCode, customer.name, customer.contactPerson, customer.customerType, 
           customer.status, customer.city, customer.phone, customer.totalOrders, customer.totalRevenue].join(",")
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "customers_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Column resizing handlers
  const handleMouseDown = (e, column) => {
    e.preventDefault();
    setResizing(true);
    setResizeColumn(column.id);
    setStartX(e.clientX);
    setStartWidth(column.width);
  };

  const handleMouseMove = useCallback((e) => {
    if (!resizing || !resizeColumn) return;
    
    const diff = e.clientX - startX;
    const newWidth = Math.max(startWidth + diff, 80);
    
    setTableColumns(prev =>
      prev.map(col =>
        col.id === resizeColumn
          ? { ...col, width: newWidth }
          : col
      )
    );
  }, [resizing, resizeColumn, startX, startWidth]);

  const handleMouseUp = useCallback(() => {
    setResizing(false);
    setResizeColumn(null);
  }, []);

  useEffect(() => {
    if (resizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [resizing, handleMouseMove, handleMouseUp]);

  // Action handlers - Fixed View Button to work like Edit
  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setCustomerForm({
      customerCode: customer.customerCode,
      companyName: customer.name,
      contactPerson: customer.contactPerson,
      customerType: customer.customerType,
      primaryPhone: customer.phone,
      email: customer.email,
      city: customer.city,
      state: customer.state,
      gstNumber: customer.gstNumber
    });
    setCurrentView('view'); // Set view mode instead of opening popup
  };

  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer);
    setCustomerForm({
      customerCode: customer.customerCode,
      companyName: customer.name,
      contactPerson: customer.contactPerson,
      customerType: customer.customerType,
      primaryPhone: customer.phone,
      email: customer.email,
      city: customer.city,
      state: customer.state,
      gstNumber: customer.gstNumber
    });
    setCurrentView('edit');
  };

  const handleAddCustomer = () => {
    setCustomerForm({
      customerCode: '',
      companyName: '',
      contactPerson: '',
      customerType: '',
      primaryPhone: '',
      email: '',
      city: '',
      state: '',
      gstNumber: ''
    });
    setCurrentView('add');
  };

  const handleSaveCustomer = () => {
    if (currentView === 'edit') {
      setCustomerData(prev => 
        prev.map(c => 
          c.id === selectedCustomer.id 
            ? { ...c, ...customerForm }
            : c
        )
      );
      console.log('Updated customer:', customerForm);
    } else if (currentView === 'add') {
      console.log('Adding new customer:', customerForm);
    }
    // Navigate back to list view
    handleBackToList();
  };

  // Enhanced delete handler with custom dialog
  const handleDeleteCustomer = (customer) => {
    setCustomerToDelete(customer);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = (customer) => {
    setCustomerData(prev => prev.filter(c => c.id !== customer.id));
    console.log('Deleted customer:', customer);
    setDeleteDialogOpen(false);
    setCustomerToDelete(null);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setCustomerToDelete(null);
  };

  // Fixed Print handler - Enhanced to handle popup blockers and ensure it works
  const handlePrintCustomer = (customer) => {
    try {
      // Create print content with better formatting
      const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Customer Information - ${customer.customerCode}</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              padding: 20px; 
              margin: 0;
              line-height: 1.6;
            }
            .header { 
              color: #42a5f5; 
              border-bottom: 2px solid #42a5f5;
              padding-bottom: 10px;
              margin-bottom: 20px;
            }
            .info { 
              margin: 10px 0; 
              display: flex;
              padding: 8px 0;
              border-bottom: 1px solid #eee;
            }
            .label {
              font-weight: bold;
              min-width: 150px;
              color: #333;
            }
            .value {
              color: #666;
            }
            .revenue {
              color: #2e7d32;
              font-weight: bold;
            }
            @media print {
              body { margin: 0; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Customer Information</h1>
            <p>GpRetail - Textile Billing System</p>
          </div>
          
          <div class="info">
            <span class="label">Customer Code:</span>
            <span class="value">${customer.customerCode}</span>
          </div>
          <div class="info">
            <span class="label">Company Name:</span>
            <span class="value">${customer.name}</span>
          </div>
          <div class="info">
            <span class="label">Contact Person:</span>
            <span class="value">${customer.contactPerson}</span>
          </div>
          <div class="info">
            <span class="label">Customer Type:</span>
            <span class="value">${customer.customerType}</span>
          </div>
          <div class="info">
            <span class="label">Status:</span>
            <span class="value">${customer.status}</span>
          </div>
          <div class="info">
            <span class="label">City:</span>
            <span class="value">${customer.city}</span>
          </div>
          <div class="info">
            <span class="label">Phone:</span>
            <span class="value">${customer.phone}</span>
          </div>
          <div class="info">
            <span class="label">Email:</span>
            <span class="value">${customer.email}</span>
          </div>
          <div class="info">
            <span class="label">Total Orders:</span>
            <span class="value">${customer.totalOrders}</span>
          </div>
          <div class="info">
            <span class="label">Total Revenue:</span>
            <span class="value revenue">₹${Number(customer.totalRevenue).toLocaleString()}</span>
          </div>
          <div class="info">
            <span class="label">GST Number:</span>
            <span class="value">${customer.gstNumber}</span>
          </div>
          
          <script>
            // Auto print when page loads
            window.onload = function() {
              window.print();
              // Close window after printing
              setTimeout(function() {
                window.close();
              }, 1000);
            };
          </script>
        </body>
        </html>
      `;
      
      // Try to open print window
      const printWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes,resizable=yes');
      
      if (printWindow) {
        printWindow.document.write(printContent);
        printWindow.document.close();
        
        // Ensure the print window is focused
        printWindow.focus();
      } else {
        // If popup was blocked, create a fallback blob URL approach
        const blob = new Blob([printContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        // Create a hidden iframe for printing
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = url;
        
        iframe.onload = function() {
          try {
            iframe.contentWindow.print();
            // Clean up after printing
            setTimeout(() => {
              document.body.removeChild(iframe);
              URL.revokeObjectURL(url);
            }, 1000);
          } catch (error) {
            console.error('Print failed:', error);
            // Fallback: download as HTML file
            const link = document.createElement('a');
            link.href = url;
            link.download = `customer-${customer.customerCode}.html`;
            link.click();
            URL.revokeObjectURL(url);
          }
        };
        
        document.body.appendChild(iframe);
      }
    } catch (error) {
      console.error('Print functionality error:', error);
      // Ultimate fallback: copy to clipboard
      const simpleContent = `Customer Information\n\n` +
        `Customer Code: ${customer.customerCode}\n` +
        `Company Name: ${customer.name}\n` +
        `Contact Person: ${customer.contactPerson}\n` +
        `Type: ${customer.customerType}\n` +
        `Status: ${customer.status}\n` +
        `City: ${customer.city}\n` +
        `Phone: ${customer.phone}\n` +
        `Total Orders: ${customer.totalOrders}\n` +
        `Total Revenue: ₹${Number(customer.totalRevenue).toLocaleString()}`;
      
      navigator.clipboard.writeText(simpleContent).then(() => {
        alert('Customer information copied to clipboard!');
      }).catch(() => {
        alert('Print failed. Please try again or contact support.');
      });
    }
  };

  const handleCustomerFormChange = (field, value) => {
    setCustomerForm(prev => ({ ...prev, [field]: value }));
  };

  const getStatusChip = (status) => {
    const colors = {
      'Active': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
      'Inactive': { bg: '#f5f5f5', color: '#757575', border: '#bdbdbd' },
      'VIP': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
      'Blocked': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' }
    };
    
    const colorConfig = colors[status] || colors['Inactive'];
    
    return (
      <Chip
        label={status}
        size="small"
        variant="outlined"
        sx={{ 
          fontSize: '0.75rem',
          fontWeight: 500,
          minWidth: 70,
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

  // Render form for Add/Edit/View Customer - Enhanced with View Mode
  const renderCustomerForm = () => {
    const isViewMode = currentView === 'view';
    const formTitle = isViewMode ? 'View Customer Details' : 
                     currentView === 'add' ? 'Add New Customer' : 
                     `Edit Customer - ${selectedCustomer?.name}`;

    return (
      <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#fafafa' }}>
        <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
          <Paper sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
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
                  label="Company Name *"
                  value={customerForm.companyName}
                  onChange={(e) => handleCustomerFormChange('companyName', e.target.value)}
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
                  value={customerForm.contactPerson}
                  onChange={(e) => handleCustomerFormChange('contactPerson', e.target.value)}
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
                <FormControl fullWidth size="small" required>
                  <InputLabel>Customer Type</InputLabel>
                  <Select
                    value={customerForm.customerType}
                    label="Customer Type"
                    onChange={(e) => handleCustomerFormChange('customerType', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Wholesale">Wholesale</MenuItem>
                    <MenuItem value="Retail">Retail</MenuItem>
                    <MenuItem value="Distributor">Distributor</MenuItem>
                    <MenuItem value="Corporate">Corporate</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Phone *"
                  value={customerForm.primaryPhone}
                  onChange={(e) => handleCustomerFormChange('primaryPhone', e.target.value)}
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
                  value={customerForm.email}
                  onChange={(e) => handleCustomerFormChange('email', e.target.value)}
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
                  label="City"
                  value={customerForm.city}
                  onChange={(e) => handleCustomerFormChange('city', e.target.value)}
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
                  label="State"
                  value={customerForm.state}
                  onChange={(e) => handleCustomerFormChange('state', e.target.value)}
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
                  label="GST Number"
                  value={customerForm.gstNumber}
                  onChange={(e) => handleCustomerFormChange('gstNumber', e.target.value)}
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>

              {/* Additional fields for view mode */}
              {isViewMode && selectedCustomer && (
                <>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Customer Code"
                      value={selectedCustomer.customerCode}
                      disabled
                      sx={{
                        '& .MuiInputBase-input': {
                          bgcolor: '#f5f5f5'
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Status"
                      value={selectedCustomer.status}
                      disabled
                      sx={{
                        '& .MuiInputBase-input': {
                          bgcolor: '#f5f5f5'
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Total Orders"
                      value={selectedCustomer.totalOrders}
                      disabled
                      sx={{
                        '& .MuiInputBase-input': {
                          bgcolor: '#f5f5f5'
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Total Revenue"
                      value={`₹${Number(selectedCustomer.totalRevenue).toLocaleString()}`}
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
                  onClick={handleSaveCustomer}
                  variant="contained"
                  size="small"
                  sx={{ px: 3, bgcolor: '#42a5f5' }}
                >
                  {currentView === 'add' ? 'Save Customer' : 'Save Changes'}
                </Button>
              )}
              {isViewMode && (
                <Button 
                  onClick={() => {
                    setCurrentView('edit');
                    // Update navigation for edit mode
                    if (onNavigationChange) {
                      onNavigationChange({
                        breadcrumbs: ['CRM Menus', 'Customer Management', 'Edit Customer'],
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
                  Edit Customer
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
                    Customer Management
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#666666',
                    fontSize: '0.6125rem'
                  }}>
                    Manage customer relationships and track business performance
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#f3f4f6' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <People sx={{ color: '#6366f1', fontSize: 18 }} />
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
                            Total Customers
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
                            {filteredData.filter(c => c.status === 'Active').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Active
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fffbeb' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Star sx={{ color: '#f59e0b', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(c => c.status === 'VIP').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            VIP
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
                {/* Add Customer Button */}
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleAddCustomer}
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
                  Add Customer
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

                  {/* Search Button - Click-based */}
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
                        placeholder="Search customers..."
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
                            },
                            '&::after': index < visibleColumns.length - 1 ? {
                              content: '""',
                              position: 'absolute',
                              right: 0,
                              top: 0,
                              bottom: 0,
                              width: '4px',
                              cursor: 'col-resize',
                              bgcolor: 'transparent',
                              '&:hover': {
                                bgcolor: '#42a5f5'
                              }
                            } : {}
                          }}
                        >
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            position: 'relative'
                          }}>
                            {column.label}
                            
                            {/* Show icons based on hover state and column properties */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              {/* Sort indicator - always visible when active */}
                              {column.sortable && sortField === column.id && (
                                <Box sx={{ ml: 0.5 }}>
                                  {sortDirection === 'asc' ? 
                                    <ArrowUpward sx={{ fontSize: 12 }} /> : 
                                    <ArrowDownward sx={{ fontSize: 12 }} />
                                  }
                                </Box>
                              )}
                              
                              {/* Filter indicator - always visible when active */}
                              {filterConditions.some(f => f.column === column.id) && (
                                <FilterAlt sx={{ fontSize: 12, color: '#42a5f5', fontWeight: 'bold' }} />
                              )}
                              
                              {/* ROBUST 3-dot menu icon - show on hover if column is filterable */}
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
                                    onClick={(e) => {
                                      console.log('🔧 3-dot menu clicked for column:', column.label);
                                      handleFilterPopoverOpen(e, column);
                                    }}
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
                          
                          {index < visibleColumns.length - 1 && (
                            <Box
                              sx={{
                                position: 'absolute',
                                right: -2,
                                top: 0,
                                bottom: 0,
                                width: 4,
                                cursor: 'col-resize',
                                zIndex: 1
                              }}
                              onMouseDown={(e) => handleMouseDown(e, column)}
                            />
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredData
                      .slice(startIndex, endIndex)
                      .map((customer, index) => (
                        <TableRow 
                          key={customer.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' },
                            height: 48
                          }}
                        >
                          {visibleColumns.map((column) => {
                            const value = customer[column.id];
                            
                            if (column.id === 'status') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  {getStatusChip(value)}
                                </TableCell>
                              );
                            } else if (column.id === 'totalRevenue') {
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
                                    <Tooltip title="View Customer">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewCustomer(customer)}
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
                                    <Tooltip title="Edit Customer">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEditCustomer(customer)}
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
                                    <Tooltip title="Print Customer">
                                      <IconButton
                                        size="small"
                                        onClick={() => handlePrintCustomer(customer)}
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
                                        <Print sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Customer">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleDeleteCustomer(customer)}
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
        renderCustomerForm()
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteCustomerDialog
        open={deleteDialogOpen}
        customer={customerToDelete}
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

      {/* ROBUST Header Filter Popover - Ultimate positioning solution */}
      <RobustColumnFilterPopover
        anchorEl={filterPopoverAnchorEl}
        column={filterPopoverColumn}
        onClose={handleFilterPopoverClose}
        onApplyFilter={handleApplyHeaderFilter}
        currentFilters={filterConditions}
      />

      {/* Context Menu for Header Right-Click - Fixed to work alongside filter functionality */}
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

      {/* Enhanced Filter Dialog - Compact Size */}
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
            maxWidth: 700, // Reduced from 800
            maxHeight: '80vh',
            overflow: 'auto',
            borderRadius: 3,
            p: 2.5 // Reduced from 3
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <Typography variant="h6" sx={{ 
            fontSize: '1.125rem', // Reduced from 1.25rem
            fontWeight: 600,
            color: '#1a1a1a',
            pb: 1,
            borderBottom: '1px solid #e0e0e0',
            mb: 2.5 // Reduced from 3
          }}>
            Filter Customers
          </Typography>
          
          {/* Active Filters */}
          {filterConditions.length > 0 && (
            <Box sx={{ mb: 2.5 }}> {/* Reduced from 3 */}
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Active Filters
              </Typography>
              <Stack spacing={0.75}> {/* Reduced from 1 */}
                {filterConditions.map((condition) => (
                  <Box key={condition.id} sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1.5, // Reduced from 2
                    p: 1.5, // Reduced from 2
                    bgcolor: '#f8f9fa',
                    borderRadius: 2,
                    border: '1px solid #e0e0e0'
                  }}>
                    <Typography variant="body2" sx={{ minWidth: 100, fontSize: '0.8125rem' }}> {/* Reduced minWidth and fontSize */}
                      {initialTableColumns.find(col => col.id === condition.column)?.label}
                    </Typography>
                    <Typography variant="body2" sx={{ minWidth: 70, color: '#666', fontSize: '0.8125rem' }}> {/* Reduced minWidth and fontSize */}
                      {filterOperators.find(op => op.value === condition.operator)?.label}
                    </Typography>
                    <Typography variant="body2" sx={{ flex: 1, fontSize: '0.8125rem' }}> {/* Reduced fontSize */}
                      "{condition.value}"
                    </Typography>
                    <IconButton 
                      size="small" 
                      onClick={() => handleRemoveFilter(condition.id)}
                      sx={{ color: '#f44336', p: 0.5 }} // Reduced padding
                    >
                      <Close sx={{ fontSize: 14 }} />
                    </IconButton>
                  </Box>
                ))}
              </Stack>
            </Box>
          )}

          {/* Add New Filter - Compact Layout */}
          <Box sx={{ 
            p: 2, // Reduced from 3
            border: '2px solid #e0e0e0',
            borderRadius: 3,
            bgcolor: '#fafafa'
          }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.875rem' }}> {/* Reduced mb and fontSize */}
              Add New Filter
            </Typography>
            
            <Grid container spacing={1} alignItems="center"> {/* Reduced spacing from 2 to 1 */}
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Columns</InputLabel> {/* Reduced fontSize */}
                  <Select
                    value={newFilterColumn}
                    label="Columns"
                    onChange={(e) => setNewFilterColumn(e.target.value)}
                    sx={{ 
                      bgcolor: 'white',
                      fontSize: '0.8125rem', // Reduced fontSize
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#42a5f5',
                        borderWidth: 1 // Reduced from 2
                      }
                    }}
                  >
                    {filterableColumns.map((column) => (
                      <MenuItem key={column.id} value={column.id} sx={{ fontSize: '0.8125rem' }}> {/* Reduced fontSize */}
                        {column.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel sx={{ fontSize: '0.8125rem' }}>Operator</InputLabel> {/* Reduced fontSize */}
                  <Select
                    value={newFilterOperator}
                    label="Operator"
                    onChange={(e) => setNewFilterOperator(e.target.value)}
                    sx={{ 
                      bgcolor: 'white',
                      fontSize: '0.8125rem', // Reduced fontSize
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#42a5f5',
                        borderWidth: 1 // Reduced from 2
                      }
                    }}
                  >
                    {filterOperators.map((operator) => (
                      <MenuItem key={operator.value} value={operator.value} sx={{ fontSize: '0.8125rem' }}> {/* Reduced fontSize */}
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
                      fontSize: '0.8125rem', // Reduced fontSize
                      '& fieldset': {
                        borderColor: '#42a5f5',
                        borderWidth: 1 // Reduced from 2
                      }
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: '0.8125rem' // Reduced fontSize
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
                    height: 36, // Reduced from 40
                    minWidth: 36, // Reduced from 40
                    p: 0
                  }}
                >
                  <Add sx={{ fontSize: 16 }} /> {/* Reduced from default */}
                </Button>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ mt: 2.5, display: 'flex', gap: 1, justifyContent: 'flex-end' }}> {/* Reduced mt and gap */}
            <Button 
              onClick={() => setFilterDialogOpen(false)}
              variant="text"
              size="small" // Added size="small"
              sx={{ 
                color: '#42a5f5',
                textTransform: 'none',
                fontSize: '0.8125rem' // Reduced fontSize
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleClearAllFilters}
              variant="text"
              size="small" // Added size="small"
              sx={{ 
                color: '#f44336',
                textTransform: 'none',
                fontSize: '0.8125rem' // Reduced fontSize
              }}
            >
              Clear All
            </Button>
            <Button 
              onClick={() => setFilterDialogOpen(false)}
              variant="contained"
              size="small" // Added size="small"
              sx={{ 
                bgcolor: '#42a5f5',
                textTransform: 'none',
                fontSize: '0.8125rem', // Reduced fontSize
                px: 2.5, // Reduced from 3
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