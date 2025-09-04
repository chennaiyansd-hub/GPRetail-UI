import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Switch,
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Paper,
  Divider,
  Chip,
  Avatar,
  IconButton,
  Tab,
  Tabs,
  Slider,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction
} from '@mui/material';
import {
  PersonOutline,
  Palette,
  ViewModule,
  Notifications,
  Language,
  Security,
  Dashboard,
  Save,
  Refresh,
  Upload,
  Edit,
  Visibility,
  VisibilityOff,
  ArrowBack,
  Settings,
  Tune,
  Speed,
  Storage,
  Timeline,
  AutoFixHigh
} from '@mui/icons-material';

export function WarehousePersonalization({ onBack }) {
  const [activeTab, setActiveTab] = useState(0);
  const [settings, setSettings] = useState({
    // User Profile
    firstName: 'Raj',
    lastName: 'Kumar',
    email: 'raj.kumar@gpretail.com',
    phone: '+91 98765 43210',
    department: 'Warehouse Operations',
    role: 'Warehouse Manager',
    profileImage: '',
    
    // Display Preferences
    theme: 'light',
    colorScheme: 'blue',
    dashboardLayout: 'grid',
    itemsPerPage: 25,
    dateFormat: 'DD/MM/YYYY',
    numberFormat: 'indian',
    currency: 'INR',
    
    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    stockAlerts: true,
    lowStockThreshold: 10,
    expiryAlerts: true,
    expiryDays: 30,
    
    // Workflow Preferences
    autoSave: true,
    confirmDeletes: true,
    quickActions: true,
    shortcuts: true,
    defaultWarehouse: 'WH001',
    defaultLocation: 'A1-B2',
    
    // Privacy & Security
    twoFactorAuth: false,
    sessionTimeout: 60,
    dataExport: false,
    activityLog: true,
    
    // Performance
    animationsEnabled: true,
    autoRefresh: true,
    refreshInterval: 30,
    cacheData: true
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = () => {
    // Save settings logic here
    console.log('Saving settings:', settings);
  };

  const handleResetSettings = () => {
    // Reset to defaults
    console.log('Resetting settings to defaults');
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index} style={{ paddingTop: 24 }}>
      {value === index && children}
    </div>
  );

  const UserProfileTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Card sx={{ textAlign: 'center', p: 3 }}>
          <Avatar
            sx={{
              width: 120,
              height: 120,
              mx: 'auto',
              mb: 2,
              background: 'linear-gradient(135deg, #e84393 0%, #fd79a8 100%)'
            }}
          >
            <PersonOutline sx={{ fontSize: 60 }} />
          </Avatar>
          <Button variant="outlined" startIcon={<Upload />} sx={{ mb: 2 }}>
            Upload Photo
          </Button>
          <Typography variant="body2" color="text.secondary">
            JPG, PNG up to 2MB
          </Typography>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={8}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <PersonOutline color="primary" />
            Personal Information
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="First Name"
                value={settings.firstName}
                onChange={(e) => handleSettingChange('firstName', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={settings.lastName}
                onChange={(e) => handleSettingChange('lastName', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={settings.email}
                onChange={(e) => handleSettingChange('email', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone"
                value={settings.phone}
                onChange={(e) => handleSettingChange('phone', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <FormLabel>Department</FormLabel>
                <Select
                  value={settings.department}
                  onChange={(e) => handleSettingChange('department', e.target.value)}
                >
                  <MenuItem value="Warehouse Operations">Warehouse Operations</MenuItem>
                  <MenuItem value="Inventory Management">Inventory Management</MenuItem>
                  <MenuItem value="Logistics">Logistics</MenuItem>
                  <MenuItem value="Quality Control">Quality Control</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <FormLabel>Role</FormLabel>
                <Select
                  value={settings.role}
                  onChange={(e) => handleSettingChange('role', e.target.value)}
                >
                  <MenuItem value="Warehouse Manager">Warehouse Manager</MenuItem>
                  <MenuItem value="Supervisor">Supervisor</MenuItem>
                  <MenuItem value="Operator">Operator</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Card>
      </Grid>
    </Grid>
  );

  const DisplayPreferencesTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Palette color="primary" />
            Appearance
          </Typography>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <FormLabel>Theme</FormLabel>
            <Select
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
            >
              <MenuItem value="light">Light</MenuItem>
              <MenuItem value="dark">Dark</MenuItem>
              <MenuItem value="auto">Auto (System)</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <FormLabel>Color Scheme</FormLabel>
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              {[
                { value: 'blue', color: '#42a5f5' },
                { value: 'green', color: '#66bb6a' },
                { value: 'purple', color: '#ab47bc' },
                { value: 'orange', color: '#ff9800' }
              ].map((color) => (
                <Box
                  key={color.value}
                  onClick={() => handleSettingChange('colorScheme', color.value)}
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    backgroundColor: color.color,
                    cursor: 'pointer',
                    border: settings.colorScheme === color.value ? '3px solid #333' : '1px solid #ddd'
                  }}
                />
              ))}
            </Box>
          </FormControl>
          
          <FormControl fullWidth>
            <FormLabel>Dashboard Layout</FormLabel>
            <Select
              value={settings.dashboardLayout}
              onChange={(e) => handleSettingChange('dashboardLayout', e.target.value)}
            >
              <MenuItem value="grid">Grid View</MenuItem>
              <MenuItem value="list">List View</MenuItem>
              <MenuItem value="cards">Card View</MenuItem>
              <MenuItem value="compact">Compact View</MenuItem>
            </Select>
          </FormControl>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Language color="primary" />
            Regional Settings
          </Typography>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <FormLabel>Date Format</FormLabel>
            <Select
              value={settings.dateFormat}
              onChange={(e) => handleSettingChange('dateFormat', e.target.value)}
            >
              <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
              <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
              <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <FormLabel>Number Format</FormLabel>
            <Select
              value={settings.numberFormat}
              onChange={(e) => handleSettingChange('numberFormat', e.target.value)}
            >
              <MenuItem value="indian">Indian (1,23,456.78)</MenuItem>
              <MenuItem value="international">International (123,456.78)</MenuItem>
              <MenuItem value="european">European (123.456,78)</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <FormLabel>Currency</FormLabel>
            <Select
              value={settings.currency}
              onChange={(e) => handleSettingChange('currency', e.target.value)}
            >
              <MenuItem value="INR">₹ Indian Rupee</MenuItem>
              <MenuItem value="USD">$ US Dollar</MenuItem>
              <MenuItem value="EUR">€ Euro</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl fullWidth>
            <FormLabel>Items Per Page</FormLabel>
            <Select
              value={settings.itemsPerPage}
              onChange={(e) => handleSettingChange('itemsPerPage', e.target.value)}
            >
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={25}>25</MenuItem>
              <MenuItem value={50}>50</MenuItem>
              <MenuItem value={100}>100</MenuItem>
            </Select>
          </FormControl>
        </Card>
      </Grid>
    </Grid>
  );

  const NotificationsTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Notifications color="primary" />
            Notification Channels
          </Typography>
          
          <FormGroup>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.emailNotifications}
                  onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                />
              }
              label="Email Notifications"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.smsNotifications}
                  onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                />
              }
              label="SMS Notifications"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.pushNotifications}
                  onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                />
              }
              label="Push Notifications"
            />
          </FormGroup>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Timeline color="primary" />
            Alert Settings
          </Typography>
          
          <FormGroup sx={{ mb: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.stockAlerts}
                  onChange={(e) => handleSettingChange('stockAlerts', e.target.checked)}
                />
              }
              label="Stock Level Alerts"
            />
          </FormGroup>
          
          <TextField
            fullWidth
            label="Low Stock Threshold"
            type="number"
            value={settings.lowStockThreshold}
            onChange={(e) => handleSettingChange('lowStockThreshold', parseInt(e.target.value))}
            sx={{ mb: 2 }}
            disabled={!settings.stockAlerts}
          />
          
          <FormGroup sx={{ mb: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.expiryAlerts}
                  onChange={(e) => handleSettingChange('expiryAlerts', e.target.checked)}
                />
              }
              label="Expiry Alerts"
            />
          </FormGroup>
          
          <TextField
            fullWidth
            label="Alert Days Before Expiry"
            type="number"
            value={settings.expiryDays}
            onChange={(e) => handleSettingChange('expiryDays', parseInt(e.target.value))}
            disabled={!settings.expiryAlerts}
          />
        </Card>
      </Grid>
    </Grid>
  );

  const WorkflowTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoFixHigh color="primary" />
            Automation
          </Typography>
          
          <FormGroup>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.autoSave}
                  onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
                />
              }
              label="Auto-save Forms"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.confirmDeletes}
                  onChange={(e) => handleSettingChange('confirmDeletes', e.target.checked)}
                />
              }
              label="Confirm Delete Actions"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.quickActions}
                  onChange={(e) => handleSettingChange('quickActions', e.target.checked)}
                />
              }
              label="Quick Action Buttons"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.shortcuts}
                  onChange={(e) => handleSettingChange('shortcuts', e.target.checked)}
                />
              }
              label="Keyboard Shortcuts"
            />
          </FormGroup>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Storage color="primary" />
            Default Values
          </Typography>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <FormLabel>Default Warehouse</FormLabel>
            <Select
              value={settings.defaultWarehouse}
              onChange={(e) => handleSettingChange('defaultWarehouse', e.target.value)}
            >
              <MenuItem value="WH001">Main Warehouse (WH001)</MenuItem>
              <MenuItem value="WH002">Secondary Warehouse (WH002)</MenuItem>
              <MenuItem value="WH003">Transit Warehouse (WH003)</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl fullWidth>
            <FormLabel>Default Location</FormLabel>
            <Select
              value={settings.defaultLocation}
              onChange={(e) => handleSettingChange('defaultLocation', e.target.value)}
            >
              <MenuItem value="A1-B2">Section A1-B2</MenuItem>
              <MenuItem value="A2-B1">Section A2-B1</MenuItem>
              <MenuItem value="B1-C3">Section B1-C3</MenuItem>
              <MenuItem value="C1-D2">Section C1-D2</MenuItem>
            </Select>
          </FormControl>
        </Card>
      </Grid>
    </Grid>
  );

  const SecurityTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Security color="primary" />
            Security Settings
          </Typography>
          
          <FormGroup sx={{ mb: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.twoFactorAuth}
                  onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                />
              }
              label="Two-Factor Authentication"
            />
          </FormGroup>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <FormLabel>Session Timeout (minutes)</FormLabel>
            <Select
              value={settings.sessionTimeout}
              onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
            >
              <MenuItem value={15}>15 minutes</MenuItem>
              <MenuItem value={30}>30 minutes</MenuItem>
              <MenuItem value={60}>1 hour</MenuItem>
              <MenuItem value={120}>2 hours</MenuItem>
              <MenuItem value={0}>Never</MenuItem>
            </Select>
          </FormControl>
          
          <Button variant="outlined" fullWidth sx={{ mb: 1 }}>
            Change Password
          </Button>
          <Button variant="outlined" fullWidth>
            Download Login History
          </Button>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Visibility color="primary" />
            Privacy Settings
          </Typography>
          
          <FormGroup>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.dataExport}
                  onChange={(e) => handleSettingChange('dataExport', e.target.checked)}
                />
              }
              label="Allow Data Export"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.activityLog}
                  onChange={(e) => handleSettingChange('activityLog', e.target.checked)}
                />
              }
              label="Activity Logging"
            />
          </FormGroup>
          
          <Alert severity="info" sx={{ mt: 2 }}>
            Your data is encrypted and stored securely. We comply with all applicable data protection regulations.
          </Alert>
        </Card>
      </Grid>
    </Grid>
  );

  const PerformanceTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Speed color="primary" />
            Performance Settings
          </Typography>
          
          <FormGroup sx={{ mb: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.animationsEnabled}
                  onChange={(e) => handleSettingChange('animationsEnabled', e.target.checked)}
                />
              }
              label="Enable Animations"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.autoRefresh}
                  onChange={(e) => handleSettingChange('autoRefresh', e.target.checked)}
                />
              }
              label="Auto-refresh Data"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={settings.cacheData}
                  onChange={(e) => handleSettingChange('cacheData', e.target.checked)}
                />
              }
              label="Cache Data Locally"
            />
          </FormGroup>
          
          <Typography gutterBottom>Auto-refresh Interval</Typography>
          <Slider
            value={settings.refreshInterval}
            onChange={(e, value) => handleSettingChange('refreshInterval', value)}
            min={10}
            max={300}
            step={10}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => `${value}s`}
            disabled={!settings.autoRefresh}
          />
        </Card>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>
            System Information
          </Typography>
          
          <List dense>
            <ListItem>
              <ListItemText 
                primary="Browser" 
                secondary="Chrome 91.0.4472.124" 
              />
            </ListItem>
            <ListItem>
              <ListItemText 
                primary="OS" 
                secondary="Windows 10 Pro" 
              />
            </ListItem>
            <ListItem>
              <ListItemText 
                primary="Screen Resolution" 
                secondary="1920 x 1080" 
              />
            </ListItem>
            <ListItem>
              <ListItemText 
                primary="Connection" 
                secondary="High Speed (50 Mbps)" 
              />
            </ListItem>
          </List>
          
          <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
            Run System Diagnostics
          </Button>
        </Card>
      </Grid>
    </Grid>
  );

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Paper sx={{ 
        backgroundColor: '#ffffff',
        borderRadius: 0,
        boxShadow: 'none',
        borderBottom: '1px solid #e0e0e0',
        px: 3,
        py: 2
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={onBack} size="small">
              <ArrowBack />
            </IconButton>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#2c2c2c' }}>
                Warehouse Personalization
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Customize your warehouse experience and preferences
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={handleResetSettings}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              startIcon={<Save />}
              onClick={handleSaveSettings}
            >
              Save Settings
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Content */}
      <Box sx={{ flex: 1, overflow: 'auto', p: 3, backgroundColor: '#f8f9fa' }}>
        <Paper sx={{ mb: 3 }}>
          <Tabs 
            value={activeTab} 
            onChange={(e, value) => setActiveTab(value)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label="User Profile" icon={<PersonOutline />} />
            <Tab label="Display" icon={<Palette />} />
            <Tab label="Notifications" icon={<Notifications />} />
            <Tab label="Workflow" icon={<Tune />} />
            <Tab label="Security" icon={<Security />} />
            <Tab label="Performance" icon={<Speed />} />
          </Tabs>
        </Paper>

        <TabPanel value={activeTab} index={0}>
          <UserProfileTab />
        </TabPanel>
        <TabPanel value={activeTab} index={1}>
          <DisplayPreferencesTab />
        </TabPanel>
        <TabPanel value={activeTab} index={2}>
          <NotificationsTab />
        </TabPanel>
        <TabPanel value={activeTab} index={3}>
          <WorkflowTab />
        </TabPanel>
        <TabPanel value={activeTab} index={4}>
          <SecurityTab />
        </TabPanel>
        <TabPanel value={activeTab} index={5}>
          <PerformanceTab />
        </TabPanel>
      </Box>
    </Box>
  );
}