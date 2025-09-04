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
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  Stack,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Assessment,
  Print,
  GetApp as Download,
  FilterList,
  DateRange,
  Refresh,
  Settings,
  MoreVert,
  PictureAsPdf,
  TableChart,
  Description,
  BarChart,
  TrendingUp,
  TrendingDown,
  Inventory,
  LocalShipping,
  Receipt,
  Assignment,
  Schedule,
  Analytics,
  Visibility,
  Email,
  CalendarToday,
  Search,
  Clear,
  Edit,
  Delete,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for various warehouse reports
const generateDailyStockMovement = () => {
  const products = ['BABA SUIT', 'DESIGNER SUIT', 'COTTON SUIT', 'SILK SAREE', 'DESIGNER LEHENGA'];
  return Array.from({ length: 100 }, (_, index) => ({
    id: `SM${String(index + 1).padStart(4, '0')}`,
    date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    productCode: `PRD${String(index + 1).padStart(3, '0')}`,
    productName: products[Math.floor(Math.random() * products.length)],
    openingStock: Math.floor(Math.random() * 100) + 10,
    inward: Math.floor(Math.random() * 50),
    outward: Math.floor(Math.random() * 30),
    closingStock: 0,
    location: ['Store-A1', 'Warehouse-B2', 'Display-C1'][Math.floor(Math.random() * 3)],
    unitPrice: (Math.random() * 2000 + 500).toFixed(2),
    totalValue: 0,
    movementType: ['Purchase', 'Sale', 'Transfer', 'Adjustment'][Math.floor(Math.random() * 4)],
    batchNo: `BATCH${String(index + 1).padStart(3, '0')}`,
  })).map(item => {
    item.closingStock = item.openingStock + item.inward - item.outward;
    item.totalValue = (item.closingStock * parseFloat(item.unitPrice)).toFixed(2);
    return item;
  });
};

const reportTypes = [
  { id: 'stock-movement', name: 'Daily Stock Movement', icon: Inventory },
  { id: 'receipts', name: 'Goods Receipt Reports', icon: Receipt },
  { id: 'dispatch', name: 'Dispatch Reports', icon: LocalShipping },
  { id: 'stock-summary', name: 'Stock Summary', icon: Assessment },
  { id: 'abc-analysis', name: 'ABC Analysis', icon: BarChart },
  { id: 'slow-moving', name: 'Slow Moving Items', icon: TrendingDown },
  { id: 'fast-moving', name: 'Fast Moving Items', icon: TrendingUp },
  { id: 'audit-trail', name: 'Audit Trail', icon: Assignment },
];

export function WarehouseDailyReports() {
  const [selectedReport, setSelectedReport] = useState('stock-movement');
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [dateFrom, setDateFrom] = useState(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [dateTo, setDateTo] = useState(new Date().toISOString().split('T')[0]);
  const [locationFilter, setLocationFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('table');
  const [settingsDialog, setSettingsDialog] = useState(false);
  const [reportScheduleDialog, setReportScheduleDialog] = useState(false);
  
  const [reportSettings, setReportSettings] = useState({
    autoRefresh: true,
    refreshInterval: 300000, // 5 minutes
    showSummaryCards: true,
    defaultPageSize: 25,
    enableExport: true,
    paperSize: 'A4',
    orientation: 'portrait',
  });

  const [scheduleSettings, setScheduleSettings] = useState({
    frequency: 'daily',
    time: '09:00',
    recipients: ['admin@gpretail.com'],
    format: 'pdf',
    includeCharts: true,
  });

  useEffect(() => {
    loadReportData();
  }, [selectedReport]);

  const loadReportData = () => {
    setLoading(true);
    setTimeout(() => {
      const data = generateDailyStockMovement(); // For now, all reports use same data structure
      setReportData(data);
      setLoading(false);
    }, 1000);
  };

  // Enhanced Action Handlers
  const handleViewReport = (report) => {
    console.log('✅ VIEW ACTION WORKING - Report:', report.id);
    alert(`Viewing detailed report for ${report.productName}`);
  };

  const handleEditReport = (report) => {
    console.log('✅ EDIT ACTION WORKING - Report:', report.id);
    alert(`Editing report entry for ${report.productName}`);
  };

  const handleDeleteReport = (report) => {
    console.log('✅ DELETE ACTION WORKING - Report:', report.id);
    if (window.confirm(`Are you sure you want to delete this report entry?`)) {
      alert('Report entry deleted successfully');
    }
  };

  const handlePrintReport = (report) => {
    console.log('✅ PRINT ACTION WORKING - Report:', report.id);
    alert(`Printing report for ${report.productName}...`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected report entries`);
  };

  const handleScheduleReport = () => {
    console.log('Scheduling report:', scheduleSettings);
    setReportScheduleDialog(false);
    alert(`Report scheduled successfully! You will receive ${scheduleSettings.frequency} reports at ${scheduleSettings.time} in ${scheduleSettings.format} format.`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewReport,
    onEdit: handleEditReport,
    onPrint: handlePrintReport,
    onDelete: handleDeleteReport,
  };

  // Column definitions for stock movement reports
  const columns = [
    {
      field: 'date',
      headerName: 'Date',
      width: 120,
      pinnable: true,
      type: 'date',
    },
    {
      field: 'productCode',
      headerName: 'Product Code',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'productName',
      headerName: 'Product Name',
      width: 180,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Batch: {params.row.batchNo}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'location',
      headerName: 'Location',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          variant="outlined"
          color="primary"
        />
      ),
    },
    {
      field: 'openingStock',
      headerName: 'Opening',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'inward',
      headerName: 'Inward',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
          +{params.value}
        </Typography>
      ),
    },
    {
      field: 'outward',
      headerName: 'Outward',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'error.main' }}>
          -{params.value}
        </Typography>
      ),
    },
    {
      field: 'closingStock',
      headerName: 'Closing',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'unitPrice',
      headerName: 'Unit Price',
      width: 120,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'warning.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'totalValue',
      headerName: 'Total Value',
      width: 130,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'movementType',
      headerName: 'Movement Type',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={
            params.value === 'Purchase' ? 'success' :
            params.value === 'Sale' ? 'primary' :
            params.value === 'Transfer' ? 'info' : 'warning'
          }
          variant="outlined"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View">
            <IconButton 
              size="small" 
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onView(params.row);
              }}
            >
              <Visibility sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton 
              size="small" 
              color="warning"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onEdit(params.row);
              }}
            >
              <Edit sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Print">
            <IconButton 
              size="small" 
              color="secondary"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onPrint(params.row);
              }}
            >
              <Print sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton 
              size="small" 
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                actionHandlers.onDelete(params.row);
              }}
            >
              <Delete sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  // Additional toolbar actions
  const additionalToolbarActions = [
    {
      icon: <Analytics />,
      tooltip: 'Report Analytics',
      onClick: () => alert('Report analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Report Settings',
      onClick: () => setSettingsDialog(true),
    },
  ];

  const reportSummary = {
    totalEntries: reportData.length,
    totalInward: reportData.reduce((sum, item) => sum + item.inward, 0),
    totalOutward: reportData.reduce((sum, item) => sum + item.outward, 0),
    totalValue: reportData.reduce((sum, item) => sum + parseFloat(item.totalValue), 0),
    activeLocations: [...new Set(reportData.map(item => item.location))].length,
    movementTypes: [...new Set(reportData.map(item => item.movementType))].length,
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
      {/* Report Type Selection */}
      <Paper sx={{ mb: 3, p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Select Report Type</Typography>
        <Grid container spacing={2}>
          {reportTypes.map((report) => {
            const IconComponent = report.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={report.id}>
                <Card 
                  sx={{ 
                    cursor: 'pointer',
                    border: selectedReport === report.id ? 2 : 1,
                    borderColor: selectedReport === report.id ? 'primary.main' : 'divider',
                    '&:hover': { boxShadow: 3 },
                    minHeight: 80
                  }}
                  onClick={() => setSelectedReport(report.id)}
                >
                  <CardContent sx={{ textAlign: 'center', p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <IconComponent 
                      sx={{ 
                        fontSize: 24, 
                        color: selectedReport === report.id ? 'primary.main' : 'text.secondary',
                        mb: 0.5 
                      }} 
                    />
                    <Typography 
                      variant="caption" 
                      display="block"
                      sx={{ 
                        fontWeight: selectedReport === report.id ? 600 : 400,
                        color: selectedReport === report.id ? 'primary.main' : 'text.primary'
                      }}
                    >
                      {report.name}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Paper>

      {/* Compact Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Assessment color="primary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {reportSummary.totalEntries}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Entries
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <TrendingUp color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {reportSummary.totalInward}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Inward
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <TrendingDown color="error" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {reportSummary.totalOutward}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Outward
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Receipt color="warning" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    ₹{reportSummary.totalValue.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Value
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Inventory color="info" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {reportSummary.activeLocations}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Locations
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocalShipping color="secondary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {reportSummary.movementTypes}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Movement Types
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters and Controls */}
      <Paper sx={{ mb: 3, p: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={2}>
            <TextField
              fullWidth
              type="date"
              label="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              InputLabelProps={{ shrink: true }}
              size="small"
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <TextField
              fullWidth
              type="date"
              label="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              InputLabelProps={{ shrink: true }}
              size="small"
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Location</InputLabel>
              <Select
                value={locationFilter}
                label="Location"
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                <MenuItem value="all">All Locations</MenuItem>
                <MenuItem value="Store-A1">Store-A1</MenuItem>
                <MenuItem value="Warehouse-B2">Warehouse-B2</MenuItem>
                <MenuItem value="Display-C1">Display-C1</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ color: 'action.active', mr: 1 }} />,
                endAdornment: searchTerm && (
                  <IconButton size="small" onClick={() => setSearchTerm('')}>
                    <Clear />
                  </IconButton>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <Stack direction="row" spacing={1}>
              <Button
                variant="contained"
                startIcon={<Schedule />}
                onClick={() => setReportScheduleDialog(true)}
                size="small"
              >
                Schedule
              </Button>
              <Tooltip title="Refresh Data">
                <IconButton onClick={loadReportData} color="primary">
                  <Refresh />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* Enhanced DataGrid with Header Right-Click */}
      <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            {reportTypes.find(r => r.id === selectedReport)?.name || 'Report'} Data
          </Typography>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newMode) => newMode && setViewMode(newMode)}
            size="small"
          >
            <ToggleButton value="table">
              <TableChart />
            </ToggleButton>
            <ToggleButton value="chart">
              <BarChart />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
        
        <EnhancedDataGrid
          rows={reportData}
          columns={columns}
          loading={loading}
          checkboxSelection={true}
          onSelectionModelChange={setSelectionModel}
          onBulkAction={handleBulkAction}
          additionalToolbarActions={additionalToolbarActions}
          pageSize={25}
          pageSizeOptions={[10, 25, 50, 100]}
          density="standard"
          getRowId={(row) => row.id}
          onRowClick={(params) => console.log('Row clicked:', params.row.productCode)}
          onRowDoubleClick={(params) => handleViewReport(params.row)}
          searchTerm={searchTerm}
          onSearchChange={(e) => setSearchTerm(e.target.value)}
        />
      </Paper>

      {/* Settings Dialog */}
      <Dialog open={settingsDialog} onClose={() => setSettingsDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Report Settings</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={reportSettings.autoRefresh}
                  onChange={(e) => setReportSettings({...reportSettings, autoRefresh: e.target.checked})}
                />
              }
              label="Auto-refresh reports"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={reportSettings.showSummaryCards}
                  onChange={(e) => setReportSettings({...reportSettings, showSummaryCards: e.target.checked})}
                />
              }
              label="Show summary cards"
            />
            <FormControl fullWidth>
              <InputLabel>Default Page Size</InputLabel>
              <Select
                value={reportSettings.defaultPageSize}
                label="Default Page Size"
                onChange={(e) => setReportSettings({...reportSettings, defaultPageSize: e.target.value})}
              >
                <MenuItem value={10}>10 rows</MenuItem>
                <MenuItem value={25}>25 rows</MenuItem>
                <MenuItem value={50}>50 rows</MenuItem>
                <MenuItem value={100}>100 rows</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSettingsDialog(false)}>Cancel</Button>
          <Button variant="contained">Save Settings</Button>
        </DialogActions>
      </Dialog>

      {/* Schedule Dialog */}
      <Dialog open={reportScheduleDialog} onClose={() => setReportScheduleDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Schedule Reports</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Frequency</InputLabel>
              <Select
                value={scheduleSettings.frequency}
                label="Frequency"
                onChange={(e) => setScheduleSettings({...scheduleSettings, frequency: e.target.value})}
              >
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
                <MenuItem value="monthly">Monthly</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              type="time"
              label="Time"
              value={scheduleSettings.time}
              onChange={(e) => setScheduleSettings({...scheduleSettings, time: e.target.value})}
              InputLabelProps={{ shrink: true }}
            />
            <FormControl fullWidth>
              <InputLabel>Format</InputLabel>
              <Select
                value={scheduleSettings.format}
                label="Format"
                onChange={(e) => setScheduleSettings({...scheduleSettings, format: e.target.value})}
              >
                <MenuItem value="pdf">PDF</MenuItem>
                <MenuItem value="excel">Excel</MenuItem>
                <MenuItem value="csv">CSV</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReportScheduleDialog(false)}>Cancel</Button>
          <Button onClick={handleScheduleReport} variant="contained">
            Schedule Report
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}