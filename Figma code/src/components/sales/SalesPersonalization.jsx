import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Switch,
  FormControlLabel,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Alert,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Paper,
  Chip,
  Slider,
  Avatar,
  Stack,
} from '@mui/material';
import {
  Save as SaveIcon,
  Restore as RestoreIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  DragIndicator as DragIcon,
  Palette as PaletteIcon,
  Dashboard as DashboardIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';

export function SalesPersonalization() {
  const [activeTab, setActiveTab] = useState(0);
  const [preferences, setPreferences] = useState({
    // Dashboard Preferences
    showQuickStats: true,
    showSalesTrend: true,
    showTopProducts: true,
    showRecentOrders: true,
    showTargetProgress: true,
    dashboardRefreshInterval: 30,
    
    // Display Preferences
    recordsPerPage: 25,
    dateFormat: 'DD/MM/YYYY',
    numberFormat: 'Indian',
    currencyDisplay: 'symbol',
    theme: 'light',
    compactMode: false,
    
    // Notification Preferences
    emailOnNewOrder: true,
    emailOnQuoteExpiry: true,
    emailOnTargetAchievement: true,
    desktopNotifications: true,
    soundNotifications: false,
    
    // Workflow Preferences
    autoSaveInterval: 2,
    requireApprovalForDiscounts: true,
    defaultPaymentTerms: 'Net 30',
    autoGenerateOrderNumbers: true,
    showAdvancedFeatures: true,
  });

  const [dashboardWidgets, setDashboardWidgets] = useState([
    { id: 'sales-stats', name: 'Sales Statistics', enabled: true, order: 1 },
    { id: 'sales-trend', name: 'Sales Trend Chart', enabled: true, order: 2 },
    { id: 'top-customers', name: 'Top Customers', enabled: true, order: 3 },
    { id: 'recent-orders', name: 'Recent Orders', enabled: true, order: 4 },
    { id: 'target-progress', name: 'Target Progress', enabled: true, order: 5 },
    { id: 'product-performance', name: 'Product Performance', enabled: false, order: 6 },
    { id: 'sales-pipeline', name: 'Sales Pipeline', enabled: true, order: 7 },
    { id: 'quotation-status', name: 'Quotation Status', enabled: false, order: 8 },
  ]);

  const [quickActions, setQuickActions] = useState([
    { id: 'new-order', name: 'New Sales Order', enabled: true, icon: 'ShoppingCart' },
    { id: 'new-quote', name: 'New Quotation', enabled: true, icon: 'RequestQuote' },
    { id: 'new-invoice', name: 'New Invoice', enabled: true, icon: 'Receipt' },
    { id: 'new-customer', name: 'Add Customer', enabled: false, icon: 'PersonAdd' },
    { id: 'reports', name: 'Generate Reports', enabled: true, icon: 'Assessment' },
    { id: 'payments', name: 'Record Payment', enabled: true, icon: 'Payment' },
  ]);

  const handlePreferenceChange = (field, value) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  const handleWidgetToggle = (widgetId) => {
    setDashboardWidgets(prev => prev.map(widget => 
      widget.id === widgetId 
        ? { ...widget, enabled: !widget.enabled }
        : widget
    ));
  };

  const handleQuickActionToggle = (actionId) => {
    setQuickActions(prev => prev.map(action => 
      action.id === actionId 
        ? { ...action, enabled: !action.enabled }
        : action
    ));
  };

  const handleSavePersonalization = () => {
    console.log('Saving sales personalization:', { preferences, dashboardWidgets, quickActions });
    // Save to localStorage or API
    localStorage.setItem('salesPersonalization', JSON.stringify({
      preferences,
      dashboardWidgets,
      quickActions
    }));
  };

  const handleResetPersonalization = () => {
    // Reset to default values
    setPreferences({
      showQuickStats: true,
      showSalesTrend: true,
      showTopProducts: true,
      showRecentOrders: true,
      showTargetProgress: true,
      dashboardRefreshInterval: 30,
      recordsPerPage: 25,
      dateFormat: 'DD/MM/YYYY',
      numberFormat: 'Indian',
      currencyDisplay: 'symbol',
      theme: 'light',
      compactMode: false,
      emailOnNewOrder: true,
      emailOnQuoteExpiry: true,
      emailOnTargetAchievement: true,
      desktopNotifications: true,
      soundNotifications: false,
      autoSaveInterval: 2,
      requireApprovalForDiscounts: true,
      defaultPaymentTerms: 'Net 30',
      autoGenerateOrderNumbers: true,
      showAdvancedFeatures: true,
    });
  };

  const tabsData = [
    { label: 'Dashboard', value: 0 },
    { label: 'Display', value: 1 },
    { label: 'Notifications', value: 2 },
    { label: 'Workflow', value: 3 },
    { label: 'Quick Actions', value: 4 },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Dashboard Layout & Widgets
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Dashboard Refresh Settings
                  </Typography>
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Auto Refresh Interval</InputLabel>
                    <Select
                      value={preferences.dashboardRefreshInterval}
                      onChange={(e) => handlePreferenceChange('dashboardRefreshInterval', e.target.value)}
                    >
                      <MenuItem value={15}>15 seconds</MenuItem>
                      <MenuItem value={30}>30 seconds</MenuItem>
                      <MenuItem value={60}>1 minute</MenuItem>
                      <MenuItem value={300}>5 minutes</MenuItem>
                      <MenuItem value={0}>Manual only</MenuItem>
                    </Select>
                  </FormControl>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Widget Visibility
                  </Typography>
                  <List dense>
                    {dashboardWidgets.map((widget) => (
                      <ListItem key={widget.id}>
                        <ListItemText 
                          primary={widget.name}
                          secondary={`Order: ${widget.order}`}
                        />
                        <ListItemSecondaryAction>
                          <Switch
                            edge="end"
                            checked={widget.enabled}
                            onChange={() => handleWidgetToggle(widget.id)}
                          />
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Display Format
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel>Records Per Page</InputLabel>
                        <Select
                          value={preferences.recordsPerPage}
                          onChange={(e) => handlePreferenceChange('recordsPerPage', e.target.value)}
                        >
                          <MenuItem value={10}>10</MenuItem>
                          <MenuItem value={25}>25</MenuItem>
                          <MenuItem value={50}>50</MenuItem>
                          <MenuItem value={100}>100</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel>Date Format</InputLabel>
                        <Select
                          value={preferences.dateFormat}
                          onChange={(e) => handlePreferenceChange('dateFormat', e.target.value)}
                        >
                          <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                          <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                          <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                          <MenuItem value="DD-MMM-YYYY">DD-MMM-YYYY</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel>Number Format</InputLabel>
                        <Select
                          value={preferences.numberFormat}
                          onChange={(e) => handlePreferenceChange('numberFormat', e.target.value)}
                        >
                          <MenuItem value="Indian">Indian (1,23,456.78)</MenuItem>
                          <MenuItem value="International">International (123,456.78)</MenuItem>
                          <MenuItem value="European">European (123.456,78)</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Theme & Layout
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel>Theme</InputLabel>
                        <Select
                          value={preferences.theme}
                          onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                        >
                          <MenuItem value="light">Light</MenuItem>
                          <MenuItem value="dark">Dark</MenuItem>
                          <MenuItem value="auto">Auto (System)</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={preferences.compactMode}
                            onChange={(e) => handlePreferenceChange('compactMode', e.target.checked)}
                          />
                        }
                        label="Compact Mode (Smaller spacing)"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={preferences.showAdvancedFeatures}
                            onChange={(e) => handlePreferenceChange('showAdvancedFeatures', e.target.checked)}
                          />
                        }
                        label="Show Advanced Features"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Email Notifications
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText 
                        primary="New Order Created" 
                        secondary="Get notified when a new sales order is created"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          checked={preferences.emailOnNewOrder}
                          onChange={(e) => handlePreferenceChange('emailOnNewOrder', e.target.checked)}
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Quotation Expiry" 
                        secondary="Get notified when quotations are about to expire"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          checked={preferences.emailOnQuoteExpiry}
                          onChange={(e) => handlePreferenceChange('emailOnQuoteExpiry', e.target.checked)}
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Target Achievement" 
                        secondary="Get notified when sales targets are achieved"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          checked={preferences.emailOnTargetAchievement}
                          onChange={(e) => handlePreferenceChange('emailOnTargetAchievement', e.target.checked)}
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    System Notifications
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText 
                        primary="Desktop Notifications" 
                        secondary="Show desktop notifications for important events"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          checked={preferences.desktopNotifications}
                          onChange={(e) => handlePreferenceChange('desktopNotifications', e.target.checked)}
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Sound Notifications" 
                        secondary="Play sound for notifications"
                      />
                      <ListItemSecondaryAction>
                        <Switch
                          checked={preferences.soundNotifications}
                          onChange={(e) => handlePreferenceChange('soundNotifications', e.target.checked)}
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Document Settings
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={preferences.autoGenerateOrderNumbers}
                            onChange={(e) => handlePreferenceChange('autoGenerateOrderNumbers', e.target.checked)}
                          />
                        }
                        label="Auto-generate order numbers"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel>Default Payment Terms</InputLabel>
                        <Select
                          value={preferences.defaultPaymentTerms}
                          onChange={(e) => handlePreferenceChange('defaultPaymentTerms', e.target.value)}
                        >
                          <MenuItem value="Net 30">Net 30 Days</MenuItem>
                          <MenuItem value="Net 15">Net 15 Days</MenuItem>
                          <MenuItem value="COD">Cash on Delivery</MenuItem>
                          <MenuItem value="Advance">100% Advance</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Approval Workflow
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={preferences.requireApprovalForDiscounts}
                            onChange={(e) => handlePreferenceChange('requireApprovalForDiscounts', e.target.checked)}
                          />
                        }
                        label="Require approval for discounts above 15%"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        Auto-save interval (minutes)
                      </Typography>
                      <Slider
                        value={preferences.autoSaveInterval}
                        onChange={(e, value) => handlePreferenceChange('autoSaveInterval', value)}
                        min={1}
                        max={10}
                        step={1}
                        marks
                        valueLabelDisplay="auto"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 4:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Quick Action Buttons
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
                Configure which quick action buttons appear on your dashboard
              </Typography>
            </Grid>
            
            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <List>
                    {quickActions.map((action) => (
                      <ListItem key={action.id}>
                        <Avatar sx={{ mr: 2, backgroundColor: action.enabled ? 'primary.main' : 'grey.300' }}>
                          <DashboardIcon />
                        </Avatar>
                        <ListItemText 
                          primary={action.name}
                          secondary={action.enabled ? 'Visible on dashboard' : 'Hidden from dashboard'}
                        />
                        <ListItemSecondaryAction>
                          <Switch
                            checked={action.enabled}
                            onChange={() => handleQuickActionToggle(action.id)}
                          />
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Sales Personalization & Preferences
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<RestoreIcon />}
                    onClick={handleResetPersonalization}
                  >
                    Reset to Default
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSavePersonalization}
                  >
                    Save Preferences
                  </Button>
                </Box>
              </Box>
              <Alert severity="info" sx={{ mb: 2 }}>
                Customize your sales module interface, notifications, and workflow preferences. 
                Changes will be applied immediately and saved to your user profile.
              </Alert>
            </CardContent>
          </Card>
        </Grid>

        {/* Personalization Tabs */}
        <Grid item xs={12}>
          <Card>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs 
                value={activeTab} 
                onChange={(e, newValue) => setActiveTab(newValue)}
                variant="scrollable"
                scrollButtons="auto"
              >
                {tabsData.map((tab) => (
                  <Tab
                    key={tab.value}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <SettingsIcon sx={{ fontSize: 20 }} />
                        {tab.label}
                      </Box>
                    }
                    sx={{ textTransform: 'none' }}
                  />
                ))}
              </Tabs>
            </Box>
            <CardContent sx={{ p: 3 }}>
              {renderTabContent()}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}