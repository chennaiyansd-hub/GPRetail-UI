import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Switch,
  FormControlLabel,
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
} from '@mui/material';
import {
  Save as SaveIcon,
  Restore as RestoreIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';

export function SalesSettings() {
  const [activeTab, setActiveTab] = useState(0);
  const [settings, setSettings] = useState({
    // General Settings
    autoOrderNumbering: true,
    orderNumberPrefix: 'SO',
    orderNumberStarting: '001',
    autoQuoteNumbering: true,
    quoteNumberPrefix: 'QT',
    quoteNumberStarting: '001',
    autoInvoiceNumbering: true,
    invoiceNumberPrefix: 'INV',
    invoiceNumberStarting: '001',
    
    // Tax Settings
    defaultTaxRate: 18,
    enableMultipleTax: false,
    taxInclusive: false,
    
    // Payment Settings
    defaultPaymentTerms: 'Net 30',
    enableCreditLimit: true,
    defaultCreditLimit: 100000,
    
    // Discount Settings
    allowLineDiscount: true,
    allowOrderDiscount: true,
    maxDiscountPercent: 25,
    requireApprovalAbove: 15,
    
    // Notification Settings
    emailOnNewOrder: true,
    emailOnQuoteApproval: true,
    emailOnInvoiceGeneration: true,
    smsNotifications: false,
    
    // Approval Settings
    requireQuoteApproval: false,
    quoteApprovalLimit: 50000,
    requireOrderApproval: false,
    orderApprovalLimit: 100000,
  });

  const [taxRates, setTaxRates] = useState([
    { id: 1, name: 'GST 18%', rate: 18, default: true },
    { id: 2, name: 'GST 12%', rate: 12, default: false },
    { id: 3, name: 'GST 5%', rate: 5, default: false },
    { id: 4, name: 'GST 0%', rate: 0, default: false },
  ]);

  const [paymentTerms, setPaymentTerms] = useState([
    { id: 1, name: 'Net 30', days: 30, default: true },
    { id: 2, name: 'Net 15', days: 15, default: false },
    { id: 3, name: 'COD', days: 0, default: false },
    { id: 4, name: '100% Advance', days: -1, default: false },
  ]);

  const handleSettingChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveSettings = () => {
    console.log('Saving settings:', settings);
    // Logic to save settings
  };

  const handleResetSettings = () => {
    // Logic to reset to default settings
    console.log('Resetting settings to default');
  };

  const tabsData = [
    { label: 'General', value: 0 },
    { label: 'Tax & Pricing', value: 1 },
    { label: 'Payment Terms', value: 2 },
    { label: 'Notifications', value: 3 },
    { label: 'Approvals', value: 4 },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Document Numbering
              </Typography>
            </Grid>
            
            {/* Sales Order Numbering */}
            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Sales Order Numbering
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.autoOrderNumbering}
                            onChange={(e) => handleSettingChange('autoOrderNumbering', e.target.checked)}
                          />
                        }
                        label="Auto-generate order numbers"
                      />
                    </Grid>
                    {settings.autoOrderNumbering && (
                      <>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            label="Prefix"
                            value={settings.orderNumberPrefix}
                            onChange={(e) => handleSettingChange('orderNumberPrefix', e.target.value)}
                            size="small"
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            label="Starting Number"
                            value={settings.orderNumberStarting}
                            onChange={(e) => handleSettingChange('orderNumberStarting', e.target.value)}
                            size="small"
                          />
                        </Grid>
                      </>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Quotation Numbering */}
            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Quotation Numbering
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.autoQuoteNumbering}
                            onChange={(e) => handleSettingChange('autoQuoteNumbering', e.target.checked)}
                          />
                        }
                        label="Auto-generate quotation numbers"
                      />
                    </Grid>
                    {settings.autoQuoteNumbering && (
                      <>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            label="Prefix"
                            value={settings.quoteNumberPrefix}
                            onChange={(e) => handleSettingChange('quoteNumberPrefix', e.target.value)}
                            size="small"
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            label="Starting Number"
                            value={settings.quoteNumberStarting}
                            onChange={(e) => handleSettingChange('quoteNumberStarting', e.target.value)}
                            size="small"
                          />
                        </Grid>
                      </>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Invoice Numbering */}
            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    Invoice Numbering
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.autoInvoiceNumbering}
                            onChange={(e) => handleSettingChange('autoInvoiceNumbering', e.target.checked)}
                          />
                        }
                        label="Auto-generate invoice numbers"
                      />
                    </Grid>
                    {settings.autoInvoiceNumbering && (
                      <>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            label="Prefix"
                            value={settings.invoiceNumberPrefix}
                            onChange={(e) => handleSettingChange('invoiceNumberPrefix', e.target.value)}
                            size="small"
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            label="Starting Number"
                            value={settings.invoiceNumberStarting}
                            onChange={(e) => handleSettingChange('invoiceNumberStarting', e.target.value)}
                            size="small"
                          />
                        </Grid>
                      </>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            {/* Tax Settings */}
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Tax Configuration
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Default Tax Rate (%)"
                        type="number"
                        value={settings.defaultTaxRate}
                        onChange={(e) => handleSettingChange('defaultTaxRate', parseFloat(e.target.value))}
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.enableMultipleTax}
                            onChange={(e) => handleSettingChange('enableMultipleTax', e.target.checked)}
                          />
                        }
                        label="Enable multiple tax rates per item"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.taxInclusive}
                            onChange={(e) => handleSettingChange('taxInclusive', e.target.checked)}
                          />
                        }
                        label="Tax inclusive pricing"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Tax Rates List */}
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Tax Rates
                    </Typography>
                    <Button size="small" startIcon={<AddIcon />}>
                      Add Rate
                    </Button>
                  </Box>
                  <List dense>
                    {taxRates.map((rate) => (
                      <ListItem key={rate.id}>
                        <ListItemText
                          primary={rate.name}
                          secondary={`${rate.rate}%${rate.default ? ' (Default)' : ''}`}
                        />
                        <ListItemSecondaryAction>
                          <IconButton size="small">
                            <EditIcon />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <DeleteIcon />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Discount Settings */}
            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Discount Settings
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.allowLineDiscount}
                            onChange={(e) => handleSettingChange('allowLineDiscount', e.target.checked)}
                          />
                        }
                        label="Allow line item discounts"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.allowOrderDiscount}
                            onChange={(e) => handleSettingChange('allowOrderDiscount', e.target.checked)}
                          />
                        }
                        label="Allow order level discounts"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Maximum Discount (%)"
                        type="number"
                        value={settings.maxDiscountPercent}
                        onChange={(e) => handleSettingChange('maxDiscountPercent', parseFloat(e.target.value))}
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Require Approval Above (%)"
                        type="number"
                        value={settings.requireApprovalAbove}
                        onChange={(e) => handleSettingChange('requireApprovalAbove', parseFloat(e.target.value))}
                        size="small"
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
            {/* Payment Settings */}
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Payment Configuration
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Default Payment Terms</InputLabel>
                        <Select
                          value={settings.defaultPaymentTerms}
                          onChange={(e) => handleSettingChange('defaultPaymentTerms', e.target.value)}
                        >
                          <MenuItem value="Net 30">Net 30 Days</MenuItem>
                          <MenuItem value="Net 15">Net 15 Days</MenuItem>
                          <MenuItem value="COD">Cash on Delivery</MenuItem>
                          <MenuItem value="Advance">100% Advance</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.enableCreditLimit}
                            onChange={(e) => handleSettingChange('enableCreditLimit', e.target.checked)}
                          />
                        }
                        label="Enable customer credit limits"
                      />
                    </Grid>
                    {settings.enableCreditLimit && (
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Default Credit Limit (₹)"
                          type="number"
                          value={settings.defaultCreditLimit}
                          onChange={(e) => handleSettingChange('defaultCreditLimit', parseFloat(e.target.value))}
                          size="small"
                        />
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Payment Terms List */}
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Payment Terms
                    </Typography>
                    <Button size="small" startIcon={<AddIcon />}>
                      Add Term
                    </Button>
                  </Box>
                  <List dense>
                    {paymentTerms.map((term) => (
                      <ListItem key={term.id}>
                        <ListItemText
                          primary={term.name}
                          secondary={`${term.days >= 0 ? `${term.days} days` : 'Advance payment'}${term.default ? ' (Default)' : ''}`}
                        />
                        <ListItemSecondaryAction>
                          <IconButton size="small">
                            <EditIcon />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <DeleteIcon />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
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
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Email Notifications
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.emailOnNewOrder}
                            onChange={(e) => handleSettingChange('emailOnNewOrder', e.target.checked)}
                          />
                        }
                        label="Email on new order creation"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.emailOnQuoteApproval}
                            onChange={(e) => handleSettingChange('emailOnQuoteApproval', e.target.checked)}
                          />
                        }
                        label="Email on quotation approval"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.emailOnInvoiceGeneration}
                            onChange={(e) => handleSettingChange('emailOnInvoiceGeneration', e.target.checked)}
                          />
                        }
                        label="Email on invoice generation"
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    SMS Notifications
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.smsNotifications}
                            onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                          />
                        }
                        label="Enable SMS notifications"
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
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Quotation Approval
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.requireQuoteApproval}
                            onChange={(e) => handleSettingChange('requireQuoteApproval', e.target.checked)}
                          />
                        }
                        label="Require approval for quotations"
                      />
                    </Grid>
                    {settings.requireQuoteApproval && (
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Approval Required Above (₹)"
                          type="number"
                          value={settings.quoteApprovalLimit}
                          onChange={(e) => handleSettingChange('quoteApprovalLimit', parseFloat(e.target.value))}
                          size="small"
                        />
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Order Approval
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.requireOrderApproval}
                            onChange={(e) => handleSettingChange('requireOrderApproval', e.target.checked)}
                          />
                        }
                        label="Require approval for orders"
                      />
                    </Grid>
                    {settings.requireOrderApproval && (
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Approval Required Above (₹)"
                          type="number"
                          value={settings.orderApprovalLimit}
                          onChange={(e) => handleSettingChange('orderApprovalLimit', parseFloat(e.target.value))}
                          size="small"
                        />
                      </Grid>
                    )}
                  </Grid>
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
                  Sales Settings & Configuration
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<RestoreIcon />}
                    onClick={handleResetSettings}
                  >
                    Reset to Default
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSaveSettings}
                  >
                    Save Settings
                  </Button>
                </Box>
              </Box>
              <Alert severity="info" sx={{ mb: 2 }}>
                Changes to these settings will affect all future sales transactions. Please review carefully before saving.
              </Alert>
            </CardContent>
          </Card>
        </Grid>

        {/* Settings Tabs */}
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