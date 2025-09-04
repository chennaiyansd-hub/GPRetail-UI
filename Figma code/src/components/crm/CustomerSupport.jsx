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
  Alert,
  Snackbar,
  Tooltip
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  Visibility,
  TrendingUp,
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
  ArrowUpward,
  ArrowDownward,
  MoreVert,
  Support,
  SupportAgent,
  ContactSupport,
  Assignment,
  PriorityHigh,
  Schedule,
  Reply,
  Call,
  Email,
  Chat,
  DoNotDisturbOn
} from '@mui/icons-material';

// Import constants, helpers, and components
import { 
  initialTableColumns, 
  filterOperators, 
  initialTicketForm,
  ticketTypes,
  statuses,
  priorities,
  channels,
  categories,
  agents
} from './constants/CustomerSupportConstants.jsx';
import { 
  generateSupportData, 
  getStatusChip, 
  getPriorityChip, 
  getTicketTypeChip,
  handleExportData,
  applyFilters,
  applySorting
} from './helpers/CustomerSupportHelpers.jsx';
import { 
  DeleteSupportDialog, 
  EnhancedColumnManager, 
  RobustColumnFilterPopover 
} from './components/CustomerSupportComponents.jsx';

export function CustomerSupport({ onNavigationChange, onBack }) {
  const [supportData, setSupportData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('ticketId');
  const [sortDirection, setSortDirection] = useState('asc');
  const [tableColumns, setTableColumns] = useState(initialTableColumns);
  const [currentView, setCurrentView] = useState('list');
  const [selectedTicket, setSelectedTicket] = useState(null);
  
  // UI State
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [manageColumnsDialogOpen, setManageColumnsDialogOpen] = useState(false);
  
  // Delete Dialog State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  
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
  const [ticketForm, setTicketForm] = useState(initialTicketForm);

  // Navigation handlers
  const handleBackToList = useCallback(() => {
    setCurrentView('list');
    setSelectedTicket(null);
    setTicketForm(initialTicketForm);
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
            return ['CRM Menus', 'Customer Support', 'Add Support Ticket'];
          case 'edit':
            return ['CRM Menus', 'Customer Support', 'Edit Support Ticket'];
          case 'view':
            return ['CRM Menus', 'Customer Support', 'View Support Ticket'];
          default:
            return ['CRM Menus', 'Customer Support'];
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
    const data = generateSupportData();
    setSupportData(data);
    setFilteredData(data);
  }, []);

  // Enhanced filtering and sorting
  useEffect(() => {
    let filtered = applyFilters(supportData, searchTerm, filterConditions);
    filtered = applySorting(filtered, sortField, sortDirection);
    setFilteredData(filtered);
    setPage(1);
  }, [searchTerm, supportData, sortField, sortDirection, filterConditions]);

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

  // Notification handler
  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  // Working Action Handlers
  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
    setTicketForm({
      ticketId: ticket.ticketId,
      subject: ticket.subject,
      customerName: ticket.customerName,
      contactPerson: ticket.contactPerson,
      email: ticket.email,
      phone: ticket.phone,
      ticketType: ticket.ticketType,
      status: ticket.status,
      priority: ticket.priority,
      channel: ticket.channel,
      category: ticket.category,
      assignedAgent: ticket.assignedAgent,
      dueDate: ticket.dueDate,
      description: ticket.description,
      tags: ticket.tags
    });
    setCurrentView('view');
  };

  const handleEditTicket = (ticket) => {
    setSelectedTicket(ticket);
    setTicketForm({
      ticketId: ticket.ticketId,
      subject: ticket.subject,
      customerName: ticket.customerName,
      contactPerson: ticket.contactPerson,
      email: ticket.email,
      phone: ticket.phone,
      ticketType: ticket.ticketType,
      status: ticket.status,
      priority: ticket.priority,
      channel: ticket.channel,
      category: ticket.category,
      assignedAgent: ticket.assignedAgent,
      dueDate: ticket.dueDate,
      description: ticket.description,
      tags: ticket.tags
    });
    setCurrentView('edit');
  };

  const handleAddTicket = () => {
    setTicketForm(initialTicketForm);
    setCurrentView('add');
  };

  const handleSaveTicket = () => {
    if (currentView === 'edit') {
      setSupportData(prev => 
        prev.map(t => 
          t.id === selectedTicket.id 
            ? { ...t, ...ticketForm }
            : t
        )
      );
      showNotification('Support ticket updated successfully!', 'success');
    } else if (currentView === 'add') {
      const newTicket = {
        id: Date.now(),
        ...ticketForm,
        ticketId: `SUP${String(Date.now()).slice(-6)}`,
        createdDate: new Date().toLocaleDateString(),
        lastUpdated: new Date().toLocaleDateString()
      };
      setSupportData(prev => [newTicket, ...prev]);
      showNotification('Support ticket added successfully!', 'success');
    }
    handleBackToList();
  };

  const handleDeleteTicket = (ticket) => {
    setTicketToDelete(ticket);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = (ticket) => {
    setSupportData(prev => prev.filter(t => t.id !== ticket.id));
    showNotification('Support ticket deleted successfully!', 'success');
    setDeleteDialogOpen(false);
    setTicketToDelete(null);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setTicketToDelete(null);
  };

  const handleTicketFormChange = (field, value) => {
    setTicketForm(prev => ({ ...prev, [field]: value }));
  };

  // Working Action Functions
  const handleAssignTicket = (ticket) => {
    showNotification(`Assigning ticket ${ticket.ticketId} to agent`, 'info');
    console.log('Assigning ticket:', ticket.ticketId);
  };

  const handleEscalateTicket = (ticket) => {
    setSupportData(prev => 
      prev.map(t => 
        t.id === ticket.id 
          ? { ...t, escalated: true, priority: 'Critical', lastUpdated: new Date().toLocaleDateString() }
          : t
      )
    );
    showNotification(`Ticket ${ticket.ticketId} has been escalated`, 'warning');
  };

  const handleReplyToTicket = (ticket) => {
    showNotification(`Opening reply for ticket ${ticket.ticketId}`, 'info');
    console.log('Replying to ticket:', ticket.ticketId);
  };

  const handleCallCustomer = (ticket) => {
    showNotification(`Calling customer for ticket ${ticket.ticketId}: ${ticket.phone}`, 'info');
    console.log('Calling customer:', ticket.phone);
  };

  const handleEmailCustomer = (ticket) => {
    showNotification(`Sending email for ticket ${ticket.ticketId}: ${ticket.email}`, 'info');
    console.log('Emailing customer:', ticket.email);
  };

  const handleCloseTicket = (ticket) => {
    setSupportData(prev => 
      prev.map(t => 
        t.id === ticket.id 
          ? { ...t, status: 'Closed', lastUpdated: new Date().toLocaleDateString() }
          : t
      )
    );
    showNotification(`Ticket ${ticket.ticketId} has been closed`, 'success');
  };

  const visibleColumns = tableColumns.filter(col => col.visible);
  const filterableColumns = tableColumns.filter(col => col.filterable);

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, filteredData.length);

  // Render form for Add/Edit/View Ticket
  const renderTicketForm = () => {
    const isViewMode = currentView === 'view';
    const formTitle = isViewMode ? 'View Support Ticket Details' : 
                     currentView === 'add' ? 'Create New Support Ticket' : 
                     `Edit Support Ticket - ${selectedTicket?.ticketId}`;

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
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="Subject *"
                  value={ticketForm.subject}
                  onChange={(e) => handleTicketFormChange('subject', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Customer Name *"
                  value={ticketForm.customerName}
                  onChange={(e) => handleTicketFormChange('customerName', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Contact Person *"
                  value={ticketForm.contactPerson}
                  onChange={(e) => handleTicketFormChange('contactPerson', e.target.value)}
                  required
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Email"
                  type="email"
                  value={ticketForm.email}
                  onChange={(e) => handleTicketFormChange('email', e.target.value)}
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Phone"
                  value={ticketForm.phone}
                  onChange={(e) => handleTicketFormChange('phone', e.target.value)}
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small" required>
                  <InputLabel>Ticket Type</InputLabel>
                  <Select
                    value={ticketForm.ticketType}
                    label="Ticket Type"
                    onChange={(e) => handleTicketFormChange('ticketType', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    {ticketTypes.map(type => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small" required>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={ticketForm.status}
                    label="Status"
                    onChange={(e) => handleTicketFormChange('status', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    {statuses.map(status => (
                      <MenuItem key={status} value={status}>{status}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={ticketForm.priority}
                    label="Priority"
                    onChange={(e) => handleTicketFormChange('priority', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    {priorities.map(priority => (
                      <MenuItem key={priority} value={priority}>{priority}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Channel</InputLabel>
                  <Select
                    value={ticketForm.channel}
                    label="Channel"
                    onChange={(e) => handleTicketFormChange('channel', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    {channels.map(channel => (
                      <MenuItem key={channel} value={channel}>{channel}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={ticketForm.category}
                    label="Category"
                    onChange={(e) => handleTicketFormChange('category', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    {categories.map(category => (
                      <MenuItem key={category} value={category}>{category}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Assigned Agent</InputLabel>
                  <Select
                    value={ticketForm.assignedAgent}
                    label="Assigned Agent"
                    onChange={(e) => handleTicketFormChange('assignedAgent', e.target.value)}
                    disabled={isViewMode}
                    sx={isViewMode ? { bgcolor: '#f5f5f5' } : {}}
                  >
                    {agents.map(agent => (
                      <MenuItem key={agent} value={agent}>{agent}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Due Date"
                  type="date"
                  value={ticketForm.dueDate}
                  onChange={(e) => handleTicketFormChange('dueDate', e.target.value)}
                  disabled={isViewMode}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  size="small"
                  label="Description"
                  value={ticketForm.description}
                  onChange={(e) => handleTicketFormChange('description', e.target.value)}
                  disabled={isViewMode}
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="Tags"
                  value={ticketForm.tags}
                  onChange={(e) => handleTicketFormChange('tags', e.target.value)}
                  disabled={isViewMode}
                  placeholder="e.g., urgent, vip, follow-up"
                  sx={isViewMode ? { '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } } : {}}
                />
              </Grid>

              {/* Additional fields for view mode */}
              {isViewMode && selectedTicket && (
                <>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Ticket ID"
                      value={selectedTicket.ticketId}
                      disabled
                      sx={{ '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Created Date"
                      value={selectedTicket.createdDate}
                      disabled
                      sx={{ '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Response Time"
                      value={`${selectedTicket.responseTime} mins`}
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
                  onClick={handleSaveTicket}
                  variant="contained"
                  size="small"
                  sx={{ px: 3, bgcolor: '#42a5f5' }}
                >
                  {currentView === 'add' ? 'Save Ticket' : 'Save Changes'}
                </Button>
              )}
              {isViewMode && (
                <Button 
                  onClick={() => {
                    setCurrentView('edit');
                    if (onNavigationChange) {
                      onNavigationChange({
                        breadcrumbs: ['CRM Menus', 'Customer Support', 'Edit Support Ticket'],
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
                  Edit Ticket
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
                    Customer Support Management
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#666666',
                    fontSize: '0.6125rem'
                  }}>
                    Manage support tickets and customer service
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#f3f4f6' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Support sx={{ color: '#6366f1', fontSize: 18 }} />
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
                            Total Tickets
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#eff6ff' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ContactSupport sx={{ color: '#3b82f6', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(t => t.status === 'Open').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Open Tickets
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={ { minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fff7ed' }}>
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
                            {filteredData.filter(t => t.status === 'In Progress').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            In Progress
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
                            {filteredData.filter(t => t.status === 'Resolved').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Resolved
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
                            {filteredData.filter(t => t.priority === 'Critical').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Critical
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
                {/* Add Ticket Button */}
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleAddTicket}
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
                  Add Support Ticket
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
                        placeholder="Search support tickets..."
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
                      .map((ticket, index) => (
                        <TableRow 
                          key={ticket.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' },
                            height: 48
                          }}
                        >
                          {visibleColumns.map((column) => {
                            const value = ticket[column.id];
                            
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
                            } else if (column.id === 'priority') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Chip
                                    label={value}
                                    size="small"
                                    variant="outlined"
                                    sx={getPriorityChip(value)}
                                  />
                                </TableCell>
                              );
                            } else if (column.id === 'ticketType') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Chip
                                    label={value}
                                    size="small"
                                    variant="outlined"
                                    sx={getTicketTypeChip(value)}
                                  />
                                </TableCell>
                              );
                            } else if (column.id === 'responseTime') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Typography sx={{ 
                                    fontWeight: 500, 
                                    color: value <= 30 ? '#4caf50' : value <= 60 ? '#ff9800' : '#f44336',
                                    fontSize: '0.8125rem' 
                                  }}>
                                    {value} mins
                                  </Typography>
                                </TableCell>
                              );
                            } else if (column.id === 'actions') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Stack direction="row" spacing={0.5}>
                                    <Tooltip title="View Ticket">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewTicket(ticket)}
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
                                    <Tooltip title="Edit Ticket">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEditTicket(ticket)}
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
                                    <Tooltip title="Assign Ticket">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleAssignTicket(ticket)}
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
                                        <Assignment sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Reply">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleReplyToTicket(ticket)}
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
                                        <Reply sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Call Customer">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleCallCustomer(ticket)}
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
                                        <Call sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Email Customer">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEmailCustomer(ticket)}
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
                                    <Tooltip title="Escalate">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEscalateTicket(ticket)}
                                        disabled={ticket.escalated}
                                        sx={{
                                          bgcolor: ticket.escalated ? '#f5f5f5' : '#f3e5f5',
                                          color: ticket.escalated ? '#bdbdbd' : '#ab47bc',
                                          border: ticket.escalated ? '1px solid #e0e0e0' : '1px solid #ce93d8',
                                          width: 28,
                                          height: 28,
                                          '&:hover': ticket.escalated ? {} : {
                                            bgcolor: '#e1bee7',
                                            borderColor: '#ba68c8'
                                          }
                                        }}
                                      >
                                        <TrendingUp sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Close Ticket">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleCloseTicket(ticket)}
                                        disabled={ticket.status === 'Closed'}
                                        sx={{
                                          bgcolor: ticket.status === 'Closed' ? '#f5f5f5' : '#e8f5e8',
                                          color: ticket.status === 'Closed' ? '#bdbdbd' : '#4caf50',
                                          border: ticket.status === 'Closed' ? '1px solid #e0e0e0' : '1px solid #81c784',
                                          width: 28,
                                          height: 28,
                                          '&:hover': ticket.status === 'Closed' ? {} : {
                                            bgcolor: '#c8e6c9',
                                            borderColor: '#66bb6a'
                                          }
                                        }}
                                      >
                                        <DoNotDisturbOn sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Ticket">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleDeleteTicket(ticket)}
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
        renderTicketForm()
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteSupportDialog
        open={deleteDialogOpen}
        ticket={ticketToDelete}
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
            Filter Support Tickets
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