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
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Stack,
  Divider,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AppBar,
  Toolbar,
  Slider,
  RadioGroup,
  Radio,
  FormLabel,
  Tooltip,
  Avatar,
  Badge,
} from '@mui/material';
import {
  Settings,
  Save,
  Restore,
  ExpandMore,
  Notifications,
  Security,
  Storage,
  Print,
  Email,
  Backup,
  CloudSync,
  DeviceHub,
  Schedule,
  Palette,
  Language,
  Add,
  Edit,
  Delete,
  Check,
  Close,
  PersonAdd,
  VpnKey,
  Visibility,
  VisibilityOff,
  QrCode,
  Scanner,
  Receipt,
  LocationOn,
  Category,
  Business,
  AdminPanelSettings,
  GroupWork,
  Assessment,
  Timeline,
  AccountTree,
} from '@mui/icons-material';

const warehouseLocations = [
  { id: 'WH001', name: 'Main Warehouse', address: 'Industrial Area, Chennai', capacity: '10000 sq ft', status: 'Active' },
  { id: 'WH002', name: 'Store A1', address: 'T. Nagar, Chennai', capacity: '2000 sq ft', status: 'Active' },
  { id: 'WH003', name: 'Store B2', address: 'Pondy Bazaar, Chennai', capacity: '1500 sq ft', status: 'Active' },
];

const userRoles = [
  { id: 'admin', name: 'Administrator', permissions: ['all'], users: 2 },
  { id: 'manager', name: 'Warehouse Manager', permissions: ['view', 'edit', 'approve'], users: 5 },
  { id: 'operator', name: 'Warehouse Operator', permissions: ['view', 'edit'], users: 12 },
  { id: 'viewer', name: 'Read Only', permissions: ['view'], users: 8 },
];

const integrationServices = [
  { id: 'erp', name: 'ERP System', status: 'connected', lastSync: '2 mins ago', endpoint: 'https://erp.gpretail.com/api' },
  { id: 'pos', name: 'POS System', status: 'connected', lastSync: '5 mins ago', endpoint: 'https://pos.gpretail.com/api' },
  { id: 'ecommerce', name: 'E-commerce Platform', status: 'disconnected', lastSync: '2 hours ago', endpoint: 'https://shop.gpretail.com/api' },
  { id: 'accounting', name: 'Accounting Software', status: 'connected', lastSync: '10 mins ago', endpoint: 'https://accounts.gpretail.com/api' },
];

export function WarehouseSettings() {
  const [tabValue, setTabValue] = useState(0);
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [showBackupDialog, setShowBackupDialog] = useState(false);
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showLocationDialog, setShowLocationDialog] = useState(false);
  
  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    warehouseName: 'GpRetail Warehouse',
    companyCode: 'GPR001',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    language: 'en',
    dateFormat: 'DD/MM/YYYY',
    numberFormat: 'Indian',
    fiscalYearStart: 'April',
  });

  // Inventory Settings
  const [inventorySettings, setInventorySettings] = useState({
    autoStockAdjustment: true,
    lowStockThreshold: 10,
    criticalStockThreshold: 5,
    enableNegativeStock: false,
    stockValuationMethod: 'FIFO',
    enableLotTracking: true,
    enableSerialTracking: false,
    autoGenerateItemCodes: true,
    itemCodePrefix: 'ITM',
    itemCodeLength: 6,
  });

  // Workflow Settings
  const [workflowSettings, setWorkflowSettings] = useState({
    requireApprovalForGRN: true,
    requireApprovalForStockTransfer: false,
    enableBarcodeScanning: true,
    enableRFIDTracking: false,
    autoConfirmReceipts: false,
    enableQualityCheck: true,
    enableExpiryTracking: true,
    alertDaysBeforeExpiry: 30,
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    desktopNotifications: true,
    lowStockAlerts: true,
    expiryAlerts: true,
    overdueOrderAlerts: true,
    systemMaintenanceAlerts: true,
    alertRecipients: ['admin@gpretail.com', 'warehouse@gpretail.com'],
  });

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    requireStrongPasswords: true,
    enableTwoFactor: false,
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    enableAuditLog: true,
    enableDataEncryption: true,
    allowRemoteAccess: true,
    ipWhitelist: [],
  });

  // Print Settings
  const [printSettings, setPrintSettings] = useState({
    defaultPrinter: 'HP LaserJet Pro',
    paperSize: 'A4',
    orientation: 'Portrait',
    enableAutoprint: false,
    printCopies: 1,
    labelPrinter: 'Zebra ZT230',
    receiptPrinter: 'Epson TM-T88V',
    enableThermalPrinting: true,
  });

  // Backup Settings
  const [backupSettings, setBackupSettings] = useState({
    enableAutoBackup: true,
    backupFrequency: 'daily',
    backupTime: '02:00',
    retentionPeriod: 30,
    cloudBackup: true,
    localBackup: true,
    backupLocation: '/backups/warehouse',
  });

  const handleSettingsChange = (category, field, value) => {
    setUnsavedChanges(true);
    switch (category) {
      case 'general':
        setGeneralSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'inventory':
        setInventorySettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'workflow':
        setWorkflowSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'notification':
        setNotificationSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'security':
        setSecuritySettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'print':
        setPrintSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'backup':
        setBackupSettings(prev => ({ ...prev, [field]: value }));
        break;
    }
  };

  const handleSaveSettings = () => {
    console.log('Saving all settings...');
    setUnsavedChanges(false);
    alert('All settings saved successfully!');
  };

  const handleResetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default values?')) {
      console.log('Resetting settings to defaults...');
      alert('Settings reset to default values!');
      setUnsavedChanges(false);
    }
  };

  const handleBackupNow = () => {
    console.log('Starting manual backup...');
    setShowBackupDialog(false);
    alert('Backup completed successfully!');
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: '#1976d2', mb: 3 }}>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Warehouse Settings & Configuration
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Manage system settings, preferences, and configurations
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            {unsavedChanges && (
              <Chip
                label="Unsaved Changes"
                color="warning"
                size="small"
                sx={{ mr: 2 }}
              />
            )}
            <Button
              variant="contained"
              startIcon={<Save />}
              onClick={handleSaveSettings}
              disabled={!unsavedChanges}
              sx={{ bgcolor: 'success.main', '&:hover': { bgcolor: 'success.dark' } }}
            >
              Save All
            </Button>
            <Button
              variant="outlined"
              startIcon={<Restore />}
              onClick={handleResetSettings}
              sx={{ color: 'white', borderColor: 'white' }}
            >
              Reset
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 3 }}>
        {/* Settings Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => setTabValue(newValue)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab icon={<Business />} label="General" />
            <Tab icon={<Storage />} label="Inventory" />
            <Tab icon={<AccountTree />} label="Workflow" />
            <Tab icon={<Notifications />} label="Notifications" />
            <Tab icon={<Security />} label="Security" />
            <Tab icon={<Print />} label="Printing" />
            <Tab icon={<Backup />} label="Backup" />
            <Tab icon={<DeviceHub />} label="Integrations" />
            <Tab icon={<GroupWork />} label="Users & Roles" />
            <Tab icon={<LocationOn />} label="Locations" />
          </Tabs>

          {/* General Settings */}
          <TabPanel value={tabValue} index={0}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Basic Information</Typography>
                    <Stack spacing={3}>
                      <TextField
                        fullWidth
                        label="Warehouse Name"
                        value={generalSettings.warehouseName}
                        onChange={(e) => handleSettingsChange('general', 'warehouseName', e.target.value)}
                      />
                      <TextField
                        fullWidth
                        label="Company Code"
                        value={generalSettings.companyCode}
                        onChange={(e) => handleSettingsChange('general', 'companyCode', e.target.value)}
                      />
                      <FormControl fullWidth>
                        <InputLabel>Timezone</InputLabel>
                        <Select
                          value={generalSettings.timezone}
                          label="Timezone"
                          onChange={(e) => handleSettingsChange('general', 'timezone', e.target.value)}
                        >
                          <MenuItem value="Asia/Kolkata">Asia/Kolkata (IST)</MenuItem>
                          <MenuItem value="Asia/Dubai">Asia/Dubai (GST)</MenuItem>
                          <MenuItem value="Europe/London">Europe/London (GMT)</MenuItem>
                          <MenuItem value="America/New_York">America/New_York (EST)</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl fullWidth>
                        <InputLabel>Currency</InputLabel>
                        <Select
                          value={generalSettings.currency}
                          label="Currency"
                          onChange={(e) => handleSettingsChange('general', 'currency', e.target.value)}
                        >
                          <MenuItem value="INR">Indian Rupee (₹)</MenuItem>
                          <MenuItem value="USD">US Dollar ($)</MenuItem>
                          <MenuItem value="EUR">Euro (€)</MenuItem>
                          <MenuItem value="GBP">British Pound (£)</MenuItem>
                        </Select>
                      </FormControl>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Regional Settings</Typography>
                    <Stack spacing={3}>
                      <FormControl fullWidth>
                        <InputLabel>Language</InputLabel>
                        <Select
                          value={generalSettings.language}
                          label="Language"
                          onChange={(e) => handleSettingsChange('general', 'language', e.target.value)}
                        >
                          <MenuItem value="en">English</MenuItem>
                          <MenuItem value="hi">Hindi</MenuItem>
                          <MenuItem value="ta">Tamil</MenuItem>
                          <MenuItem value="te">Telugu</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl fullWidth>
                        <InputLabel>Date Format</InputLabel>
                        <Select
                          value={generalSettings.dateFormat}
                          label="Date Format"
                          onChange={(e) => handleSettingsChange('general', 'dateFormat', e.target.value)}
                        >
                          <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                          <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                          <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl fullWidth>
                        <InputLabel>Number Format</InputLabel>
                        <Select
                          value={generalSettings.numberFormat}
                          label="Number Format"
                          onChange={(e) => handleSettingsChange('general', 'numberFormat', e.target.value)}
                        >
                          <MenuItem value="Indian">Indian (1,23,456.78)</MenuItem>
                          <MenuItem value="International">International (123,456.78)</MenuItem>
                          <MenuItem value="European">European (123.456,78)</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl fullWidth>
                        <InputLabel>Fiscal Year Start</InputLabel>
                        <Select
                          value={generalSettings.fiscalYearStart}
                          label="Fiscal Year Start"
                          onChange={(e) => handleSettingsChange('general', 'fiscalYearStart', e.target.value)}
                        >
                          <MenuItem value="January">January</MenuItem>
                          <MenuItem value="April">April</MenuItem>
                          <MenuItem value="July">July</MenuItem>
                          <MenuItem value="October">October</MenuItem>
                        </Select>
                      </FormControl>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Inventory Settings */}
          <TabPanel value={tabValue} index={1}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Stock Management</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={inventorySettings.autoStockAdjustment}
                            onChange={(e) => handleSettingsChange('inventory', 'autoStockAdjustment', e.target.checked)}
                          />
                        }
                        label="Auto Stock Adjustment"
                      />
                      <Box>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          Low Stock Threshold: {inventorySettings.lowStockThreshold}
                        </Typography>
                        <Slider
                          value={inventorySettings.lowStockThreshold}
                          onChange={(e, value) => handleSettingsChange('inventory', 'lowStockThreshold', value)}
                          min={1}
                          max={100}
                          marks={[
                            { value: 1, label: '1' },
                            { value: 50, label: '50' },
                            { value: 100, label: '100' },
                          ]}
                        />
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          Critical Stock Threshold: {inventorySettings.criticalStockThreshold}
                        </Typography>
                        <Slider
                          value={inventorySettings.criticalStockThreshold}
                          onChange={(e, value) => handleSettingsChange('inventory', 'criticalStockThreshold', value)}
                          min={1}
                          max={50}
                          marks={[
                            { value: 1, label: '1' },
                            { value: 25, label: '25' },
                            { value: 50, label: '50' },
                          ]}
                        />
                      </Box>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={inventorySettings.enableNegativeStock}
                            onChange={(e) => handleSettingsChange('inventory', 'enableNegativeStock', e.target.checked)}
                          />
                        }
                        label="Allow Negative Stock"
                      />
                      <FormControl fullWidth>
                        <InputLabel>Stock Valuation Method</InputLabel>
                        <Select
                          value={inventorySettings.stockValuationMethod}
                          label="Stock Valuation Method"
                          onChange={(e) => handleSettingsChange('inventory', 'stockValuationMethod', e.target.value)}
                        >
                          <MenuItem value="FIFO">FIFO (First In, First Out)</MenuItem>
                          <MenuItem value="LIFO">LIFO (Last In, First Out)</MenuItem>
                          <MenuItem value="AVERAGE">Weighted Average</MenuItem>
                          <MenuItem value="STANDARD">Standard Cost</MenuItem>
                        </Select>
                      </FormControl>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Item Tracking</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={inventorySettings.enableLotTracking}
                            onChange={(e) => handleSettingsChange('inventory', 'enableLotTracking', e.target.checked)}
                          />
                        }
                        label="Enable Lot/Batch Tracking"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={inventorySettings.enableSerialTracking}
                            onChange={(e) => handleSettingsChange('inventory', 'enableSerialTracking', e.target.checked)}
                          />
                        }
                        label="Enable Serial Number Tracking"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={inventorySettings.autoGenerateItemCodes}
                            onChange={(e) => handleSettingsChange('inventory', 'autoGenerateItemCodes', e.target.checked)}
                          />
                        }
                        label="Auto Generate Item Codes"
                      />
                      <TextField
                        fullWidth
                        label="Item Code Prefix"
                        value={inventorySettings.itemCodePrefix}
                        onChange={(e) => handleSettingsChange('inventory', 'itemCodePrefix', e.target.value)}
                        disabled={!inventorySettings.autoGenerateItemCodes}
                      />
                      <TextField
                        fullWidth
                        type="number"
                        label="Item Code Length"
                        value={inventorySettings.itemCodeLength}
                        onChange={(e) => handleSettingsChange('inventory', 'itemCodeLength', parseInt(e.target.value))}
                        disabled={!inventorySettings.autoGenerateItemCodes}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Workflow Settings */}
          <TabPanel value={tabValue} index={2}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Approval Workflows</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={workflowSettings.requireApprovalForGRN}
                            onChange={(e) => handleSettingsChange('workflow', 'requireApprovalForGRN', e.target.checked)}
                          />
                        }
                        label="Require Approval for GRN"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={workflowSettings.requireApprovalForStockTransfer}
                            onChange={(e) => handleSettingsChange('workflow', 'requireApprovalForStockTransfer', e.target.checked)}
                          />
                        }
                        label="Require Approval for Stock Transfer"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={workflowSettings.autoConfirmReceipts}
                            onChange={(e) => handleSettingsChange('workflow', 'autoConfirmReceipts', e.target.checked)}
                          />
                        }
                        label="Auto Confirm Receipts"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={workflowSettings.enableQualityCheck}
                            onChange={(e) => handleSettingsChange('workflow', 'enableQualityCheck', e.target.checked)}
                          />
                        }
                        label="Enable Quality Check Process"
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Tracking Technologies</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={workflowSettings.enableBarcodeScanning}
                            onChange={(e) => handleSettingsChange('workflow', 'enableBarcodeScanning', e.target.checked)}
                          />
                        }
                        label="Enable Barcode Scanning"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={workflowSettings.enableRFIDTracking}
                            onChange={(e) => handleSettingsChange('workflow', 'enableRFIDTracking', e.target.checked)}
                          />
                        }
                        label="Enable RFID Tracking"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={workflowSettings.enableExpiryTracking}
                            onChange={(e) => handleSettingsChange('workflow', 'enableExpiryTracking', e.target.checked)}
                          />
                        }
                        label="Enable Expiry Date Tracking"
                      />
                      <TextField
                        fullWidth
                        type="number"
                        label="Alert Days Before Expiry"
                        value={workflowSettings.alertDaysBeforeExpiry}
                        onChange={(e) => handleSettingsChange('workflow', 'alertDaysBeforeExpiry', parseInt(e.target.value))}
                        disabled={!workflowSettings.enableExpiryTracking}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Notification Settings */}
          <TabPanel value={tabValue} index={3}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3 }}>Notification Preferences</Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" sx={{ mb: 2 }}>Notification Channels</Typography>
                    <Stack spacing={2}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notificationSettings.emailNotifications}
                            onChange={(e) => handleSettingsChange('notification', 'emailNotifications', e.target.checked)}
                          />
                        }
                        label="Email Notifications"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notificationSettings.smsNotifications}
                            onChange={(e) => handleSettingsChange('notification', 'smsNotifications', e.target.checked)}
                          />
                        }
                        label="SMS Notifications"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notificationSettings.desktopNotifications}
                            onChange={(e) => handleSettingsChange('notification', 'desktopNotifications', e.target.checked)}
                          />
                        }
                        label="Desktop Notifications"
                      />
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" sx={{ mb: 2 }}>Alert Types</Typography>
                    <Stack spacing={2}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notificationSettings.lowStockAlerts}
                            onChange={(e) => handleSettingsChange('notification', 'lowStockAlerts', e.target.checked)}
                          />
                        }
                        label="Low Stock Alerts"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notificationSettings.expiryAlerts}
                            onChange={(e) => handleSettingsChange('notification', 'expiryAlerts', e.target.checked)}
                          />
                        }
                        label="Expiry Date Alerts"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notificationSettings.overdueOrderAlerts}
                            onChange={(e) => handleSettingsChange('notification', 'overdueOrderAlerts', e.target.checked)}
                          />
                        }
                        label="Overdue Order Alerts"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={notificationSettings.systemMaintenanceAlerts}
                            onChange={(e) => handleSettingsChange('notification', 'systemMaintenanceAlerts', e.target.checked)}
                          />
                        }
                        label="System Maintenance Alerts"
                      />
                    </Stack>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Alert Recipients (Email Addresses)"
                      value={notificationSettings.alertRecipients.join(', ')}
                      onChange={(e) => handleSettingsChange('notification', 'alertRecipients', e.target.value.split(', '))}
                      helperText="Separate multiple email addresses with commas"
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </TabPanel>

          {/* Security Settings */}
          <TabPanel value={tabValue} index={4}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Authentication & Access</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={securitySettings.requireStrongPasswords}
                            onChange={(e) => handleSettingsChange('security', 'requireStrongPasswords', e.target.checked)}
                          />
                        }
                        label="Require Strong Passwords"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={securitySettings.enableTwoFactor}
                            onChange={(e) => handleSettingsChange('security', 'enableTwoFactor', e.target.checked)}
                          />
                        }
                        label="Enable Two-Factor Authentication"
                      />
                      <TextField
                        fullWidth
                        type="number"
                        label="Session Timeout (minutes)"
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => handleSettingsChange('security', 'sessionTimeout', parseInt(e.target.value))}
                      />
                      <TextField
                        fullWidth
                        type="number"
                        label="Max Login Attempts"
                        value={securitySettings.maxLoginAttempts}
                        onChange={(e) => handleSettingsChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Data Protection</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={securitySettings.enableAuditLog}
                            onChange={(e) => handleSettingsChange('security', 'enableAuditLog', e.target.checked)}
                          />
                        }
                        label="Enable Audit Logging"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={securitySettings.enableDataEncryption}
                            onChange={(e) => handleSettingsChange('security', 'enableDataEncryption', e.target.checked)}
                          />
                        }
                        label="Enable Data Encryption"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={securitySettings.allowRemoteAccess}
                            onChange={(e) => handleSettingsChange('security', 'allowRemoteAccess', e.target.checked)}
                          />
                        }
                        label="Allow Remote Access"
                      />
                      <TextField
                        fullWidth
                        label="IP Whitelist (comma-separated)"
                        value={securitySettings.ipWhitelist.join(', ')}
                        onChange={(e) => handleSettingsChange('security', 'ipWhitelist', e.target.value.split(', ').filter(ip => ip.trim()))}
                        helperText="Leave empty to allow all IPs"
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Print Settings */}
          <TabPanel value={tabValue} index={5}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Default Print Settings</Typography>
                    <Stack spacing={3}>
                      <TextField
                        fullWidth
                        label="Default Printer"
                        value={printSettings.defaultPrinter}
                        onChange={(e) => handleSettingsChange('print', 'defaultPrinter', e.target.value)}
                      />
                      <FormControl fullWidth>
                        <InputLabel>Paper Size</InputLabel>
                        <Select
                          value={printSettings.paperSize}
                          label="Paper Size"
                          onChange={(e) => handleSettingsChange('print', 'paperSize', e.target.value)}
                        >
                          <MenuItem value="A4">A4</MenuItem>
                          <MenuItem value="A3">A3</MenuItem>
                          <MenuItem value="Letter">Letter</MenuItem>
                          <MenuItem value="Legal">Legal</MenuItem>
                          <MenuItem value="4x6">4x6 inch</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl fullWidth>
                        <InputLabel>Orientation</InputLabel>
                        <Select
                          value={printSettings.orientation}
                          label="Orientation"
                          onChange={(e) => handleSettingsChange('print', 'orientation', e.target.value)}
                        >
                          <MenuItem value="Portrait">Portrait</MenuItem>
                          <MenuItem value="Landscape">Landscape</MenuItem>
                        </Select>
                      </FormControl>
                      <TextField
                        fullWidth
                        type="number"
                        label="Default Print Copies"
                        value={printSettings.printCopies}
                        onChange={(e) => handleSettingsChange('print', 'printCopies', parseInt(e.target.value))}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Specialized Printers</Typography>
                    <Stack spacing={3}>
                      <TextField
                        fullWidth
                        label="Label Printer"
                        value={printSettings.labelPrinter}
                        onChange={(e) => handleSettingsChange('print', 'labelPrinter', e.target.value)}
                      />
                      <TextField
                        fullWidth
                        label="Receipt Printer"
                        value={printSettings.receiptPrinter}
                        onChange={(e) => handleSettingsChange('print', 'receiptPrinter', e.target.value)}
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={printSettings.enableAutoprint}
                            onChange={(e) => handleSettingsChange('print', 'enableAutoprint', e.target.checked)}
                          />
                        }
                        label="Enable Auto-print"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={printSettings.enableThermalPrinting}
                            onChange={(e) => handleSettingsChange('print', 'enableThermalPrinting', e.target.checked)}
                          />
                        }
                        label="Enable Thermal Printing"
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Backup Settings */}
          <TabPanel value={tabValue} index={6}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Automatic Backup</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={backupSettings.enableAutoBackup}
                            onChange={(e) => handleSettingsChange('backup', 'enableAutoBackup', e.target.checked)}
                          />
                        }
                        label="Enable Automatic Backup"
                      />
                      <FormControl fullWidth disabled={!backupSettings.enableAutoBackup}>
                        <InputLabel>Backup Frequency</InputLabel>
                        <Select
                          value={backupSettings.backupFrequency}
                          label="Backup Frequency"
                          onChange={(e) => handleSettingsChange('backup', 'backupFrequency', e.target.value)}
                        >
                          <MenuItem value="hourly">Every Hour</MenuItem>
                          <MenuItem value="daily">Daily</MenuItem>
                          <MenuItem value="weekly">Weekly</MenuItem>
                          <MenuItem value="monthly">Monthly</MenuItem>
                        </Select>
                      </FormControl>
                      <TextField
                        fullWidth
                        type="time"
                        label="Backup Time"
                        value={backupSettings.backupTime}
                        onChange={(e) => handleSettingsChange('backup', 'backupTime', e.target.value)}
                        disabled={!backupSettings.enableAutoBackup}
                        InputLabelProps={{ shrink: true }}
                      />
                      <TextField
                        fullWidth
                        type="number"
                        label="Retention Period (days)"
                        value={backupSettings.retentionPeriod}
                        onChange={(e) => handleSettingsChange('backup', 'retentionPeriod', parseInt(e.target.value))}
                        disabled={!backupSettings.enableAutoBackup}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>Backup Locations</Typography>
                    <Stack spacing={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={backupSettings.cloudBackup}
                            onChange={(e) => handleSettingsChange('backup', 'cloudBackup', e.target.checked)}
                          />
                        }
                        label="Enable Cloud Backup"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={backupSettings.localBackup}
                            onChange={(e) => handleSettingsChange('backup', 'localBackup', e.target.checked)}
                          />
                        }
                        label="Enable Local Backup"
                      />
                      <TextField
                        fullWidth
                        label="Local Backup Location"
                        value={backupSettings.backupLocation}
                        onChange={(e) => handleSettingsChange('backup', 'backupLocation', e.target.value)}
                        disabled={!backupSettings.localBackup}
                      />
                      <Button
                        variant="contained"
                        startIcon={<Backup />}
                        onClick={() => setShowBackupDialog(true)}
                        fullWidth
                      >
                        Start Manual Backup
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Integrations */}
          <TabPanel value={tabValue} index={7}>
            <Typography variant="h6" sx={{ mb: 3 }}>System Integrations</Typography>
            <Grid container spacing={3}>
              {integrationServices.map((service) => (
                <Grid item xs={12} md={6} key={service.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6">{service.name}</Typography>
                        <Chip
                          label={service.status}
                          color={service.status === 'connected' ? 'success' : 'error'}
                          size="small"
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Endpoint: {service.endpoint}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Last Sync: {service.lastSync}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        <Button
                          size="small"
                          variant={service.status === 'connected' ? 'outlined' : 'contained'}
                          color={service.status === 'connected' ? 'error' : 'primary'}
                        >
                          {service.status === 'connected' ? 'Disconnect' : 'Connect'}
                        </Button>
                        <Button size="small" variant="outlined">
                          Configure
                        </Button>
                        <Button size="small" variant="outlined">
                          Test
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </TabPanel>

          {/* Users & Roles */}
          <TabPanel value={tabValue} index={8}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6">User Management</Typography>
              <Button
                variant="contained"
                startIcon={<PersonAdd />}
                onClick={() => setShowUserDialog(true)}
              >
                Add User
              </Button>
            </Box>
            <Grid container spacing={3}>
              {userRoles.map((role) => (
                <Grid item xs={12} md={6} key={role.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6">{role.name}</Typography>
                        <Badge badgeContent={role.users} color="primary">
                          <GroupWork />
                        </Badge>
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Permissions: {role.permissions.join(', ')}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        <Button size="small" variant="outlined" startIcon={<Edit />}>
                          Edit Role
                        </Button>
                        <Button size="small" variant="outlined" startIcon={<GroupWork />}>
                          Manage Users
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </TabPanel>

          {/* Locations */}
          <TabPanel value={tabValue} index={9}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6">Warehouse Locations</Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setShowLocationDialog(true)}
              >
                Add Location
              </Button>
            </Box>
            <Grid container spacing={3}>
              {warehouseLocations.map((location) => (
                <Grid item xs={12} md={6} lg={4} key={location.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6">{location.name}</Typography>
                        <Chip
                          label={location.status}
                          color={location.status === 'Active' ? 'success' : 'default'}
                          size="small"
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        ID: {location.id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Address: {location.address}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Capacity: {location.capacity}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        <Button size="small" variant="outlined" startIcon={<Edit />}>
                          Edit
                        </Button>
                        <Button size="small" variant="outlined" startIcon={<Assessment />}>
                          View Details
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </TabPanel>
        </Paper>
      </Box>

      {/* Backup Dialog */}
      <Dialog open={showBackupDialog} onClose={() => setShowBackupDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Manual Backup</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            This will create a complete backup of your warehouse data including:
          </Typography>
          <List dense>
            <ListItem>
              <ListItemText primary="Inventory data" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Transaction history" />
            </ListItem>
            <ListItem>
              <ListItemText primary="User accounts and permissions" />
            </ListItem>
            <ListItem>
              <ListItemText primary="System settings" />
            </ListItem>
          </List>
          <Alert severity="info" sx={{ mt: 2 }}>
            The backup process may take several minutes depending on data size.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowBackupDialog(false)}>Cancel</Button>
          <Button onClick={handleBackupNow} variant="contained">
            Start Backup
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}