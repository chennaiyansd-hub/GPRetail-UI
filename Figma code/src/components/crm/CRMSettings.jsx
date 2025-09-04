import { useState, useEffect, useCallback } from 'react';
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
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  Stack,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  Snackbar,
  Chip,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Checkbox,
  RadioGroup,
  Radio,
  FormLabel,
  Slider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  Tooltip,
  ButtonGroup
} from '@mui/material';
import {
  Settings,
  People,
  Store,
  Warehouse,
  Tune,
  Security,
  Assessment,
  Sms,
  Api,
  Print,
  Backup,
  Business,
  Language,
  Palette,
  Notifications,
  Email,
  Phone,
  LocationOn,
  Schedule,
  Storage,
  CloudDownload,
  Save,
  Refresh,
  RestartAlt,
  Add,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
  ExpandMore,
  Check,
  Close,
  Warning,
  Info,
  PersonAdd,
  GroupAdd,
  AdminPanelSettings,
  VpnKey,
  Shield,
  Lock,
  Key,
  Code,
  Integration,
  DataUsage,
  Speed,
  Memory,
  Computer,
  CloudSync,
  TrendingUp,
  Assignment,
  Analytics,
  Support,
  LocalOffer,
  Loyalty,
  Map,
  CalendarToday,
  ContactSupport,
  Star,
  CheckCircle,
  SupervisorAccount,
  ManageAccounts,
  PolicyIcon,
  FileCopy,
  Upload,
  Download
} from '@mui/icons-material';

// Settings Categories with Icons
const settingsTabs = [
  { id: 'general', label: 'General Settings', icon: Settings, color: '#1976d2' },
  { id: 'users', label: 'Users', icon: People, color: '#2e7d32' },
  { id: 'stores', label: 'Stores', icon: Store, color: '#f57c00' },
  { id: 'territories', label: 'Territories', icon: LocationOn, color: '#7b1fa2' },
  { id: 'permissions', label: 'Permissions', icon: Security, color: '#d32f2f' },
  { id: 'notifications', label: 'Notifications', icon: Notifications, color: '#455a64' },
  { id: 'integrations', label: 'Integrations', icon: Api, color: '#388e3c' },
  { id: 'reports', label: 'Reports', icon: Assessment, color: '#1976d2' },
  { id: 'backup', label: 'Backup & Security', icon: Backup, color: '#5d4037' }
];

// Comprehensive CRM Modules with their permissions
const crmModules = [
  {
    category: 'Core CRM Modules',
    modules: [
      { id: 'crmDashboard', name: 'CRM Dashboard', icon: Analytics, description: 'Access to CRM overview and analytics dashboard' },
      { id: 'customerManagement', name: 'Customer Management', icon: People, description: 'Manage customer records, profiles, and information' },
      { id: 'leadManagement', name: 'Lead Management', icon: Star, description: 'Handle lead generation, qualification, and conversion' },
      { id: 'contactLog', name: 'Contact Log', icon: Phone, description: 'Track all customer communications and interactions' }
    ]
  },
  {
    category: 'Sales & Pipeline',
    modules: [
      { id: 'leadOrders', name: 'Lead Orders', icon: TrendingUp, description: 'Manage orders generated from leads' },
      { id: 'salesPipeline', name: 'Sales Pipeline', icon: TrendingUp, description: 'Monitor and manage sales opportunities pipeline' },
      { id: 'quotationManagement', name: 'Quotation Management', icon: Assignment, description: 'Create, manage, and track quotations' },
      { id: 'customerOrders', name: 'Customer Orders', icon: Store, description: 'Handle customer order processing and fulfillment' }
    ]
  },
  {
    category: 'Customer Service & Support',
    modules: [
      { id: 'customerSupport', name: 'Customer Support', icon: Support, description: 'Manage customer service tickets and issues' },
      { id: 'loyaltyPrograms', name: 'Loyalty Programs', icon: Loyalty, description: 'Administer customer loyalty and rewards programs' },
      { id: 'customerVisits', name: 'Customer Visits', icon: CalendarToday, description: 'Schedule and track customer visits and meetings' },
      { id: 'sampleManagement', name: 'Sample Management', icon: LocalOffer, description: 'Manage product samples and demonstrations' }
    ]
  },
  {
    category: 'Territory & Analytics',
    modules: [
      { id: 'territoryManagement', name: 'Territory Management', icon: Map, description: 'Organize and manage sales territories' },
      { id: 'customerAnalytics', name: 'Customer Analytics', icon: Analytics, description: 'Generate customer behavior and performance analytics' },
      { id: 'customerSegmentation', name: 'Customer Segmentation', icon: CheckCircle, description: 'Segment customers based on various criteria' },
      { id: 'seasonalCollections', name: 'Seasonal Collections', icon: Schedule, description: 'Manage seasonal product collections and campaigns' }
    ]
  },
  {
    category: 'Reports & Administration',
    modules: [
      { id: 'crmReports', name: 'CRM Reports', icon: Assessment, description: 'Generate comprehensive CRM reports and analytics' },
      { id: 'crmSettings', name: 'CRM Settings', icon: Settings, description: 'Configure CRM system settings and preferences' }
    ]
  }
];

// Permission types
const permissionTypes = [
  { id: 'view', name: 'View', icon: Visibility, color: '#2196f3' },
  { id: 'add', name: 'Add', icon: Add, color: '#4caf50' },
  { id: 'edit', name: 'Edit', icon: Edit, color: '#ff9800' },
  { id: 'delete', name: 'Delete', icon: Delete, color: '#f44336' }
];

// Role Templates
const roleTemplates = [
  {
    id: 'admin',
    name: 'Administrator',
    description: 'Full access to all CRM modules',
    color: '#d32f2f',
    permissions: 'all'
  },
  {
    id: 'manager',
    name: 'CRM Manager',
    description: 'Manage customers, leads, and view reports',
    color: '#1976d2',
    permissions: {
      crmDashboard: { view: true, add: false, edit: false, delete: false },
      customerManagement: { view: true, add: true, edit: true, delete: false },
      leadManagement: { view: true, add: true, edit: true, delete: false },
      salesPipeline: { view: true, add: true, edit: true, delete: false },
      quotationManagement: { view: true, add: true, edit: true, delete: false },
      customerOrders: { view: true, add: true, edit: true, delete: false },
      customerSupport: { view: true, add: true, edit: true, delete: false },
      crmReports: { view: true, add: false, edit: false, delete: false }
    }
  },
  {
    id: 'sales',
    name: 'Sales Representative',
    description: 'Handle leads, quotations, and customer interactions',
    color: '#2e7d32',
    permissions: {
      crmDashboard: { view: true, add: false, edit: false, delete: false },
      customerManagement: { view: true, add: true, edit: true, delete: false },
      leadManagement: { view: true, add: true, edit: true, delete: false },
      leadOrders: { view: true, add: true, edit: true, delete: false },
      salesPipeline: { view: true, add: true, edit: true, delete: false },
      quotationManagement: { view: true, add: true, edit: true, delete: false },
      contactLog: { view: true, add: true, edit: true, delete: false },
      customerVisits: { view: true, add: true, edit: true, delete: false },
      sampleManagement: { view: true, add: true, edit: true, delete: false }
    }
  },
  {
    id: 'support',
    name: 'Customer Support',
    description: 'Handle customer service and support tickets',
    color: '#7b1fa2',
    permissions: {
      crmDashboard: { view: true, add: false, edit: false, delete: false },
      customerManagement: { view: true, add: false, edit: true, delete: false },
      customerSupport: { view: true, add: true, edit: true, delete: false },
      contactLog: { view: true, add: true, edit: true, delete: false },
      loyaltyPrograms: { view: true, add: false, edit: true, delete: false },
      customerVisits: { view: true, add: true, edit: true, delete: false }
    }
  },
  {
    id: 'analyst',
    name: 'CRM Analyst',
    description: 'View data and generate reports',
    color: '#455a64',
    permissions: {
      crmDashboard: { view: true, add: false, edit: false, delete: false },
      customerManagement: { view: true, add: false, edit: false, delete: false },
      customerAnalytics: { view: true, add: false, edit: false, delete: false },
      customerSegmentation: { view: true, add: false, edit: false, delete: false },
      territoryManagement: { view: true, add: false, edit: false, delete: false },
      crmReports: { view: true, add: true, edit: false, delete: false }
    }
  }
];

// Sample data generators
const generateUsers = () => [
  { id: 1, name: 'John Smith', email: 'john.smith@gpretail.com', role: 'Admin', status: 'Active', lastLogin: '2024-01-15', stores: ['Main Store', 'Branch Store'] },
  { id: 2, name: 'Sarah Johnson', email: 'sarah.johnson@gpretail.com', role: 'Manager', status: 'Active', lastLogin: '2024-01-14', stores: ['Main Store'] },
  { id: 3, name: 'Mike Wilson', email: 'mike.wilson@gpretail.com', role: 'Sales Rep', status: 'Active', lastLogin: '2024-01-13', stores: ['Branch Store'] },
  { id: 4, name: 'Lisa Brown', email: 'lisa.brown@gpretail.com', role: 'Sales Rep', status: 'Inactive', lastLogin: '2024-01-10', stores: ['Outlet Store'] },
  { id: 5, name: 'David Jones', email: 'david.jones@gpretail.com', role: 'Analyst', status: 'Active', lastLogin: '2024-01-15', stores: ['Main Store', 'Branch Store'] }
];

const generateStores = () => [
  { id: 1, code: 'MS001', name: 'Main Store - Mumbai', location: 'Mumbai, Maharashtra', manager: 'John Smith', status: 'Active', type: 'Flagship' },
  { id: 2, code: 'BS002', name: 'Branch Store - Delhi', location: 'Delhi, NCR', manager: 'Sarah Johnson', status: 'Active', type: 'Branch' },
  { id: 3, code: 'OS003', name: 'Outlet Store - Bangalore', location: 'Bangalore, Karnataka', manager: 'Mike Wilson', status: 'Active', type: 'Outlet' },
  { id: 4, code: 'ES004', name: 'Express Store - Chennai', location: 'Chennai, Tamil Nadu', manager: 'Lisa Brown', status: 'Inactive', type: 'Express' }
];

const generateTerritories = () => [
  { id: 1, code: 'TER001', name: 'North Territory', manager: 'John Smith', stores: 3, customers: 156, revenue: '₹25,00,000', status: 'Active' },
  { id: 2, code: 'TER002', name: 'South Territory', manager: 'Sarah Johnson', stores: 2, customers: 89, revenue: '₹18,50,000', status: 'Active' },
  { id: 3, code: 'TER003', name: 'West Territory', manager: 'Mike Wilson', stores: 4, customers: 203, revenue: '₹32,75,000', status: 'Active' },
  { id: 4, code: 'TER004', name: 'East Territory', manager: 'Lisa Brown', stores: 2, customers: 67, revenue: '₹12,25,000', status: 'Inactive' }
];

export function CRMSettings({ onNavigationChange, onBack }) {
  const [activeTab, setActiveTab] = useState(0);
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });
  
  // General Settings State
  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'GPRetail Textiles Pvt Ltd',
    industry: 'Textile & Apparel',
    email: 'admin@gpretail.com',
    phone: '+91 78680 95100',
    address: 'Mumbai, Maharashtra, India',
    timeZone: 'Asia/Kolkata',
    language: 'English',
    currency: 'INR',
    dateFormat: 'DD/MM/YYYY',
    fiscalYearStart: 'April',
    workingDaysStart: 'Monday',
    workingDaysEnd: 'Saturday',
    businessHoursStart: '09:00',
    businessHoursEnd: '18:00'
  });

  // User Management State
  const [users, setUsers] = useState(generateUsers());
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Store Management State
  const [stores, setStores] = useState(generateStores());
  const [storeDialogOpen, setStoreDialogOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);

  // Territory Management State
  const [territories, setTerritories] = useState(generateTerritories());

  // Enhanced Permissions State - Initialize with default permissions for all modules
  const [permissions, setPermissions] = useState(() => {
    const defaultPermissions = {};
    crmModules.forEach(category => {
      category.modules.forEach(module => {
        defaultPermissions[module.id] = {
          view: true,
          add: false,
          edit: false,
          delete: false
        };
      });
    });
    return defaultPermissions;
  });

  // Notification Settings State
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    dailyReports: true,
    weeklyReports: true,
    monthlyReports: true,
    systemAlerts: true,
    customerUpdates: true,
    orderNotifications: true,
    paymentAlerts: true
  });

  // Integration Settings State
  const [integrationSettings, setIntegrationSettings] = useState({
    emailIntegration: { enabled: false, provider: 'gmail', apiKey: '' },
    smsIntegration: { enabled: false, provider: 'twilio', apiKey: '' },
    paymentGateway: { enabled: false, provider: 'razorpay', apiKey: '' },
    accountingIntegration: { enabled: false, provider: 'tally', apiKey: '' },
    ecommerceIntegration: { enabled: false, provider: 'shopify', apiKey: '' }
  });

  // Navigation setup
  useEffect(() => {
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: ['CRM Menus', 'Settings'],
        canGoBack: true,
        onBack: onBack
      });
    }
  }, [onNavigationChange, onBack]);

  // Notification handler
  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  // Save handlers
  const handleSaveGeneralSettings = () => {
    showNotification('General settings saved successfully!');
  };

  const handleSaveNotificationSettings = () => {
    showNotification('Notification settings saved successfully!');
  };

  const handleSaveIntegrationSettings = () => {
    showNotification('Integration settings saved successfully!');
  };

  const handleSavePermissions = () => {
    showNotification('Permissions updated successfully!');
  };

  // Enhanced Permission Management Functions
  const applyRoleTemplate = (templateId) => {
    const template = roleTemplates.find(t => t.id === templateId);
    if (template) {
      if (template.permissions === 'all') {
        // Give all permissions for admin
        const allPermissions = {};
        crmModules.forEach(category => {
          category.modules.forEach(module => {
            allPermissions[module.id] = {
              view: true,
              add: true,
              edit: true,
              delete: true
            };
          });
        });
        setPermissions(allPermissions);
      } else {
        // Apply specific template permissions
        const newPermissions = {};
        crmModules.forEach(category => {
          category.modules.forEach(module => {
            newPermissions[module.id] = template.permissions[module.id] || {
              view: false,
              add: false,
              edit: false,
              delete: false
            };
          });
        });
        setPermissions(newPermissions);
      }
      showNotification(`${template.name} permissions applied successfully!`);
    }
  };

  const toggleCategoryPermissions = (category, permissionType, enabled) => {
    const updatedPermissions = { ...permissions };
    category.modules.forEach(module => {
      updatedPermissions[module.id] = {
        ...updatedPermissions[module.id],
        [permissionType]: enabled
      };
    });
    setPermissions(updatedPermissions);
  };

  const toggleAllPermissions = (enabled) => {
    const updatedPermissions = {};
    crmModules.forEach(category => {
      category.modules.forEach(module => {
        updatedPermissions[module.id] = {
          view: enabled,
          add: enabled,
          edit: enabled,
          delete: enabled
        };
      });
    });
    setPermissions(updatedPermissions);
    showNotification(`All permissions ${enabled ? 'enabled' : 'disabled'}!`);
  };

  const exportPermissions = () => {
    const dataStr = JSON.stringify(permissions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'crm_permissions.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    showNotification('Permissions exported successfully!');
  };

  // User management handlers
  const handleAddUser = () => {
    setSelectedUser(null);
    setUserDialogOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setUserDialogOpen(true);
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
    showNotification('User deleted successfully!');
  };

  // Store management handlers
  const handleAddStore = () => {
    setSelectedStore(null);
    setStoreDialogOpen(true);
  };

  const handleEditStore = (store) => {
    setSelectedStore(store);
    setStoreDialogOpen(true);
  };

  const handleDeleteStore = (storeId) => {
    setStores(stores.filter(store => store.id !== storeId));
    showNotification('Store deleted successfully!');
  };

  // Get status chip props
  const getStatusChip = (status) => ({
    label: status,
    color: status === 'Active' ? 'success' : 'error',
    size: 'small'
  });

  // Tab Panel Component
  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index} style={{ width: '100%' }}>
      {value === index && children}
    </div>
  );

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#fafafa',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <Paper elevation={0} sx={{ 
        borderBottom: '1px solid #e0e0e0',
        bgcolor: '#ffffff',
        zIndex: 9,
        flexShrink: 0
      }}>
        <Box sx={{ px: 3, py: 2 }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            mb: 2
          }}>
            <Box>
              <Typography variant="h4" sx={{ 
                fontWeight: 600, 
                color: '#1a1a1a',
                fontSize: '1.5rem',
                mb: 0.5
              }}>
                CRM Settings & Configuration
              </Typography>
              <Typography variant="body2" sx={{ 
                color: '#666666',
                fontSize: '0.875rem'
              }}>
                Manage system settings, users, permissions, and integrations
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<Refresh />}
                onClick={() => showNotification('Settings refreshed')}
                sx={{
                  borderColor: '#42a5f5',
                  color: '#42a5f5',
                  '&:hover': {
                    borderColor: '#1976d2',
                    bgcolor: 'rgba(66, 165, 245, 0.04)'
                  }
                }}
              >
                Refresh
              </Button>
              
              <Button
                variant="contained"
                startIcon={<Save />}
                onClick={() => showNotification('All settings saved successfully!')}
                sx={{
                  bgcolor: '#1976d2',
                  color: 'white',
                  '&:hover': {
                    bgcolor: '#1565c0'
                  }
                }}
              >
                Save All
              </Button>
            </Box>
          </Box>

          {/* Horizontal Tabs */}
          <Tabs 
            value={activeTab} 
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                minHeight: 48,
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.875rem',
                '&.Mui-selected': {
                  color: '#1976d2',
                  fontWeight: 600
                }
              },
              '& .MuiTabs-indicator': {
                backgroundColor: '#1976d2'
              }
            }}
          >
            {settingsTabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <Tab
                  key={tab.id}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Icon sx={{ fontSize: 18, color: tab.color }} />
                      {tab.label}
                    </Box>
                  }
                />
              );
            })}
          </Tabs>
        </Box>
      </Paper>

      {/* Tab Content */}
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        {/* General Settings Tab */}
        <TabPanel value={activeTab} index={0}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Company Information */}
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Business sx={{ color: '#1976d2', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Company Information
                      </Typography>
                    </Box>
                    
                    <Stack spacing={2}>
                      <TextField
                        label="Company Name"
                        value={generalSettings.companyName}
                        onChange={(e) => setGeneralSettings({...generalSettings, companyName: e.target.value})}
                        fullWidth
                        size="small"
                      />
                      <TextField
                        label="Industry"
                        value={generalSettings.industry}
                        onChange={(e) => setGeneralSettings({...generalSettings, industry: e.target.value})}
                        fullWidth
                        size="small"
                      />
                      <TextField
                        label="Email Address"
                        value={generalSettings.email}
                        onChange={(e) => setGeneralSettings({...generalSettings, email: e.target.value})}
                        fullWidth
                        size="small"
                      />
                      <TextField
                        label="Phone Number"
                        value={generalSettings.phone}
                        onChange={(e) => setGeneralSettings({...generalSettings, phone: e.target.value})}
                        fullWidth
                        size="small"
                      />
                      <TextField
                        label="Address"
                        value={generalSettings.address}
                        onChange={(e) => setGeneralSettings({...generalSettings, address: e.target.value})}
                        fullWidth
                        multiline
                        rows={2}
                        size="small"
                      />
                    </Stack>

                    <Button
                      variant="contained"
                      onClick={handleSaveGeneralSettings}
                      sx={{ mt: 3 }}
                      size="small"
                    >
                      Save Company Info
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* System Configuration */}
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Settings sx={{ color: '#2e7d32', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        System Configuration
                      </Typography>
                    </Box>
                    
                    <Stack spacing={2}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Time Zone</InputLabel>
                        <Select
                          value={generalSettings.timeZone}
                          label="Time Zone"
                          onChange={(e) => setGeneralSettings({...generalSettings, timeZone: e.target.value})}
                        >
                          <MenuItem value="Asia/Kolkata">Asia/Kolkata (IST)</MenuItem>
                          <MenuItem value="Asia/Dubai">Asia/Dubai (GST)</MenuItem>
                          <MenuItem value="Europe/London">Europe/London (GMT)</MenuItem>
                        </Select>
                      </FormControl>

                      <FormControl fullWidth size="small">
                        <InputLabel>Language</InputLabel>
                        <Select
                          value={generalSettings.language}
                          label="Language"
                          onChange={(e) => setGeneralSettings({...generalSettings, language: e.target.value})}
                        >
                          <MenuItem value="English">English</MenuItem>
                          <MenuItem value="Hindi">हिंदी</MenuItem>
                          <MenuItem value="Gujarati">ગુજરાતી</MenuItem>
                        </Select>
                      </FormControl>

                      <FormControl fullWidth size="small">
                        <InputLabel>Currency</InputLabel>
                        <Select
                          value={generalSettings.currency}
                          label="Currency"
                          onChange={(e) => setGeneralSettings({...generalSettings, currency: e.target.value})}
                        >
                          <MenuItem value="INR">Indian Rupee (₹)</MenuItem>
                          <MenuItem value="USD">US Dollar ($)</MenuItem>
                          <MenuItem value="EUR">Euro (€)</MenuItem>
                        </Select>
                      </FormControl>

                      <FormControl fullWidth size="small">
                        <InputLabel>Date Format</InputLabel>
                        <Select
                          value={generalSettings.dateFormat}
                          label="Date Format"
                          onChange={(e) => setGeneralSettings({...generalSettings, dateFormat: e.target.value})}
                        >
                          <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                          <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                          <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                        </Select>
                      </FormControl>

                      <FormControl fullWidth size="small">
                        <InputLabel>Fiscal Year Start</InputLabel>
                        <Select
                          value={generalSettings.fiscalYearStart}
                          label="Fiscal Year Start"
                          onChange={(e) => setGeneralSettings({...generalSettings, fiscalYearStart: e.target.value})}
                        >
                          <MenuItem value="January">January</MenuItem>
                          <MenuItem value="April">April</MenuItem>
                          <MenuItem value="July">July</MenuItem>
                        </Select>
                      </FormControl>
                    </Stack>

                    <Button
                      variant="contained"
                      onClick={handleSaveGeneralSettings}
                      sx={{ mt: 3 }}
                      size="small"
                    >
                      Save System Config
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* Business Hours */}
              <Grid item xs={12}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Schedule sx={{ color: '#f57c00', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Business Hours & Working Days
                      </Typography>
                    </Box>
                    
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={3}>
                        <TextField
                          label="Working Hours Start"
                          type="time"
                          value={generalSettings.businessHoursStart}
                          onChange={(e) => setGeneralSettings({...generalSettings, businessHoursStart: e.target.value})}
                          fullWidth
                          size="small"
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <TextField
                          label="Working Hours End"
                          type="time"
                          value={generalSettings.businessHoursEnd}
                          onChange={(e) => setGeneralSettings({...generalSettings, businessHoursEnd: e.target.value})}
                          fullWidth
                          size="small"
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Week Start</InputLabel>
                          <Select
                            value={generalSettings.workingDaysStart}
                            label="Week Start"
                            onChange={(e) => setGeneralSettings({...generalSettings, workingDaysStart: e.target.value})}
                          >
                            <MenuItem value="Monday">Monday</MenuItem>
                            <MenuItem value="Sunday">Sunday</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Week End</InputLabel>
                          <Select
                            value={generalSettings.workingDaysEnd}
                            label="Week End"
                            onChange={(e) => setGeneralSettings({...generalSettings, workingDaysEnd: e.target.value})}
                          >
                            <MenuItem value="Friday">Friday</MenuItem>
                            <MenuItem value="Saturday">Saturday</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>

                    <Button
                      variant="contained"
                      onClick={handleSaveGeneralSettings}
                      sx={{ mt: 3 }}
                      size="small"
                    >
                      Save Business Hours
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Users Tab */}
        <TabPanel value={activeTab} index={1}>
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                User Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<PersonAdd />}
                onClick={handleAddUser}
                size="small"
              >
                Add User
              </Button>
            </Box>

            <TableContainer component={Paper}>
              <Table size="small">
                <TableHead sx={{ bgcolor: '#f8f9fa' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Last Login</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Stores</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#1976d2', fontSize: '0.875rem' }}>
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </Avatar>
                          {user.name}
                        </Box>
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Chip 
                          label={user.role} 
                          size="small" 
                          color={user.role === 'Admin' ? 'primary' : 'default'}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip {...getStatusChip(user.status)} />
                      </TableCell>
                      <TableCell>{user.lastLogin}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {user.stores.map((store, index) => (
                            <Chip key={index} label={store} size="small" variant="outlined" />
                          ))}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <Tooltip title="Edit User">
                            <IconButton size="small" onClick={() => handleEditUser(user)}>
                              <Edit sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete User">
                            <IconButton size="small" onClick={() => handleDeleteUser(user.id)} color="error">
                              <Delete sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </TabPanel>

        {/* Stores Tab */}
        <TabPanel value={activeTab} index={2}>
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                Store Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleAddStore}
                size="small"
              >
                Add Store
              </Button>
            </Box>

            <TableContainer component={Paper}>
              <Table size="small">
                <TableHead sx={{ bgcolor: '#f8f9fa' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Code</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Store Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Manager</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {stores.map((store) => (
                    <TableRow key={store.id} hover>
                      <TableCell>
                        <Chip label={store.code} size="small" color="primary" variant="outlined" />
                      </TableCell>
                      <TableCell>{store.name}</TableCell>
                      <TableCell>{store.location}</TableCell>
                      <TableCell>{store.manager}</TableCell>
                      <TableCell>
                        <Chip 
                          label={store.type} 
                          size="small" 
                          color={store.type === 'Flagship' ? 'primary' : 'default'}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip {...getStatusChip(store.status)} />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <Tooltip title="Edit Store">
                            <IconButton size="small" onClick={() => handleEditStore(store)}>
                              <Edit sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete Store">
                            <IconButton size="small" onClick={() => handleDeleteStore(store.id)} color="error">
                              <Delete sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </TabPanel>

        {/* Territories Tab */}
        <TabPanel value={activeTab} index={3}>
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                Territory Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => showNotification('Add territory functionality')}
                size="small"
              >
                Add Territory
              </Button>
            </Box>

            <Grid container spacing={3}>
              {territories.map((territory) => (
                <Grid item xs={12} md={6} key={territory.id}>
                  <Card>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                            {territory.name}
                          </Typography>
                          <Chip label={territory.code} size="small" color="primary" variant="outlined" />
                        </Box>
                        <Chip {...getStatusChip(territory.status)} />
                      </Box>

                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">Manager</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>{territory.manager}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">Stores</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>{territory.stores}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">Customers</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>{territory.customers}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">Revenue</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 500, color: '#2e7d32' }}>{territory.revenue}</Typography>
                        </Grid>
                      </Grid>

                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <Button size="small" startIcon={<Edit />}>Edit</Button>
                        <Button size="small" startIcon={<Visibility />}>View</Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </TabPanel>

        {/* Enhanced Permissions Tab */}
        <TabPanel value={activeTab} index={4}>
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  CRM Access Control & Permissions
                </Typography>
                <Typography variant="body2" sx={{ color: '#666666', mt: 0.5 }}>
                  Manage user access permissions for all CRM modules and features
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<Download />}
                  onClick={exportPermissions}
                  size="small"
                >
                  Export
                </Button>
                <Button
                  variant="contained"
                  startIcon={<Save />}
                  onClick={handleSavePermissions}
                  size="small"
                >
                  Save Permissions
                </Button>
              </Box>
            </Box>

            {/* Role Templates */}
            <Card sx={{ mb: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <SupervisorAccount sx={{ color: '#1976d2', fontSize: 24 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Role Templates
                  </Typography>
                </Box>
                
                <Typography variant="body2" sx={{ color: '#666666', mb: 3 }}>
                  Quickly apply pre-configured permission sets based on common user roles
                </Typography>

                <Grid container spacing={2}>
                  {roleTemplates.map((template) => (
                    <Grid item xs={12} sm={6} md={3} key={template.id}>
                      <Card 
                        variant="outlined" 
                        sx={{ 
                          cursor: 'pointer',
                          '&:hover': { 
                            boxShadow: 2,
                            borderColor: template.color
                          }
                        }}
                        onClick={() => applyRoleTemplate(template.id)}
                      >
                        <CardContent sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Box 
                              sx={{ 
                                width: 8, 
                                height: 8, 
                                bgcolor: template.color, 
                                borderRadius: '50%' 
                              }} 
                            />
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                              {template.name}
                            </Typography>
                          </Box>
                          <Typography variant="caption" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                            {template.description}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => toggleAllPermissions(true)}
                    size="small"
                    startIcon={<CheckCircle />}
                  >
                    Enable All
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => toggleAllPermissions(false)}
                    size="small"
                    startIcon={<Close />}
                    color="error"
                  >
                    Disable All
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Permissions by Category */}
            {crmModules.map((category, categoryIndex) => (
              <Accordion key={categoryIndex} defaultExpanded={categoryIndex === 0}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
                      {category.category}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#666666' }}>
                      {category.modules.length} modules
                    </Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  {/* Category-level Permission Controls */}
                  <Box sx={{ mb: 3, p: 2, bgcolor: '#f8f9fa', borderRadius: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                      Category Permissions
                    </Typography>
                    <Grid container spacing={2}>
                      {permissionTypes.map((permType) => (
                        <Grid item xs={6} sm={3} key={permType.id}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={category.modules.every(module => 
                                  permissions[module.id] && permissions[module.id][permType.id]
                                )}
                                indeterminate={
                                  category.modules.some(module => 
                                    permissions[module.id] && permissions[module.id][permType.id]
                                  ) && !category.modules.every(module => 
                                    permissions[module.id] && permissions[module.id][permType.id]
                                  )
                                }
                                onChange={(e) => toggleCategoryPermissions(category, permType.id, e.target.checked)}
                                size="small"
                              />
                            }
                            label={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <permType.icon sx={{ fontSize: 16, color: permType.color }} />
                                <Typography variant="body2">{permType.name}</Typography>
                              </Box>
                            }
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </Box>

                  {/* Individual Module Permissions */}
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead sx={{ bgcolor: '#f8f9fa' }}>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, width: '40%' }}>Module</TableCell>
                          {permissionTypes.map((permType) => (
                            <TableCell key={permType.id} sx={{ fontWeight: 600, textAlign: 'center' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                                <permType.icon sx={{ fontSize: 16, color: permType.color }} />
                                {permType.name}
                              </Box>
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {category.modules.map((module) => {
                          const Icon = module.icon;
                          return (
                            <TableRow key={module.id} hover>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Icon sx={{ fontSize: 20, color: '#666666' }} />
                                  <Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                      {module.name}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: '#666666' }}>
                                      {module.description}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TableCell>
                              {permissionTypes.map((permType) => (
                                <TableCell key={permType.id} sx={{ textAlign: 'center' }}>
                                  <Switch
                                    checked={permissions[module.id] && permissions[module.id][permType.id] || false}
                                    onChange={(e) => setPermissions({
                                      ...permissions,
                                      [module.id]: {
                                        ...permissions[module.id],
                                        [permType.id]: e.target.checked
                                      }
                                    })}
                                    size="small"
                                    color="primary"
                                  />
                                </TableCell>
                              ))}
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </AccordionDetails>
              </Accordion>
            ))}

            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<Save />}
                onClick={handleSavePermissions}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem'
                }}
              >
                Save All Permissions
              </Button>
            </Box>
          </Box>
        </TabPanel>

        {/* Notifications Tab */}
        <TabPanel value={activeTab} index={5}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Notification Settings
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Email sx={{ color: '#1976d2', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Email Notifications
                      </Typography>
                    </Box>
                    
                    <Stack spacing={2}>
                      {Object.entries(notificationSettings).slice(0, 5).map(([key, enabled]) => (
                        <FormControlLabel
                          key={key}
                          control={
                            <Switch
                              checked={enabled}
                              onChange={(e) => setNotificationSettings({
                                ...notificationSettings,
                                [key]: e.target.checked
                              })}
                              size="small"
                            />
                          }
                          label={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        />
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Sms sx={{ color: '#2e7d32', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        System Alerts
                      </Typography>
                    </Box>
                    
                    <Stack spacing={2}>
                      {Object.entries(notificationSettings).slice(5).map(([key, enabled]) => (
                        <FormControlLabel
                          key={key}
                          control={
                            <Switch
                              checked={enabled}
                              onChange={(e) => setNotificationSettings({
                                ...notificationSettings,
                                [key]: e.target.checked
                              })}
                              size="small"
                            />
                          }
                          label={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        />
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Button
              variant="contained"
              onClick={handleSaveNotificationSettings}
              sx={{ mt: 3 }}
            >
              Save Notification Settings
            </Button>
          </Box>
        </TabPanel>

        {/* Integrations Tab */}
        <TabPanel value={activeTab} index={6}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Third-Party Integrations
            </Typography>

            <Grid container spacing={3}>
              {Object.entries(integrationSettings).map(([integration, config]) => (
                <Grid item xs={12} md={6} key={integration}>
                  <Card>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                          {integration.replace(/([A-Z])/g, ' $1').trim()}
                        </Typography>
                        <Switch
                          checked={config.enabled}
                          onChange={(e) => setIntegrationSettings({
                            ...integrationSettings,
                            [integration]: { ...config, enabled: e.target.checked }
                          })}
                        />
                      </Box>
                      
                      <Stack spacing={2}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Provider</InputLabel>
                          <Select
                            value={config.provider}
                            label="Provider"
                            onChange={(e) => setIntegrationSettings({
                              ...integrationSettings,
                              [integration]: { ...config, provider: e.target.value }
                            })}
                            disabled={!config.enabled}
                          >
                            <MenuItem value={config.provider}>{config.provider}</MenuItem>
                          </Select>
                        </FormControl>
                        
                        <TextField
                          label="API Key"
                          value={config.apiKey}
                          onChange={(e) => setIntegrationSettings({
                            ...integrationSettings,
                            [integration]: { ...config, apiKey: e.target.value }
                          })}
                          fullWidth
                          size="small"
                          type="password"
                          disabled={!config.enabled}
                        />
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Button
              variant="contained"
              onClick={handleSaveIntegrationSettings}
              sx={{ mt: 3 }}
            >
              Save Integration Settings
            </Button>
          </Box>
        </TabPanel>

        {/* Reports Tab */}
        <TabPanel value={activeTab} index={7}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Report Configuration
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      Automated Reports
                    </Typography>
                    
                    <Stack spacing={2}>
                      <FormControlLabel
                        control={<Switch defaultChecked size="small" />}
                        label="Daily Sales Report"
                      />
                      <FormControlLabel
                        control={<Switch defaultChecked size="small" />}
                        label="Weekly Customer Report"
                      />
                      <FormControlLabel
                        control={<Switch size="small" />}
                        label="Monthly Financial Report"
                      />
                      <FormControlLabel
                        control={<Switch defaultChecked size="small" />}
                        label="Inventory Status Report"
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      Report Settings
                    </Typography>
                    
                    <Stack spacing={2}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Default Export Format</InputLabel>
                        <Select defaultValue="pdf" label="Default Export Format">
                          <MenuItem value="pdf">PDF</MenuItem>
                          <MenuItem value="excel">Excel</MenuItem>
                          <MenuItem value="csv">CSV</MenuItem>
                        </Select>
                      </FormControl>
                      
                      <FormControl fullWidth size="small">
                        <InputLabel>Email Recipients</InputLabel>
                        <Select defaultValue="admin" label="Email Recipients">
                          <MenuItem value="admin">Admin Only</MenuItem>
                          <MenuItem value="managers">Managers</MenuItem>
                          <MenuItem value="all">All Users</MenuItem>
                        </Select>
                      </FormControl>
                      
                      <TextField
                        label="Report Retention (Days)"
                        defaultValue="90"
                        type="number"
                        fullWidth
                        size="small"
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Backup & Security Tab */}
        <TabPanel value={activeTab} index={8}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Backup & Security Settings
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Backup sx={{ color: '#1976d2', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Data Backup
                      </Typography>
                    </Box>
                    
                    <Stack spacing={2}>
                      <FormControlLabel
                        control={<Switch defaultChecked size="small" />}
                        label="Enable Automatic Backup"
                      />
                      
                      <FormControl fullWidth size="small">
                        <InputLabel>Backup Frequency</InputLabel>
                        <Select defaultValue="daily" label="Backup Frequency">
                          <MenuItem value="hourly">Hourly</MenuItem>
                          <MenuItem value="daily">Daily</MenuItem>
                          <MenuItem value="weekly">Weekly</MenuItem>
                        </Select>
                      </FormControl>
                      
                      <TextField
                        label="Backup Retention (Days)"
                        defaultValue="30"
                        type="number"
                        fullWidth
                        size="small"
                      />
                      
                      <Button variant="outlined" startIcon={<CloudDownload />}>
                        Create Backup Now
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Shield sx={{ color: '#d32f2f', fontSize: 24 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Security Settings
                      </Typography>
                    </Box>
                    
                    <Stack spacing={2}>
                      <FormControlLabel
                        control={<Switch defaultChecked size="small" />}
                        label="Enable Two-Factor Authentication"
                      />
                      <FormControlLabel
                        control={<Switch defaultChecked size="small" />}
                        label="Force Password Change"
                      />
                      <FormControlLabel
                        control={<Switch size="small" />}
                        label="Enable Session Timeout"
                      />
                      
                      <TextField
                        label="Session Timeout (Minutes)"
                        defaultValue="30"
                        type="number"
                        fullWidth
                        size="small"
                      />
                      
                      <TextField
                        label="Password Minimum Length"
                        defaultValue="8"
                        type="number"
                        fullWidth
                        size="small"
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>
      </Box>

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