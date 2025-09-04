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
  Paper,
  LinearProgress,
  Tab,
  Tabs,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  TrendingUp as TrendingUpIcon,
  GpsFixed as TargetIcon,
  Assessment as AssessmentIcon,
  Calendar as CalendarIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// Mock data for sales targets
const salesTargets = [
  {
    id: 1,
    salesperson: 'Rajesh Kumar',
    period: 'Q1 2024',
    target: 1000000,
    achieved: 850000,
    achievement: 85,
    status: 'In Progress',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
  },
  {
    id: 2,
    salesperson: 'Priya Sharma',
    period: 'Q1 2024',
    target: 800000,
    achieved: 720000,
    achievement: 90,
    status: 'In Progress',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
  },
  {
    id: 3,
    salesperson: 'Amit Patel',
    period: 'Q1 2024',
    target: 600000,
    achieved: 558000,
    achievement: 93,
    status: 'In Progress',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
  },
  {
    id: 4,
    salesperson: 'Sunita Singh',
    period: 'Q1 2024',
    target: 500000,
    achieved: 485000,
    achievement: 97,
    status: 'In Progress',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
  },
];

const monthlyData = [
  { month: 'Jan', target: 750000, achieved: 680000 },
  { month: 'Feb', target: 750000, achieved: 720000 },
  { month: 'Mar', target: 750000, achieved: 810000 },
  { month: 'Apr', target: 750000, achieved: 0 },
  { month: 'May', target: 750000, achieved: 0 },
  { month: 'Jun', target: 750000, achieved: 0 },
];

const teamPerformance = [
  { name: 'Excellent (>95%)', value: 25, count: 1 },
  { name: 'Good (85-95%)', value: 50, count: 2 },
  { name: 'Average (70-85%)', value: 25, count: 1 },
  { name: 'Below Average (<70%)', value: 0, count: 0 },
];

const COLORS = ['#4caf50', '#2196f3', '#ff9800', '#f44336'];

export function SalesTargets() {
  const [activeTab, setActiveTab] = useState(0);
  const [openTargetDialog, setOpenTargetDialog] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [targetForm, setTargetForm] = useState({
    salesperson: '',
    period: '',
    target: '',
    startDate: '',
    endDate: '',
    notes: '',
  });

  const columns = [
    { field: 'salesperson', headerName: 'Salesperson', width: 180 },
    { field: 'period', headerName: 'Period', width: 120 },
    {
      field: 'target',
      headerName: 'Target',
      width: 130,
      renderCell: (params) => `₹${(params.value / 100000).toFixed(1)}L`,
    },
    {
      field: 'achieved',
      headerName: 'Achieved',
      width: 130,
      renderCell: (params) => `₹${(params.value / 100000).toFixed(1)}L`,
    },
    {
      field: 'achievement',
      headerName: 'Achievement',
      width: 200,
      renderCell: (params) => (
        <Box sx={{ width: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {params.value}%
            </Typography>
            <Chip
              label={
                params.value >= 95 ? 'Excellent' :
                params.value >= 85 ? 'Good' :
                params.value >= 70 ? 'Average' : 'Below Avg'
              }
              size="small"
              color={
                params.value >= 95 ? 'success' :
                params.value >= 85 ? 'info' :
                params.value >= 70 ? 'warning' : 'error'
              }
            />
          </Box>
          <LinearProgress
            variant="determinate"
            value={Math.min(params.value, 100)}
            sx={{
              height: 6,
              borderRadius: 3,
              backgroundColor: '#f0f0f0',
              '& .MuiLinearProgress-bar': {
                backgroundColor: 
                  params.value >= 95 ? '#4caf50' :
                  params.value >= 85 ? '#2196f3' :
                  params.value >= 70 ? '#ff9800' : '#f44336',
                borderRadius: 3,
              },
            }}
          />
        </Box>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={params.value === 'Completed' ? 'success' : 'primary'}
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
              setSelectedTarget(params.row);
              setTargetForm({
                salesperson: params.row.salesperson,
                period: params.row.period,
                target: params.row.target.toString(),
                startDate: params.row.startDate,
                endDate: params.row.endDate,
                notes: '',
              });
              setOpenTargetDialog(true);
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

  const handleSaveTarget = () => {
    console.log('Saving target:', targetForm);
    setOpenTargetDialog(false);
    setTargetForm({
      salesperson: '',
      period: '',
      target: '',
      startDate: '',
      endDate: '',
      notes: '',
    });
    setSelectedTarget(null);
  };

  const renderTargetOverview = () => (
    <Grid container spacing={3}>
      {/* Summary Cards */}
      <Grid item xs={12}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                ₹29L
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Target
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                ₹26.1L
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Achieved
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                90%
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Overall Achievement
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#c2185b' }}>
                ₹2.9L
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Shortfall
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Grid>

      {/* Monthly Trend */}
      <Grid item xs={12} lg={8}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Monthly Target vs Achievement Trend
            </Typography>
            <Box sx={{ height: 300, width: '100%' }}>
              <ResponsiveContainer>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${(value / 100000).toFixed(1)}L`} />
                  <Legend />
                  <Bar dataKey="target" fill="#42a5f5" name="Target" />
                  <Bar dataKey="achieved" fill="#66bb6a" name="Achieved" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Team Performance Distribution */}
      <Grid item xs={12} lg={4}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Team Performance Distribution
            </Typography>
            <Box sx={{ height: 300, width: '100%' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={teamPerformance}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${value}%`}
                  >
                    {teamPerformance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ mt: 2 }}>
              {teamPerformance.map((item, index) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      backgroundColor: COLORS[index % COLORS.length],
                      borderRadius: '50%',
                      mr: 1,
                    }}
                  />
                  <Typography variant="body2" sx={{ flex: 1 }}>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {item.count}
                  </Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderTargetManagement = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Sales Targets Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setOpenTargetDialog(true)}
              >
                Set New Target
              </Button>
            </Box>
            <Box sx={{ height: 500, width: '100%' }}>
              <DataGrid
                rows={salesTargets}
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[10, 25, 50]}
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

  const renderIncentiveCalculator = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Alert severity="info" sx={{ mb: 3 }}>
          Incentive calculation based on achievement percentage and target amounts
        </Alert>
      </Grid>

      {salesTargets.map((target) => {
        const incentiveRate = 
          target.achievement >= 100 ? 5 :
          target.achievement >= 95 ? 4 :
          target.achievement >= 90 ? 3 :
          target.achievement >= 85 ? 2 :
          target.achievement >= 80 ? 1 : 0;
        
        const incentiveAmount = (target.achieved * incentiveRate) / 100;

        return (
          <Grid item xs={12} md={6} key={target.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  {target.salesperson}
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Achievement
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      {target.achievement}%
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Incentive Rate
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      {incentiveRate}%
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ p: 2, backgroundColor: '#f8f9fa', borderRadius: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Calculated Incentive
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 600, color: 'primary.main' }}>
                        ₹{incentiveAmount.toLocaleString()}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );

  const tabContent = () => {
    switch (activeTab) {
      case 0:
        return renderTargetOverview();
      case 1:
        return renderTargetManagement();
      case 2:
        return renderIncentiveCalculator();
      default:
        return renderTargetOverview();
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
                Sales Targets & Performance
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Set targets, track achievements, and calculate incentives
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
                      <TrendingUpIcon sx={{ fontSize: 20 }} />
                      Overview
                    </Box>
                  }
                  sx={{ textTransform: 'none' }}
                />
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TargetIcon sx={{ fontSize: 20 }} />
                      Targets
                    </Box>
                  }
                  sx={{ textTransform: 'none' }}
                />
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AssessmentIcon sx={{ fontSize: 20 }} />
                      Incentives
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

      {/* Set Target Dialog */}
      <Dialog open={openTargetDialog} onClose={() => setOpenTargetDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TargetIcon color="primary" />
            {selectedTarget ? 'Edit Target' : 'Set New Target'}
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Salesperson</InputLabel>
                <Select
                  value={targetForm.salesperson}
                  onChange={(e) => setTargetForm({ ...targetForm, salesperson: e.target.value })}
                >
                  <MenuItem value="Rajesh Kumar">Rajesh Kumar</MenuItem>
                  <MenuItem value="Priya Sharma">Priya Sharma</MenuItem>
                  <MenuItem value="Amit Patel">Amit Patel</MenuItem>
                  <MenuItem value="Sunita Singh">Sunita Singh</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Period</InputLabel>
                <Select
                  value={targetForm.period}
                  onChange={(e) => setTargetForm({ ...targetForm, period: e.target.value })}
                >
                  <MenuItem value="Q1 2024">Q1 2024</MenuItem>
                  <MenuItem value="Q2 2024">Q2 2024</MenuItem>
                  <MenuItem value="Q3 2024">Q3 2024</MenuItem>
                  <MenuItem value="Q4 2024">Q4 2024</MenuItem>
                  <MenuItem value="FY 2024">FY 2024</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Target Amount (₹)"
                type="number"
                value={targetForm.target}
                onChange={(e) => setTargetForm({ ...targetForm, target: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                value={targetForm.startDate}
                onChange={(e) => setTargetForm({ ...targetForm, startDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="End Date"
                type="date"
                value={targetForm.endDate}
                onChange={(e) => setTargetForm({ ...targetForm, endDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                multiline
                rows={3}
                value={targetForm.notes}
                onChange={(e) => setTargetForm({ ...targetForm, notes: e.target.value })}
                placeholder="Additional notes or objectives..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenTargetDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveTarget}>
            {selectedTarget ? 'Update' : 'Set'} Target
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}