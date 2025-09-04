import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tab,
  Tabs,
  Alert,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  AccountBalance as CommissionIcon,
  Calculate as CalculateIcon,
  Payment as PaymentIcon,
  Assessment as ReportIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for commission rules
const commissionRules = [
  {
    id: 1,
    ruleName: 'Standard Sales Commission',
    applicableTo: 'All Sales Executives',
    commissionType: 'Percentage',
    commissionRate: 3,
    minimumSale: 50000,
    maximumCommission: 15000,
    isActive: true,
  },
  {
    id: 2,
    ruleName: 'Senior Executive Bonus',
    applicableTo: 'Senior Sales Executives',
    commissionType: 'Tiered',
    commissionRate: 5,
    minimumSale: 100000,
    maximumCommission: 25000,
    isActive: true,
  },
  {
    id: 3,
    ruleName: 'Manager Incentive',
    applicableTo: 'Sales Managers',
    commissionType: 'Fixed',
    commissionRate: 10000,
    minimumSale: 0,
    maximumCommission: 50000,
    isActive: true,
  },
];

// Mock data for commission calculations
const commissionCalculations = [
  {
    id: 1,
    salesperson: 'Rajesh Kumar',
    period: 'January 2024',
    totalSales: 850000,
    applicableRules: ['Standard Sales Commission', 'Manager Incentive'],
    calculatedCommission: 35500,
    status: 'Calculated',
    payoutDate: '2024-02-05',
  },
  {
    id: 2,
    salesperson: 'Priya Sharma',
    period: 'January 2024',
    totalSales: 720000,
    applicableRules: ['Standard Sales Commission', 'Senior Executive Bonus'],
    calculatedCommission: 36600,
    status: 'Paid',
    payoutDate: '2024-02-05',
  },
  {
    id: 3,
    salesperson: 'Amit Patel',
    period: 'January 2024',
    totalSales: 558000,
    applicableRules: ['Standard Sales Commission'],
    calculatedCommission: 16740,
    status: 'Pending',
    payoutDate: '2024-02-05',
  },
];

export function SalesCommissionManagement() {
  const [activeTab, setActiveTab] = useState(0);
  const [openRuleDialog, setOpenRuleDialog] = useState(false);
  const [selectedRule, setSelectedRule] = useState(null);
  const [ruleForm, setRuleForm] = useState({
    ruleName: '',
    applicableTo: '',
    commissionType: '',
    commissionRate: '',
    minimumSale: '',
    maximumCommission: '',
    description: '',
  });

  const ruleColumns = [
    { field: 'ruleName', headerName: 'Rule Name', width: 200 },
    { field: 'applicableTo', headerName: 'Applicable To', width: 180 },
    { field: 'commissionType', headerName: 'Type', width: 120 },
    {
      field: 'commissionRate',
      headerName: 'Rate',
      width: 120,
      renderCell: (params) => (
        params.row.commissionType === 'Fixed' 
          ? `₹${params.value.toLocaleString()}`
          : `${params.value}%`
      ),
    },
    {
      field: 'minimumSale',
      headerName: 'Min Sale',
      width: 120,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'isActive',
      headerName: 'Status',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value ? 'Active' : 'Inactive'}
          size="small"
          color={params.value ? 'success' : 'default'}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params) => (
        <Box>
          <IconButton
            size="small"
            color="primary"
            onClick={() => {
              setSelectedRule(params.row);
              setRuleForm({
                ruleName: params.row.ruleName,
                applicableTo: params.row.applicableTo,
                commissionType: params.row.commissionType,
                commissionRate: params.row.commissionRate.toString(),
                minimumSale: params.row.minimumSale.toString(),
                maximumCommission: params.row.maximumCommission.toString(),
                description: '',
              });
              setOpenRuleDialog(true);
            }}
          >
            <EditIcon />
          </IconButton>
          <IconButton size="small" color="error">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const calculationColumns = [
    { field: 'salesperson', headerName: 'Salesperson', width: 160 },
    { field: 'period', headerName: 'Period', width: 120 },
    {
      field: 'totalSales',
      headerName: 'Total Sales',
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'calculatedCommission',
      headerName: 'Commission',
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={
            params.value === 'Paid' ? 'success' :
            params.value === 'Calculated' ? 'info' : 'warning'
          }
        />
      ),
    },
    { field: 'payoutDate', headerName: 'Payout Date', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary" title="View Details">
            <ReportIcon />
          </IconButton>
          {params.row.status !== 'Paid' && (
            <IconButton size="small" color="success" title="Mark as Paid">
              <PaymentIcon />
            </IconButton>
          )}
        </Box>
      ),
    },
  ];

  const handleSaveRule = () => {
    console.log('Saving commission rule:', ruleForm);
    setOpenRuleDialog(false);
    setRuleForm({
      ruleName: '',
      applicableTo: '',
      commissionType: '',
      commissionRate: '',
      minimumSale: '',
      maximumCommission: '',
      description: '',
    });
    setSelectedRule(null);
  };

  const renderCommissionRules = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Commission Rules
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setOpenRuleDialog(true)}
              >
                Add Rule
              </Button>
            </Box>
            <Box sx={{ height: 400, width: '100%' }}>
              <DataGrid
                rows={commissionRules}
                columns={ruleColumns}
                pageSize={10}
                rowsPerPageOptions={[10]}
                checkboxSelection
                disableSelectionOnClick
                sx={{
                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#f5f5f5',
                    fontWeight: 600,
                  },
                }}
              />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderCommissionCalculations = () => (
    <Grid container spacing={3}>
      {/* Summary Cards */}
      <Grid item xs={12}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                ₹88.8K
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Commission
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                ₹36.6K
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Paid
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                ₹52.2K
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Pending
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                3
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Salespersons
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Grid>

      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Commission Calculations
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button variant="outlined" startIcon={<CalculateIcon />}>
                  Recalculate
                </Button>
                <Button variant="contained" startIcon={<PaymentIcon />}>
                  Process Payments
                </Button>
              </Box>
            </Box>
            <Box sx={{ height: 400, width: '100%' }}>
              <DataGrid
                rows={commissionCalculations}
                columns={calculationColumns}
                pageSize={10}
                rowsPerPageOptions={[10]}
                checkboxSelection
                disableSelectionOnClick
                sx={{
                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#f5f5f5',
                    fontWeight: 600,
                  },
                }}
              />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderCommissionStructure = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Alert severity="info" sx={{ mb: 3 }}>
          Define commission structures for different roles and achievement levels
        </Alert>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Sales Executive Commission Tiers
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Achievement Level</TableCell>
                    <TableCell>Commission Rate</TableCell>
                    <TableCell>Bonus</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>Below 70%</TableCell>
                    <TableCell>1%</TableCell>
                    <TableCell>-</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>70% - 85%</TableCell>
                    <TableCell>2%</TableCell>
                    <TableCell>-</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>85% - 95%</TableCell>
                    <TableCell>3%</TableCell>
                    <TableCell>₹5,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>95% - 105%</TableCell>
                    <TableCell>4%</TableCell>
                    <TableCell>₹10,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Above 105%</TableCell>
                    <TableCell>5%</TableCell>
                    <TableCell>₹15,000</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Product Category Multipliers
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Product Category</TableCell>
                    <TableCell>Base Rate</TableCell>
                    <TableCell>Multiplier</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>Cotton Fabrics</TableCell>
                    <TableCell>3%</TableCell>
                    <TableCell>1.0x</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Silk Fabrics</TableCell>
                    <TableCell>3%</TableCell>
                    <TableCell>1.2x</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Premium Collection</TableCell>
                    <TableCell>3%</TableCell>
                    <TableCell>1.5x</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Export Orders</TableCell>
                    <TableCell>3%</TableCell>
                    <TableCell>2.0x</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const tabContent = () => {
    switch (activeTab) {
      case 0:
        return renderCommissionRules();
      case 1:
        return renderCommissionCalculations();
      case 2:
        return renderCommissionStructure();
      default:
        return renderCommissionRules();
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Sales Commission Management
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage commission rules, calculate earnings, and process payments
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Tabs */}
        <Grid item xs={12}>
          <Card>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CommissionIcon sx={{ fontSize: 20 }} />
                      Rules
                    </Box>
                  }
                  sx={{ textTransform: 'none' }}
                />
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalculateIcon sx={{ fontSize: 20 }} />
                      Calculations
                    </Box>
                  }
                  sx={{ textTransform: 'none' }}
                />
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <ReportIcon sx={{ fontSize: 20 }} />
                      Structure
                    </Box>
                  }
                  sx={{ textTransform: 'none' }}
                />
              </Tabs>
            </Box>
            <CardContent sx={{ p: 3 }}>
              {tabContent()}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add/Edit Rule Dialog */}
      <Dialog open={openRuleDialog} onClose={() => setOpenRuleDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedRule ? 'Edit Commission Rule' : 'Add New Commission Rule'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Rule Name"
                value={ruleForm.ruleName}
                onChange={(e) => setRuleForm({ ...ruleForm, ruleName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Applicable To</InputLabel>
                <Select
                  value={ruleForm.applicableTo}
                  onChange={(e) => setRuleForm({ ...ruleForm, applicableTo: e.target.value })}
                >
                  <MenuItem value="All Sales Executives">All Sales Executives</MenuItem>
                  <MenuItem value="Senior Sales Executives">Senior Sales Executives</MenuItem>
                  <MenuItem value="Sales Managers">Sales Managers</MenuItem>
                  <MenuItem value="Regional Managers">Regional Managers</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Commission Type</InputLabel>
                <Select
                  value={ruleForm.commissionType}
                  onChange={(e) => setRuleForm({ ...ruleForm, commissionType: e.target.value })}
                >
                  <MenuItem value="Percentage">Percentage</MenuItem>
                  <MenuItem value="Fixed">Fixed Amount</MenuItem>
                  <MenuItem value="Tiered">Tiered</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label={ruleForm.commissionType === 'Fixed' ? 'Commission Amount (₹)' : 'Commission Rate (%)'}
                type="number"
                value={ruleForm.commissionRate}
                onChange={(e) => setRuleForm({ ...ruleForm, commissionRate: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Minimum Sale Amount (₹)"
                type="number"
                value={ruleForm.minimumSale}
                onChange={(e) => setRuleForm({ ...ruleForm, minimumSale: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Maximum Commission (₹)"
                type="number"
                value={ruleForm.maximumCommission}
                onChange={(e) => setRuleForm({ ...ruleForm, maximumCommission: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={ruleForm.description}
                onChange={(e) => setRuleForm({ ...ruleForm, description: e.target.value })}
                placeholder="Additional details about this commission rule..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenRuleDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveRule}>
            {selectedRule ? 'Update' : 'Create'} Rule
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}