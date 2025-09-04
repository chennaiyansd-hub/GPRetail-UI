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
  Send,
  FileCopy,
  ShoppingCart,
  AccessTime,
  Cancel,
  Email,
  Meeting,
  Assignment,
  CheckBox,
  EventNote
} from '@mui/icons-material';

// Enhanced contact log data generator with realistic data
const generateContactLogData = () => {
  const contactTypes = ['Call', 'Email', 'Meeting', 'Visit', 'Demo', 'Support'];
  const contactStatuses = ['Scheduled', 'Completed', 'Cancelled', 'Rescheduled', 'Follow-up Required'];
  const priorities = ['High', 'Medium', 'Low'];
  const purposes = ['Sales', 'Support', 'Follow-up', 'Demo', 'Complaint', 'Query', 'Negotiation', 'Closing'];
  const outcomes = ['Successful', 'Postponed', 'Rejected', 'Interested', 'Not Reachable', 'Follow-up Needed'];
  const salesReps = [
    'John Smith', 'Sarah Johnson', 'Mike Wilson', 'Lisa Brown', 'David Jones',
    'Emma Davis', 'Chris Miller', 'Anna Taylor', 'Tom Anderson', 'Kate Wilson',
    'Alex Rodriguez', 'Maria Garcia', 'James Thompson', 'Nicole White', 'Ryan Lee'
  ];
  const customers = [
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

  return Array.from({ length: 14562 }, (_, index) => ({
    id: index + 1,
    contactId: `C${String(index + 1).padStart(6, '0')}`,
    customerName: customers[Math.floor(Math.random() * customers.length)],
    contactPerson: contactPersons[Math.floor(Math.random() * contactPersons.length)],
    email: `contact${index + 1}@company.com`,
    phone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    contactType: contactTypes[Math.floor(Math.random() * contactTypes.length)],
    contactStatus: contactStatuses[Math.floor(Math.random() * contactStatuses.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    purpose: purposes[Math.floor(Math.random() * purposes.length)],
    outcome: outcomes[Math.floor(Math.random() * outcomes.length)],
    contactDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    contactTime: `${Math.floor(Math.random() * 12) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
    duration: Math.floor(Math.random() * 120) + 15, // 15-135 minutes
    followUpDate: new Date(Date.now() + Math.random() * 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    salesRep: salesReps[Math.floor(Math.random() * salesReps.length)],
    createdDate: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastModifiedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    notes: `Contact discussion regarding ${purposes[Math.floor(Math.random() * purposes.length)].toLowerCase()} requirements`,
    location: ['Office', 'Customer Site', 'Phone', 'Video Call', 'Exhibition'][Math.floor(Math.random() * 5)],
    dealValue: Math.random() > 0.5 ? (Math.random() * 2000000 + 100000).toFixed(2) : null,
    nextAction: ['Follow-up Call', 'Send Proposal', 'Schedule Meeting', 'Send Samples', 'Close Deal'][Math.floor(Math.random() * 5)]
  }));
};

// Table column definitions for contact logs
const initialTableColumns = [
  { id: 'contactId', label: 'Contact ID', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'customerName', label: 'Customer Name', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'contactPerson', label: 'Contact Person', minWidth: 150, width: 150, sortable: true, filterable: true, visible: true },
  { id: 'contactType', label: 'Contact Type', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'contactStatus', label: 'Status', minWidth: 140, width: 140, sortable: true, filterable: true, visible: true },
  { id: 'priority', label: 'Priority', minWidth: 100, width: 100, sortable: true, filterable: true, visible: true },
  { id: 'contactDate', label: 'Contact Date', minWidth: 120, width: 120, sortable: true, filterable: false, visible: true },
  { id: 'duration', label: 'Duration', minWidth: 100, width: 100, sortable: true, filterable: false, visible: true },
  { id: 'salesRep', label: 'Sales Rep', minWidth: 130, width: 130, sortable: true, filterable: true, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 220, width: 220, sortable: false, filterable: false, visible: true }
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
function DeleteContactDialog({ open, contact, onClose, onConfirm }) {
  if (!contact) return null;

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
            Delete Contact Log
          </Typography>
          <Typography variant="body2" sx={{ color: '#666666', mt: 0.5 }}>
            This action cannot be undone
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <DialogContentText sx={{ mb: 3, fontSize: '0.95rem', color: '#444444' }}>
          Are you sure you want to delete this contact log? All associated data will be permanently removed.
        </DialogContentText>

        {/* Contact Details Card */}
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
            Contact Log Details
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Contact ID
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {contact.contactId}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Customer Name
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {contact.customerName}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Contact Type
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {contact.contactType}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Status
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {contact.contactStatus}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Contact Date
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {contact.contactDate}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Duration
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1976d2' }}>
                {contact.duration} mins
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
            onConfirm(contact);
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
          Delete Contact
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

export function ContactLog({ onNavigationChange, onBack }) {
  const [contactData, setContactData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('contactId');
  const [sortDirection, setSortDirection] = useState('asc');
  const [tableColumns, setTableColumns] = useState(initialTableColumns);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'add', 'edit', 'view'
  const [selectedContact, setSelectedContact] = useState(null);
  
  // UI State
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [manageColumnsDialogOpen, setManageColumnsDialogOpen] = useState(false);
  
  // Delete Dialog State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);
  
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

  // Form state for Add/Edit/View Contact
  const [contactForm, setContactForm] = useState({
    contactId: '',
    customerName: '',
    contactPerson: '',
    email: '',
    phone: '',
    contactType: '',
    contactStatus: '',
    priority: '',
    purpose: '',
    outcome: '',
    contactDate: '',
    contactTime: '',
    duration: '',
    followUpDate: '',
    salesRep: '',
    location: '',
    notes: '',
    dealValue: '',
    nextAction: ''
  });

  // Enhanced navigation handler for going back to Contact Log list
  const handleBackToList = useCallback(() => {
    setCurrentView('list');
    setSelectedContact(null);
    // Reset form
    setContactForm({
      contactId: '',
      customerName: '',
      contactPerson: '',
      email: '',
      phone: '',
      contactType: '',
      contactStatus: '',
      priority: '',
      purpose: '',
      outcome: '',
      contactDate: '',
      contactTime: '',
      duration: '',
      followUpDate: '',
      salesRep: '',
      location: '',
      notes: '',
      dealValue: '',
      nextAction: ''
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
            return ['CRM Menus', 'Contact Log', 'Add Contact'];
          case 'edit':
            return ['CRM Menus', 'Contact Log', 'Edit Contact'];
          case 'view':
            return ['CRM Menus', 'Contact Log', 'View Contact'];
          default:
            return ['CRM Menus', 'Contact Log'];
        }
      };

      const breadcrumbs = getBreadcrumbPath();
      
      // Always allow going back - either to list or to CRM main menu
      const canGoBack = true;
      
      // Provide the appropriate back handler based on current view
      let backHandler;
      if (currentView === 'list') {
        // From main Contact Log page, go back to CRM Menus
        backHandler = handleBackToCRMMenus;
      } else {
        // From Add/Edit/View pages, go back to Contact Log list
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
    const data = generateContactLogData();
    setContactData(data);
    setFilteredData(data);
  }, []);

  // Enhanced filtering and sorting
  useEffect(() => {
    let filtered = contactData.filter(item => {
      const matchesSearch = 
        item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.contactId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.contactType.toLowerCase().includes(searchTerm.toLowerCase());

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
  }, [searchTerm, contactData, sortField, sortDirection, filterConditions]);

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
      + "Contact ID,Customer Name,Contact Person,Contact Type,Status,Priority,Contact Date,Duration,Sales Rep\n"
      + filteredData.map(contact => 
          [contact.contactId, contact.customerName, contact.contactPerson, contact.contactType, 
           contact.contactStatus, contact.priority, contact.contactDate, contact.duration, contact.salesRep].join(",")
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "contact_log_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Action handlers
  const handleViewContact = (contact) => {
    setSelectedContact(contact);
    setContactForm({
      contactId: contact.contactId,
      customerName: contact.customerName,
      contactPerson: contact.contactPerson,
      email: contact.email,
      phone: contact.phone,
      contactType: contact.contactType,
      contactStatus: contact.contactStatus,
      priority: contact.priority,
      purpose: contact.purpose,
      outcome: contact.outcome,
      contactDate: contact.contactDate,
      contactTime: contact.contactTime,
      duration: contact.duration,
      followUpDate: contact.followUpDate,
      salesRep: contact.salesRep,
      location: contact.location,
      notes: contact.notes,
      dealValue: contact.dealValue,
      nextAction: contact.nextAction
    });
    setCurrentView('view');
  };

  const handleEditContact = (contact) => {
    setSelectedContact(contact);
    setContactForm({
      contactId: contact.contactId,
      customerName: contact.customerName,
      contactPerson: contact.contactPerson,
      email: contact.email,
      phone: contact.phone,
      contactType: contact.contactType,
      contactStatus: contact.contactStatus,
      priority: contact.priority,
      purpose: contact.purpose,
      outcome: contact.outcome,
      contactDate: contact.contactDate,
      contactTime: contact.contactTime,
      duration: contact.duration,
      followUpDate: contact.followUpDate,
      salesRep: contact.salesRep,
      location: contact.location,
      notes: contact.notes,
      dealValue: contact.dealValue,
      nextAction: contact.nextAction
    });
    setCurrentView('edit');
  };

  const handleAddContact = () => {
    setContactForm({
      contactId: '',
      customerName: '',
      contactPerson: '',
      email: '',
      phone: '',
      contactType: '',
      contactStatus: '',
      priority: '',
      purpose: '',
      outcome: '',
      contactDate: '',
      contactTime: '',
      duration: '',
      followUpDate: '',
      salesRep: '',
      location: '',
      notes: '',
      dealValue: '',
      nextAction: ''
    });
    setCurrentView('add');
  };

  const handleSaveContact = () => {
    if (currentView === 'edit') {
      setContactData(prev => 
        prev.map(c => 
          c.id === selectedContact.id 
            ? { ...c, ...contactForm }
            : c
        )
      );
      console.log('Updated contact:', contactForm);
    } else if (currentView === 'add') {
      console.log('Adding new contact:', contactForm);
    }
    handleBackToList();
  };

  const handleDeleteContact = (contact) => {
    setContactToDelete(contact);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = (contact) => {
    setContactData(prev => prev.filter(c => c.id !== contact.id));
    console.log('Deleted contact:', contact);
    setDeleteDialogOpen(false);
    setContactToDelete(null);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setContactToDelete(null);
  };

  const handleContactFormChange = (field, value) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  // Status and priority chip functions
  const getContactTypeChip = (type) => {
    const colors = {
      'Call': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
      'Email': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
      'Meeting': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ba68c8' },
      'Visit': { bg: '#e8f5e8', color: '#388e3c', border: '#81c784' },
      'Demo': { bg: '#fce4ec', color: '#c2185b', border: '#f48fb1' },
      'Support': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' }
    };
    
    const colorConfig = colors[type] || colors['Call'];
    
    return (
      <Chip
        label={type}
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

  const getStatusChip = (status) => {
    const colors = {
      'Scheduled': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
      'Completed': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
      'Cancelled': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' },
      'Rescheduled': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
      'Follow-up Required': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ba68c8' }
    };
    
    const colorConfig = colors[status] || colors['Scheduled'];
    
    return (
      <Chip
        label={status}
        size="small"
        variant="outlined"
        sx={{ 
          fontSize: '0.75rem',
          fontWeight: 500,
          minWidth: 90,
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

  const getPriorityChip = (priority) => {
    const colors = {
      'High': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' },
      'Medium': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
      'Low': { bg: '#e8f5e8', color: '#388e3c', border: '#81c784' }
    };
    
    const colorConfig = colors[priority] || colors['Medium'];
    
    return (
      <Chip
        label={priority}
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

  // Calculate current week data
  const currentWeek = new Date();
  currentWeek.setDate(currentWeek.getDate() - currentWeek.getDay()); // Start of week
  const thisWeekContacts = filteredData.filter(contact => {
    const contactDate = new Date(contact.contactDate);
    return contactDate >= currentWeek;
  });

  // Render form for Add/Edit/View Contact
  const renderContactForm = () => {
    const isViewMode = currentView === 'view';
    const formTitle = isViewMode ? 'View Contact Log Details' : 
                     currentView === 'add' ? 'Add New Contact Log' : 
                     `Edit Contact - ${selectedContact?.contactId}`;

    return (
      <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#fafafa' }}>
        <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
          <Paper sx={{ p: 3, maxWidth: 1000, mx: 'auto' }}>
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
                  label="Customer Name *"
                  value={contactForm.customerName}
                  onChange={(e) => handleContactFormChange('customerName', e.target.value)}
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
                  value={contactForm.contactPerson}
                  onChange={(e) => handleContactFormChange('contactPerson', e.target.value)}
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
                  value={contactForm.email}
                  onChange={(e) => handleContactFormChange('email', e.target.value)}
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
                  label="Phone *"
                  value={contactForm.phone}
                  onChange={(e) => handleContactFormChange('phone', e.target.value)}
                  required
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
                  <InputLabel>Contact Type</InputLabel>
                  <Select
                    value={contactForm.contactType}
                    label="Contact Type"
                    onChange={(e) => handleContactFormChange('contactType', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Call">Call</MenuItem>
                    <MenuItem value="Email">Email</MenuItem>
                    <MenuItem value="Meeting">Meeting</MenuItem>
                    <MenuItem value="Visit">Visit</MenuItem>
                    <MenuItem value="Demo">Demo</MenuItem>
                    <MenuItem value="Support">Support</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small" required>
                  <InputLabel>Contact Status</InputLabel>
                  <Select
                    value={contactForm.contactStatus}
                    label="Contact Status"
                    onChange={(e) => handleContactFormChange('contactStatus', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Scheduled">Scheduled</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                    <MenuItem value="Cancelled">Cancelled</MenuItem>
                    <MenuItem value="Rescheduled">Rescheduled</MenuItem>
                    <MenuItem value="Follow-up Required">Follow-up Required</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={contactForm.priority}
                    label="Priority"
                    onChange={(e) => handleContactFormChange('priority', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="High">High</MenuItem>
                    <MenuItem value="Medium">Medium</MenuItem>
                    <MenuItem value="Low">Low</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Purpose</InputLabel>
                  <Select
                    value={contactForm.purpose}
                    label="Purpose"
                    onChange={(e) => handleContactFormChange('purpose', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Sales">Sales</MenuItem>
                    <MenuItem value="Support">Support</MenuItem>
                    <MenuItem value="Follow-up">Follow-up</MenuItem>
                    <MenuItem value="Demo">Demo</MenuItem>
                    <MenuItem value="Complaint">Complaint</MenuItem>
                    <MenuItem value="Query">Query</MenuItem>
                    <MenuItem value="Negotiation">Negotiation</MenuItem>
                    <MenuItem value="Closing">Closing</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Outcome</InputLabel>
                  <Select
                    value={contactForm.outcome}
                    label="Outcome"
                    onChange={(e) => handleContactFormChange('outcome', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Successful">Successful</MenuItem>
                    <MenuItem value="Postponed">Postponed</MenuItem>
                    <MenuItem value="Rejected">Rejected</MenuItem>
                    <MenuItem value="Interested">Interested</MenuItem>
                    <MenuItem value="Not Reachable">Not Reachable</MenuItem>
                    <MenuItem value="Follow-up Needed">Follow-up Needed</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Contact Date *"
                  type="date"
                  value={contactForm.contactDate}
                  onChange={(e) => handleContactFormChange('contactDate', e.target.value)}
                  required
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
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Contact Time"
                  value={contactForm.contactTime}
                  onChange={(e) => handleContactFormChange('contactTime', e.target.value)}
                  disabled={isViewMode}
                  placeholder="e.g., 2:30 PM"
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Duration (mins)"
                  type="number"
                  value={contactForm.duration}
                  onChange={(e) => handleContactFormChange('duration', e.target.value)}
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
                  label="Follow-up Date"
                  type="date"
                  value={contactForm.followUpDate}
                  onChange={(e) => handleContactFormChange('followUpDate', e.target.value)}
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
                  <InputLabel>Sales Rep</InputLabel>
                  <Select
                    value={contactForm.salesRep}
                    label="Sales Rep"
                    onChange={(e) => handleContactFormChange('salesRep', e.target.value)}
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
                <FormControl fullWidth size="small">
                  <InputLabel>Location</InputLabel>
                  <Select
                    value={contactForm.location}
                    label="Location"
                    onChange={(e) => handleContactFormChange('location', e.target.value)}
                    disabled={isViewMode}
                    sx={{
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }}
                  >
                    <MenuItem value="Office">Office</MenuItem>
                    <MenuItem value="Customer Site">Customer Site</MenuItem>
                    <MenuItem value="Phone">Phone</MenuItem>
                    <MenuItem value="Video Call">Video Call</MenuItem>
                    <MenuItem value="Exhibition">Exhibition</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Deal Value"
                  type="number"
                  value={contactForm.dealValue}
                  onChange={(e) => handleContactFormChange('dealValue', e.target.value)}
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  size="small"
                  label="Notes"
                  value={contactForm.notes}
                  onChange={(e) => handleContactFormChange('notes', e.target.value)}
                  disabled={isViewMode}
                  sx={{
                    '& .MuiInputBase-input': {
                      bgcolor: isViewMode ? '#f5f5f5' : 'inherit'
                    }
                  }}
                />
              </Grid>

              {/* Additional fields for view mode */}
              {isViewMode && selectedContact && (
                <>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Contact ID"
                      value={selectedContact.contactId}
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
                      value={selectedContact.createdDate}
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
                      label="Last Modified"
                      value={selectedContact.lastModifiedDate}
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
                  onClick={handleSaveContact}
                  variant="contained"
                  size="small"
                  sx={{ px: 3, bgcolor: '#42a5f5' }}
                >
                  {currentView === 'add' ? 'Save Contact' : 'Save Changes'}
                </Button>
              )}
              {isViewMode && (
                <Button 
                  onClick={() => {
                    setCurrentView('edit');
                    if (onNavigationChange) {
                      onNavigationChange({
                        breadcrumbs: ['CRM Menus', 'Contact Log', 'Edit Contact'],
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
                  Edit Contact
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
                    Contact Log Management
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#666666',
                    fontSize: '0.6125rem'
                  }}>
                    Track all customer interactions and follow-ups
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
                            Total Contacts
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#e0f2fe' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <EventNote sx={{ color: '#0288d1', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {thisWeekContacts.length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            This Week
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fef3e2' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Schedule sx={{ color: '#f59e0b', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(c => c.contactStatus === 'Follow-up Required').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Follow-up Req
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
                            {filteredData.filter(c => c.contactStatus === 'Completed').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Completed
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fef2f2' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PriorityHigh sx={{ color: '#ef4444', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(c => c.priority === 'High').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            High Priority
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
                {/* Add Contact Button */}
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleAddContact}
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
                  Add Contact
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
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onBlur={() => {
                          setTimeout(() => setSearchExpanded(false), 100);
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Search sy={{ fontSize: 14, color: '#42a5f5' }} />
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
                      .map((contact, index) => (
                        <TableRow 
                          key={contact.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' },
                            height: 48
                          }}
                        >
                          {visibleColumns.map((column) => {
                            const value = contact[column.id];
                            
                            if (column.id === 'contactType') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  {getContactTypeChip(value)}
                                </TableCell>
                              );
                            } else if (column.id === 'contactStatus') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  {getStatusChip(value)}
                                </TableCell>
                              );
                            } else if (column.id === 'priority') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  {getPriorityChip(value)}
                                </TableCell>
                              );
                            } else if (column.id === 'duration') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Typography sx={{ fontWeight: 500, color: '#1976d2', fontSize: '0.8125rem' }}>
                                    {value} mins
                                  </Typography>
                                </TableCell>
                              );
                            } else if (column.id === 'actions') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Stack direction="row" spacing={0.5}>
                                    <Tooltip title="View Contact">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewContact(contact)}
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
                                    <Tooltip title="Edit Contact">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEditContact(contact)}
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
                                    <Tooltip title="Mark Complete">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Mark complete:', contact.contactId)}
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
                                        <CheckBox sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Schedule Follow-up">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Schedule follow-up:', contact.contactId)}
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
                                    <Tooltip title="Call Customer">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Call customer:', contact.phone)}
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
                                        <Phone sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Send Email">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Send email:', contact.email)}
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
                                        <Email sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Contact">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleDeleteContact(contact)}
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
        renderContactForm()
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteContactDialog
        open={deleteDialogOpen}
        contact={contactToDelete}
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
            Filter Contact Logs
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