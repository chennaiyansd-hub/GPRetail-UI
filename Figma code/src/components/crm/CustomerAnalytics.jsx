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
  Analytics,
  Assessment,
  BarChart,
  PieChart,
  ShowChart,
  Timeline,
  Insights,
  DataUsage,
  Speed,
  TrendingDown,
  Share,
  Refresh,
  Schedule
} from '@mui/icons-material';

// Enhanced analytics data generator with realistic data
const generateAnalyticsData = () => {
  const analyticsTypes = ['Revenue Analysis', 'Customer Behavior', 'Sales Performance', 'Market Trends', 'Product Analysis', 'Regional Performance'];
  const statuses = ['Active', 'Scheduled', 'Completed', 'Paused', 'Draft'];
  const priorities = ['High', 'Medium', 'Low'];
  const frequencies = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
  const chartTypes = ['Line Chart', 'Bar Chart', 'Pie Chart', 'Area Chart', 'Scatter Plot'];
  const departments = ['Sales', 'Marketing', 'Operations', 'Finance', 'Management'];
  const analysts = [
    'David Analytics', 'Sarah Metrics', 'Mike Reports', 'Lisa Data', 'John Insights',
    'Emma Stats', 'Chris Trends', 'Anna Charts', 'Tom Performance', 'Kate Business',
    'Alex Numbers', 'Maria Forecast', 'James Dashboard', 'Nicole KPI', 'Ryan Analytics'
  ];
  const customers = [
    'Fashion Hub Ltd.', 'Style Boutique', 'Trendy Textiles', 'Elite Fashion', 
    'Modern Wear Co.', 'Classic Clothing', 'Urban Style', 'Fabric World',
    'Textile Empire', 'Cotton Craft', 'Silk Route', 'Fashion Forward',
    'Weave Masters', 'Thread & Needle', 'Garment Gallery', 'Fabric Fantasy'
  ];

  return Array.from({ length: 18765 }, (_, index) => ({
    id: index + 1,
    analyticsId: `ANA${String(index + 1).padStart(6, '0')}`,
    reportName: `${analyticsTypes[Math.floor(Math.random() * analyticsTypes.length)]} Report ${index + 1}`,
    analyticsType: analyticsTypes[Math.floor(Math.random() * analyticsTypes.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    frequency: frequencies[Math.floor(Math.random() * frequencies.length)],
    chartType: chartTypes[Math.floor(Math.random() * chartTypes.length)],
    department: departments[Math.floor(Math.random() * departments.length)],
    analyst: analysts[Math.floor(Math.random() * analysts.length)],
    customerSegment: customers[Math.floor(Math.random() * customers.length)],
    dateRange: `${new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString()} - ${new Date().toLocaleDateString()}`,
    lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    nextScheduled: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    viewCount: Math.floor(Math.random() * 1000) + 10,
    accuracy: (Math.random() * 20 + 80).toFixed(1), // 80-100%
    dataPoints: Math.floor(Math.random() * 50000) + 1000,
    revenue: (Math.random() * 5000000 + 100000).toFixed(2),
    growth: ((Math.random() - 0.5) * 50).toFixed(1), // -25% to +25%
    createdDate: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    description: `Comprehensive ${analyticsTypes[Math.floor(Math.random() * analyticsTypes.length)].toLowerCase()} analysis for business insights`,
    tags: ['Performance', 'KPI', 'Metrics', 'Business Intelligence'][Math.floor(Math.random() * 4)]
  }));
};

// Table column definitions for analytics
const initialTableColumns = [
  { id: 'analyticsId', label: 'Analytics ID', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'reportName', label: 'Report Name', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'analyticsType', label: 'Analytics Type', minWidth: 150, width: 150, sortable: true, filterable: true, visible: true },
  { id: 'status', label: 'Status', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'priority', label: 'Priority', minWidth: 100, width: 100, sortable: true, filterable: true, visible: true },
  { id: 'frequency', label: 'Frequency', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'analyst', label: 'Analyst', minWidth: 130, width: 130, sortable: true, filterable: true, visible: true },
  { id: 'lastUpdated', label: 'Last Updated', minWidth: 120, width: 120, sortable: true, filterable: false, visible: true },
  { id: 'accuracy', label: 'Accuracy', minWidth: 100, width: 100, sortable: true, filterable: false, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 300, width: 300, sortable: false, filterable: false, visible: true }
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
function DeleteAnalyticsDialog({ open, analytics, onClose, onConfirm }) {
  if (!analytics) return null;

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
            Delete Analytics Report
          </Typography>
          <Typography variant="body2" sx={{ color: '#666666', mt: 0.5 }}>
            This action cannot be undone
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <DialogContentText sx={{ mb: 3, fontSize: '0.95rem', color: '#444444' }}>
          Are you sure you want to delete this analytics report? All historical data and insights will be permanently removed.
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
            Analytics Report Details
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Analytics ID
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {analytics.analyticsId}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Report Name
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {analytics.reportName}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Analytics Type
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {analytics.analyticsType}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Status
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {analytics.status}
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
            onConfirm(analytics);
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
          Delete Report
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

// ROBUST Header Filter Popover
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

export function CustomerAnalytics({ onNavigationChange, onBack }) {
  const [analyticsData, setAnalyticsData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('analyticsId');
  const [sortDirection, setSortDirection] = useState('asc');
  const [tableColumns, setTableColumns] = useState(initialTableColumns);
  const [currentView, setCurrentView] = useState('list');
  const [selectedAnalytics, setSelectedAnalytics] = useState(null);
  
  // UI State
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [manageColumnsDialogOpen, setManageColumnsDialogOpen] = useState(false);
  
  // Delete Dialog State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [analyticsToDelete, setAnalyticsToDelete] = useState(null);
  
  // Enhanced Filter State
  const [filterConditions, setFilterConditions] = useState([]);
  const [newFilterColumn, setNewFilterColumn] = useState('');
  const [newFilterOperator, setNewFilterOperator] = useState('contains');
  const [newFilterValue, setNewFilterValue] = useState('');
  
  // Context menu state
  const [contextMenu, setContextMenu] = useState(null);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [hoveredColumn, setHoveredColumn] = useState(null);
  const [filterPopoverAnchorEl, setFilterPopoverAnchorEl] = useState(null);
  const [filterPopoverColumn, setFilterPopoverColumn] = useState(null);

  // Table container ref
  const tableContainerRef = useRef(null);

  // Notification state
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

  // Form state
  const [analyticsForm, setAnalyticsForm] = useState({
    analyticsId: '',
    reportName: '',
    analyticsType: '',
    status: '',
    priority: '',
    frequency: '',
    chartType: '',
    department: '',
    analyst: '',
    customerSegment: '',
    dateRange: '',
    description: '',
    tags: ''
  });

  // Navigation handlers
  const handleBackToList = useCallback(() => {
    setCurrentView('list');
    setSelectedAnalytics(null);
    setAnalyticsForm({
      analyticsId: '',
      reportName: '',
      analyticsType: '',
      status: '',
      priority: '',
      frequency: '',
      chartType: '',
      department: '',
      analyst: '',
      customerSegment: '',
      dateRange: '',
      description: '',
      tags: ''
    });
  }, []);

  const handleBackToCRMMenus = useCallback(() => {
    if (onBack) {
      onBack();
    }
  }, [onBack]);

  // Update navigation when view changes
  useEffect(() => {
    if (onNavigationChange) {
      const getBreadcrumbPath = () => {
        switch (currentView) {
          case 'add':
            return ['CRM Menus', 'Customer Analytics', 'Add Analytics Report'];
          case 'edit':
            return ['CRM Menus', 'Customer Analytics', 'Edit Analytics Report'];
          case 'view':
            return ['CRM Menus', 'Customer Analytics', 'View Analytics Report'];
          default:
            return ['CRM Menus', 'Customer Analytics'];
        }
      };

      const breadcrumbs = getBreadcrumbPath();
      const canGoBack = true;
      let backHandler;
      if (currentView === 'list') {
        backHandler = handleBackToCRMMenus;
      } else {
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
    const data = generateAnalyticsData();
    setAnalyticsData(data);
    setFilteredData(data);
  }, []);

  // Enhanced filtering and sorting
  useEffect(() => {
    let filtered = analyticsData.filter(item => {
      const matchesSearch = 
        item.reportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.analyticsId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.analyticsType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.analyst.toLowerCase().includes(searchTerm.toLowerCase());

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
  }, [searchTerm, analyticsData, sortField, sortDirection, filterConditions]);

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
    event.preventDefault();
    event.stopPropagation();
    
    setContextMenu(null);
    setSelectedColumn(null);
    
    const buttonElement = event.currentTarget;
    let anchorElement = null;
    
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
      + "Analytics ID,Report Name,Analytics Type,Status,Priority,Frequency,Analyst,Last Updated,Accuracy\n"
      + filteredData.map(analytics => 
          [analytics.analyticsId, analytics.reportName, analytics.analyticsType, analytics.status, 
           analytics.priority, analytics.frequency, analytics.analyst, analytics.lastUpdated, analytics.accuracy].join(",")
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "customer_analytics_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Notification handler
  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  // Working Action Handlers
  const handleViewAnalytics = (analytics) => {
    setSelectedAnalytics(analytics);
    setAnalyticsForm({
      analyticsId: analytics.analyticsId,
      reportName: analytics.reportName,
      analyticsType: analytics.analyticsType,
      status: analytics.status,
      priority: analytics.priority,
      frequency: analytics.frequency,
      chartType: analytics.chartType,
      department: analytics.department,
      analyst: analytics.analyst,
      customerSegment: analytics.customerSegment,
      dateRange: analytics.dateRange,
      description: analytics.description,
      tags: analytics.tags
    });
    setCurrentView('view');
  };

  const handleEditAnalytics = (analytics) => {
    setSelectedAnalytics(analytics);
    setAnalyticsForm({
      analyticsId: analytics.analyticsId,
      reportName: analytics.reportName,
      analyticsType: analytics.analyticsType,
      status: analytics.status,
      priority: analytics.priority,
      frequency: analytics.frequency,
      chartType: analytics.chartType,
      department: analytics.department,
      analyst: analytics.analyst,
      customerSegment: analytics.customerSegment,
      dateRange: analytics.dateRange,
      description: analytics.description,
      tags: analytics.tags
    });
    setCurrentView('edit');
  };

  const handleAddAnalytics = () => {
    setAnalyticsForm({
      analyticsId: '',
      reportName: '',
      analyticsType: '',
      status: '',
      priority: '',
      frequency: '',
      chartType: '',
      department: '',
      analyst: '',
      customerSegment: '',
      dateRange: '',
      description: '',
      tags: ''
    });
    setCurrentView('add');
  };

  const handleSaveAnalytics = () => {
    if (currentView === 'edit') {
      setAnalyticsData(prev => 
        prev.map(a => 
          a.id === selectedAnalytics.id 
            ? { ...a, ...analyticsForm }
            : a
        )
      );
      showNotification('Analytics report updated successfully!', 'success');
    } else if (currentView === 'add') {
      const newAnalytics = {
        id: Date.now(),
        ...analyticsForm,
        analyticsId: `ANA${String(Date.now()).slice(-6)}`,
        createdDate: new Date().toLocaleDateString(),
        lastUpdated: new Date().toLocaleDateString()
      };
      setAnalyticsData(prev => [newAnalytics, ...prev]);
      showNotification('Analytics report added successfully!', 'success');
    }
    handleBackToList();
  };

  const handleDeleteAnalytics = (analytics) => {
    setAnalyticsToDelete(analytics);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = (analytics) => {
    setAnalyticsData(prev => prev.filter(a => a.id !== analytics.id));
    showNotification('Analytics report deleted successfully!', 'success');
    setDeleteDialogOpen(false);
    setAnalyticsToDelete(null);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setAnalyticsToDelete(null);
  };

  const handleAnalyticsFormChange = (field, value) => {
    setAnalyticsForm(prev => ({ ...prev, [field]: value }));
  };

  // Working Action Functions
  const handleRunAnalytics = (analytics) => {
    showNotification(`Running analytics report: ${analytics.reportName}`, 'info');
    console.log('Running analytics:', analytics.analyticsId);
  };

  const handleScheduleReport = (analytics) => {
    showNotification(`Scheduled report: ${analytics.reportName}`, 'success');
    console.log('Scheduling report:', analytics.analyticsId);
  };

  const handleShareReport = (analytics) => {
    showNotification(`Sharing report: ${analytics.reportName}`, 'success');
    console.log('Sharing report:', analytics.analyticsId);
  };

  const handleExportReport = (analytics) => {
    showNotification(`Exporting report: ${analytics.reportName}`, 'success');
    console.log('Exporting report:', analytics.analyticsId);
  };

  const handleRefreshData = (analytics) => {
    setAnalyticsData(prev => 
      prev.map(a => 
        a.id === analytics.id 
          ? { ...a, lastUpdated: new Date().toLocaleDateString() }
          : a
      )
    );
    showNotification(`Data refreshed for: ${analytics.reportName}`, 'success');
  };

  const handleViewChart = (analytics) => {
    showNotification(`Opening chart view for: ${analytics.reportName}`, 'info');
    console.log('Viewing chart:', analytics.analyticsId);
  };

  // Status and priority chip functions
  const getStatusChip = (status) => {
    const colors = {
      'Active': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
      'Scheduled': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
      'Completed': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ba68c8' },
      'Paused': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
      'Draft': { bg: '#fafafa', color: '#616161', border: '#bdbdbd' }
    };
    
    const colorConfig = colors[status] || colors['Draft'];
    
    return (
      <Chip
        label={status}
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

  // Render form for Add/Edit/View Analytics
  const renderAnalyticsForm = () => {
    const isViewMode = currentView === 'view';
    const formTitle = isViewMode ? 'View Analytics Report Details' : 
                     currentView === 'add' ? 'Create New Analytics Report' : 
                     `Edit Analytics Report - ${selectedAnalytics?.analyticsId}`;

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
                  label="Report Name *"
                  value={analyticsForm.reportName}
                  onChange={(e) => handleAnalyticsFormChange('reportName', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small" required>
                  <InputLabel>Analytics Type</InputLabel>
                  <Select
                    value={analyticsForm.analyticsType}
                    label="Analytics Type"
                    onChange={(e) => handleAnalyticsFormChange('analyticsType', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    <MenuItem value="Revenue Analysis">Revenue Analysis</MenuItem>
                    <MenuItem value="Customer Behavior">Customer Behavior</MenuItem>
                    <MenuItem value="Sales Performance">Sales Performance</MenuItem>
                    <MenuItem value="Market Trends">Market Trends</MenuItem>
                    <MenuItem value="Product Analysis">Product Analysis</MenuItem>
                    <MenuItem value="Regional Performance">Regional Performance</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small" required>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={analyticsForm.status}
                    label="Status"
                    onChange={(e) => handleAnalyticsFormChange('status', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    <MenuItem value="Active">Active</MenuItem>
                    <MenuItem value="Scheduled">Scheduled</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                    <MenuItem value="Paused">Paused</MenuItem>
                    <MenuItem value="Draft">Draft</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={analyticsForm.priority}
                    label="Priority"
                    onChange={(e) => handleAnalyticsFormChange('priority', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    <MenuItem value="High">High</MenuItem>
                    <MenuItem value="Medium">Medium</MenuItem>
                    <MenuItem value="Low">Low</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Frequency</InputLabel>
                  <Select
                    value={analyticsForm.frequency}
                    label="Frequency"
                    onChange={(e) => handleAnalyticsFormChange('frequency', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    <MenuItem value="Daily">Daily</MenuItem>
                    <MenuItem value="Weekly">Weekly</MenuItem>
                    <MenuItem value="Monthly">Monthly</MenuItem>
                    <MenuItem value="Quarterly">Quarterly</MenuItem>
                    <MenuItem value="Yearly">Yearly</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Chart Type</InputLabel>
                  <Select
                    value={analyticsForm.chartType}
                    label="Chart Type"
                    onChange={(e) => handleAnalyticsFormChange('chartType', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    <MenuItem value="Line Chart">Line Chart</MenuItem>
                    <MenuItem value="Bar Chart">Bar Chart</MenuItem>
                    <MenuItem value="Pie Chart">Pie Chart</MenuItem>
                    <MenuItem value="Area Chart">Area Chart</MenuItem>
                    <MenuItem value="Scatter Plot">Scatter Plot</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Department</InputLabel>
                  <Select
                    value={analyticsForm.department}
                    label="Department"
                    onChange={(e) => handleAnalyticsFormChange('department', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    <MenuItem value="Sales">Sales</MenuItem>
                    <MenuItem value="Marketing">Marketing</MenuItem>
                    <MenuItem value="Operations">Operations</MenuItem>
                    <MenuItem value="Finance">Finance</MenuItem>
                    <MenuItem value="Management">Management</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Analyst"
                  value={analyticsForm.analyst}
                  onChange={(e) => handleAnalyticsFormChange('analyst', e.target.value)}
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Customer Segment"
                  value={analyticsForm.customerSegment}
                  onChange={(e) => handleAnalyticsFormChange('customerSegment', e.target.value)}
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Date Range"
                  value={analyticsForm.dateRange}
                  onChange={(e) => handleAnalyticsFormChange('dateRange', e.target.value)}
                  disabled={isViewMode}
                  placeholder="e.g., 2024-01-01 - 2024-12-31"
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Tags"
                  value={analyticsForm.tags}
                  onChange={(e) => handleAnalyticsFormChange('tags', e.target.value)}
                  disabled={isViewMode}
                  placeholder="e.g., Performance, KPI, Metrics"
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  size="small"
                  label="Description"
                  value={analyticsForm.description}
                  onChange={(e) => handleAnalyticsFormChange('description', e.target.value)}
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>

              {/* Additional fields for view mode */}
              {isViewMode && selectedAnalytics && (
                <>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Analytics ID"
                      value={selectedAnalytics.analyticsId}
                      disabled
                      sx={{ '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="View Count"
                      value={selectedAnalytics.viewCount}
                      disabled
                      sx={{ '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Accuracy"
                      value={`${selectedAnalytics.accuracy}%`}
                      disabled
                      sx={{ '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } }}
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
                  onClick={handleSaveAnalytics}
                  variant="contained"
                  size="small"
                  sx={{ px: 3, bgcolor: '#42a5f5' }}
                >
                  {currentView === 'add' ? 'Save Report' : 'Save Changes'}
                </Button>
              )}
              {isViewMode && (
                <Button 
                  onClick={() => {
                    setCurrentView('edit');
                    if (onNavigationChange) {
                      onNavigationChange({
                        breadcrumbs: ['CRM Menus', 'Customer Analytics', 'Edit Analytics Report'],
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
                  Edit Report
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
                    Customer Analytics Management
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#666666',
                    fontSize: '0.6125rem'
                  }}>
                    Manage analytics reports and business intelligence
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#f3f4f6' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Analytics sx={{ color: '#6366f1', fontSize: 18 }} />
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
                            Total Reports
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
                            {filteredData.filter(a => a.status === 'Active').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Active Reports
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fffbeb' }}>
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
                            {filteredData.filter(a => a.status === 'Scheduled').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Scheduled
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fef2f2' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TrendingUp sx={{ color: '#ef4444', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(a => a.priority === 'High').length.toLocaleString()}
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

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#e0f2fe' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Speed sx={{ color: '#0288d1', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {(filteredData.reduce((sum, a) => sum + parseFloat(a.accuracy), 0) / filteredData.length || 0).toFixed(1)}%
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Avg Accuracy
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
                {/* Add Analytics Button */}
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleAddAnalytics}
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
                  Add Analytics Report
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
                        placeholder="Search analytics reports..."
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
                      .map((analytics, index) => (
                        <TableRow 
                          key={analytics.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' },
                            height: 48
                          }}
                        >
                          {visibleColumns.map((column) => {
                            const value = analytics[column.id];
                            
                            if (column.id === 'status') {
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
                            } else if (column.id === 'accuracy') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <LinearProgress 
                                      variant="determinate" 
                                      value={parseFloat(value)} 
                                      sx={{ 
                                        flex: 1, 
                                        height: 6, 
                                        borderRadius: 3,
                                        backgroundColor: '#e0e0e0',
                                        '& .MuiLinearProgress-bar': {
                                          backgroundColor: parseFloat(value) >= 90 ? '#4caf50' : parseFloat(value) >= 75 ? '#ff9800' : '#f44336'
                                        }
                                      }} 
                                    />
                                    <Typography sx={{ fontSize: '0.75rem', fontWeight: 500, minWidth: 35 }}>
                                      {value}%
                                    </Typography>
                                  </Box>
                                </TableCell>
                              );
                            } else if (column.id === 'actions') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Stack direction="row" spacing={0.5}>
                                    <Tooltip title="View Report">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewAnalytics(analytics)}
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
                                    <Tooltip title="Edit Report">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEditAnalytics(analytics)}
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
                                    <Tooltip title="Run Analytics">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleRunAnalytics(analytics)}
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
                                        <Assessment sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="View Chart">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewChart(analytics)}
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
                                        <BarChart sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Schedule Report">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleScheduleReport(analytics)}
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
                                        <Schedule sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Share Report">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleShareReport(analytics)}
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
                                        <Share sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Refresh Data">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleRefreshData(analytics)}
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
                                        <Refresh sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Report">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleDeleteAnalytics(analytics)}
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
        renderAnalyticsForm()
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteAnalyticsDialog
        open={deleteDialogOpen}
        analytics={analyticsToDelete}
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
            Filter Analytics Reports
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