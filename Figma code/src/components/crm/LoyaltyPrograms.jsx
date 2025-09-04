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
  Star,
  CardGiftcard,
  Redeem,
  Grade,
  TrendingDown,
  Share,
  PersonAdd,
  Timeline
} from '@mui/icons-material';

// Constants for loyalty programs
const initialTableColumns = [
  { id: 'programId', label: 'Program ID', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'programName', label: 'Program Name', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'customerName', label: 'Customer Name', minWidth: 180, width: 180, sortable: true, filterable: true, visible: true },
  { id: 'membershipLevel', label: 'Level', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'status', label: 'Status', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'pointsBalance', label: 'Points Balance', minWidth: 140, width: 140, sortable: true, filterable: false, visible: true },
  { id: 'totalEarned', label: 'Total Earned', minWidth: 130, width: 130, sortable: true, filterable: false, visible: true },
  { id: 'lastActivity', label: 'Last Activity', minWidth: 130, width: 130, sortable: true, filterable: false, visible: true },
  { id: 'expiryDate', label: 'Expiry Date', minWidth: 120, width: 120, sortable: true, filterable: false, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 300, width: 300, sortable: false, filterable: false, visible: true }
];

const filterOperators = [
  { value: 'contains', label: 'Contains' },
  { value: 'equals', label: 'Equals' },
  { value: 'startsWith', label: 'Starts with' },
  { value: 'endsWith', label: 'Ends with' },
  { value: 'isEmpty', label: 'Is empty' },
  { value: 'isNotEmpty', label: 'Is not empty' }
];

const initialProgramForm = {
  programId: '',
  programName: '',
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  membershipLevel: '',
  status: '',
  pointsBalance: '',
  totalEarned: '',
  totalRedeemed: '',
  joinDate: '',
  lastActivity: '',
  expiryDate: '',
  tierBenefits: '',
  referralCode: '',
  notes: ''
};

const programTypes = ['Standard', 'Premium', 'VIP', 'Corporate', 'Seasonal'];
const membershipLevels = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
const statuses = ['Active', 'Inactive', 'Suspended', 'Expired', 'Pending'];
const tierBenefits = ['Discounts', 'Free Shipping', 'Early Access', 'Exclusive Events', 'Personal Shopper'];

const customers = [
  'Fashion Hub Ltd.', 'Style Boutique', 'Trendy Textiles', 'Elite Fashion', 
  'Modern Wear Co.', 'Classic Clothing', 'Urban Style', 'Fabric World',
  'Textile Empire', 'Cotton Craft', 'Silk Route', 'Fashion Forward',
  'Weave Masters', 'Thread & Needle', 'Garment Gallery', 'Fabric Fantasy'
];

const programNames = [
  'VIP Elite Rewards', 'Fashion Forward Club', 'Textile Premium Plus', 'Style Master Program',
  'Fabric Loyalty Club', 'Designer Circle', 'Premium Partner Program', 'Elite Member Benefits',
  'Fashion Insider Club', 'Textile Trade Rewards', 'Style Points Program', 'Designer Elite'
];

const activities = [
  'Points Earned', 'Points Redeemed', 'Tier Upgraded', 'Purchase Made', 'Referral Made',
  'Review Submitted', 'Event Attended', 'Birthday Bonus', 'Anniversary Bonus', 'Survey Completed'
];

// Generate loyalty program data
const generateLoyaltyData = () => {
  return Array.from({ length: 12456 }, (_, index) => ({
    id: index + 1,
    programId: `LP${String(index + 1).padStart(6, '0')}`,
    programName: programNames[Math.floor(Math.random() * programNames.length)],
    customerName: customers[Math.floor(Math.random() * customers.length)],
    customerEmail: `customer${index + 1}@company.com`,
    customerPhone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    membershipLevel: membershipLevels[Math.floor(Math.random() * membershipLevels.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    pointsBalance: Math.floor(Math.random() * 10000) + 100,
    totalEarned: Math.floor(Math.random() * 50000) + 500,
    totalRedeemed: Math.floor(Math.random() * 20000) + 100,
    joinDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastActivity: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    expiryDate: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    tierBenefits: tierBenefits[Math.floor(Math.random() * tierBenefits.length)],
    referralCode: `REF${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    notes: `Loyalty program member since ${new Date(Date.now() - Math.random() * 730 * 24 * 60 * 60 * 1000).getFullYear()}`,
    rewardValue: (Math.random() * 5000 + 100).toFixed(2),
    lifetimeValue: (Math.random() * 100000 + 5000).toFixed(2)
  }));
};

// Helper functions
const getStatusChip = (status) => {
  const colors = {
    'Active': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
    'Inactive': { bg: '#fafafa', color: '#616161', border: '#bdbdbd' },
    'Suspended': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Expired': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' },
    'Pending': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' }
  };
  
  const colorConfig = colors[status] || colors['Pending'];
  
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

const getLevelChip = (level) => {
  const colors = {
    'Bronze': { bg: '#fce4ec', color: '#8d6e63', border: '#d7ccc8' },
    'Silver': { bg: '#f3e5f5', color: '#9e9e9e', border: '#e0e0e0' },
    'Gold': { bg: '#fff8e1', color: '#ff8f00', border: '#ffcc02' },
    'Platinum': { bg: '#e8eaf6', color: '#5c6bc0', border: '#9fa8da' },
    'Diamond': { bg: '#e0f2f1', color: '#26a69a', border: '#80cbc4' }
  };
  
  const colorConfig = colors[level] || colors['Bronze'];
  
  return {
    fontSize: '0.75rem',
    fontWeight: 500,
    minWidth: 70,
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
    + "Program ID,Program Name,Customer Name,Level,Status,Points Balance,Total Earned,Last Activity,Expiry Date\n"
    + filteredData.map(program => 
        [program.programId, program.programName, program.customerName, program.membershipLevel, 
         program.status, program.pointsBalance, program.totalEarned, program.lastActivity, program.expiryDate].join(",")
      ).join("\n");
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "loyalty_programs_export.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const applyFilters = (data, searchTerm, filterConditions) => {
  return data.filter(item => {
    const matchesSearch = 
      item.programName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.programId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.membershipLevel.toLowerCase().includes(searchTerm.toLowerCase());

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
};

const applySorting = (data, sortField, sortDirection) => {
  if (!sortField) return data;
  
  return [...data].sort((a, b) => {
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
};

export function LoyaltyPrograms({ onNavigationChange, onBack }) {
  const [loyaltyData, setLoyaltyData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('programId');
  const [sortDirection, setSortDirection] = useState('asc');
  const [tableColumns, setTableColumns] = useState(initialTableColumns);
  const [currentView, setCurrentView] = useState('list');
  const [selectedProgram, setSelectedProgram] = useState(null);
  
  // UI State
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [manageColumnsDialogOpen, setManageColumnsDialogOpen] = useState(false);
  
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
  const [programForm, setProgramForm] = useState(initialProgramForm);

  // Navigation handlers
  const handleBackToList = useCallback(() => {
    setCurrentView('list');
    setSelectedProgram(null);
    setProgramForm(initialProgramForm);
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
            return ['CRM Menus', 'Loyalty Programs', 'Add Program'];
          case 'edit':
            return ['CRM Menus', 'Loyalty Programs', 'Edit Program'];
          case 'view':
            return ['CRM Menus', 'Loyalty Programs', 'View Program'];
          default:
            return ['CRM Menus', 'Loyalty Programs'];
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
    const data = generateLoyaltyData();
    setLoyaltyData(data);
    setFilteredData(data);
  }, []);

  // Enhanced filtering and sorting
  useEffect(() => {
    let filtered = applyFilters(loyaltyData, searchTerm, filterConditions);
    filtered = applySorting(filtered, sortField, sortDirection);
    setFilteredData(filtered);
    setPage(1);
  }, [searchTerm, loyaltyData, sortField, sortDirection, filterConditions]);

  // Notification handler
  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  // Working Action Handlers
  const handleViewProgram = (program) => {
    setSelectedProgram(program);
    setProgramForm({
      programId: program.programId,
      programName: program.programName,
      customerName: program.customerName,
      customerEmail: program.customerEmail,
      customerPhone: program.customerPhone,
      membershipLevel: program.membershipLevel,
      status: program.status,
      pointsBalance: program.pointsBalance,
      totalEarned: program.totalEarned,
      totalRedeemed: program.totalRedeemed,
      joinDate: program.joinDate,
      lastActivity: program.lastActivity,
      expiryDate: program.expiryDate,
      tierBenefits: program.tierBenefits,
      referralCode: program.referralCode,
      notes: program.notes
    });
    setCurrentView('view');
  };

  const handleEditProgram = (program) => {
    setSelectedProgram(program);
    setProgramForm({
      programId: program.programId,
      programName: program.programName,
      customerName: program.customerName,
      customerEmail: program.customerEmail,
      customerPhone: program.customerPhone,
      membershipLevel: program.membershipLevel,
      status: program.status,
      pointsBalance: program.pointsBalance,
      totalEarned: program.totalEarned,
      totalRedeemed: program.totalRedeemed,
      joinDate: program.joinDate,
      lastActivity: program.lastActivity,
      expiryDate: program.expiryDate,
      tierBenefits: program.tierBenefits,
      referralCode: program.referralCode,
      notes: program.notes
    });
    setCurrentView('edit');
  };

  const handleAddProgram = () => {
    setProgramForm(initialProgramForm);
    setCurrentView('add');
  };

  const handleAwardPoints = (program) => {
    showNotification(`Awarding bonus points to ${program.customerName}`, 'success');
    console.log('Awarding points:', program.programId);
  };

  const handleRedeemPoints = (program) => {
    showNotification(`Processing point redemption for ${program.customerName}`, 'info');
    console.log('Redeeming points:', program.programId);
  };

  const handleUpgradeTier = (program) => {
    setLoyaltyData(prev => 
      prev.map(p => 
        p.id === program.id 
          ? { ...p, membershipLevel: getNextTier(p.membershipLevel), lastActivity: new Date().toLocaleDateString() }
          : p
      )
    );
    showNotification(`${program.customerName} has been upgraded to the next tier!`, 'success');
  };

  const handleSendReward = (program) => {
    showNotification(`Sending personalized reward to ${program.customerName}`, 'success');
    console.log('Sending reward:', program.programId);
  };

  const handleViewHistory = (program) => {
    showNotification(`Opening loyalty history for ${program.customerName}`, 'info');
    console.log('Viewing history:', program.programId);
  };

  const getNextTier = (currentTier) => {
    const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
    const currentIndex = tiers.indexOf(currentTier);
    return currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : currentTier;
  };

  const visibleColumns = tableColumns.filter(col => col.visible);
  const filterableColumns = tableColumns.filter(col => col.filterable);

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, filteredData.length);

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
                    Loyalty Programs Management
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#666666',
                    fontSize: '0.6125rem'
                  }}>
                    Manage customer loyalty programs and rewards
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#f3f4f6' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Star sx={{ color: '#6366f1', fontSize: 18 }} />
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
                            Total Members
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
                            {filteredData.filter(p => p.status === 'Active').length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Active Members
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fff7ed' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Grade sx={{ color: '#f59e0b', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(p => ['Gold', 'Platinum', 'Diamond'].includes(p.membershipLevel)).length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Premium Tiers
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#fef2f2' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TrendingDown sx={{ color: '#ef4444', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {filteredData.filter(p => new Date(p.expiryDate) < new Date()).length.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Expired
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card sx={{ minWidth: 110, boxShadow: 1, borderRadius: 2, bgcolor: '#e0f2fe' }}>
                    <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CardGiftcard sx={{ color: '#0288d1', fontSize: 18 }} />
                        <Box>
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700, 
                            fontSize: '1rem',
                            lineHeight: 1,
                            color: '#374151'
                          }}>
                            {Math.round(filteredData.reduce((sum, p) => sum + p.pointsBalance, 0) / 1000)}K
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: '#6b7280',
                            fontSize: '0.6875rem'
                          }}>
                            Total Points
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
                {/* Add Program Button */}
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Add />}
                  onClick={handleAddProgram}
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
                  Add Loyalty Program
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
                        placeholder="Search loyalty programs..."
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
                      .map((program, index) => (
                        <TableRow 
                          key={program.id}
                          hover
                          sx={{
                            '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' },
                            height: 48
                          }}
                        >
                          {visibleColumns.map((column) => {
                            const value = program[column.id];
                            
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
                            } else if (column.id === 'membershipLevel') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Chip
                                    label={value}
                                    size="small"
                                    variant="outlined"
                                    sx={getLevelChip(value)}
                                  />
                                </TableCell>
                              );
                            } else if (column.id === 'pointsBalance') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Typography sx={{ 
                                    fontWeight: 500, 
                                    color: '#1976d2',
                                    fontSize: '0.8125rem' 
                                  }}>
                                    {Number(value).toLocaleString()} pts
                                  </Typography>
                                </TableCell>
                              );
                            } else if (column.id === 'totalEarned') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Typography sx={{ 
                                    fontWeight: 500, 
                                    color: '#2e7d32',
                                    fontSize: '0.8125rem' 
                                  }}>
                                    {Number(value).toLocaleString()} pts
                                  </Typography>
                                </TableCell>
                              );
                            } else if (column.id === 'actions') {
                              return (
                                <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                                  <Stack direction="row" spacing={0.5}>
                                    <Tooltip title="View Program">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewProgram(program)}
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
                                    <Tooltip title="Edit Program">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleEditProgram(program)}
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
                                    <Tooltip title="Award Points">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleAwardPoints(program)}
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
                                        <Star sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Redeem Points">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleRedeemPoints(program)}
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
                                        <Redeem sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Upgrade Tier">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleUpgradeTier(program)}
                                        disabled={program.membershipLevel === 'Diamond'}
                                        sx={{
                                          bgcolor: program.membershipLevel === 'Diamond' ? '#f5f5f5' : '#e3f2fd',
                                          color: program.membershipLevel === 'Diamond' ? '#bdbdbd' : '#42a5f5',
                                          border: program.membershipLevel === 'Diamond' ? '1px solid #e0e0e0' : '1px solid #90caf9',
                                          width: 28,
                                          height: 28,
                                          '&:hover': program.membershipLevel === 'Diamond' ? {} : {
                                            bgcolor: '#bbdefb',
                                            borderColor: '#64b5f6'
                                          }
                                        }}
                                      >
                                        <TrendingUp sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Send Reward">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleSendReward(program)}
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
                                        <CardGiftcard sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="View History">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleViewHistory(program)}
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
                                        <Timeline sx={{ fontSize: 14 }} />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Program">
                                      <IconButton
                                        size="small"
                                        onClick={() => console.log('Delete program:', program.programId)}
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
            {currentView === 'add' ? 'Add New Loyalty Program' : 
             currentView === 'edit' ? 'Edit Loyalty Program' : 
             'View Loyalty Program Details'}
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