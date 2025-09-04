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
  LinearProgress,
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
  GetApp as Download,
  Print,
  Refresh,
  Settings,
  MoreVert,
  Edit,
  Delete,
  LocationOn,
  Visibility,
  Analytics,
  Inventory,
  Warning,
  CheckCircle,
  Store,
  MyLocation,
  FindInPage,
  QrCodeScanner,
  Assignment,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for stock items with location information
const generateStockLocationData = () => {
  const products = ['BABA SUIT - Blue', 'DESIGNER SUIT - Red', 'COTTON SUIT - White', 'SILK SAREE - Golden', 'DESIGNER LEHENGA - Pink'];
  const categories = ['Suits', 'Sarees', 'Lehengas', 'Shirts', 'Fabrics'];
  const warehouses = ['Main Warehouse', 'Store A', 'Store B', 'Distribution Center'];
  const zones = ['A', 'B', 'C', 'D', 'E'];
  const racks = Array.from({length: 20}, (_, i) => `R${i + 1}`);
  const shelves = Array.from({length: 10}, (_, i) => `S${i + 1}`);
  const bins = Array.from({length: 20}, (_, i) => `B${i + 1}`);
  
  return Array.from({ length: 500 }, (_, index) => ({
    id: `STK${String(index + 1).padStart(4, '0')}`,
    itemCode: `ITM${String(index + 1).padStart(6, '0')}`,
    itemName: products[Math.floor(Math.random() * products.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    barcode: `${Math.floor(Math.random() * 1000000000)}`,
    warehouse: warehouses[Math.floor(Math.random() * warehouses.length)],
    zone: zones[Math.floor(Math.random() * zones.length)],
    rack: racks[Math.floor(Math.random() * racks.length)],
    shelf: shelves[Math.floor(Math.random() * shelves.length)],
    bin: bins[Math.floor(Math.random() * bins.length)],
    location: `${zones[Math.floor(Math.random() * zones.length)]}-${racks[Math.floor(Math.random() * racks.length)]}-${shelves[Math.floor(Math.random() * shelves.length)]}`,
    currentStock: Math.floor(Math.random() * 500) + 10,
    reservedStock: Math.floor(Math.random() * 50),
    availableStock: 0,
    unitPrice: (Math.random() * 5000 + 500).toFixed(2),
    lastMovement: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    lastCountDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
    status: ['Active', 'Low Stock', 'Out of Stock', 'Reserved'][Math.floor(Math.random() * 4)],
    supplier: ['Supplier A', 'Supplier B', 'Supplier C'][Math.floor(Math.random() * 3)],
    batchNo: `BATCH${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`,
    expiryDate: Math.random() > 0.7 ? new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000) : null,
    notes: 'Standard storage conditions',
    createdDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
    updatedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
  })).map(item => {
    item.availableStock = item.currentStock - item.reservedStock;
    return item;
  });
};

const warehousesList = ['Main Warehouse', 'Store A', 'Store B', 'Distribution Center'];
const categoriesList = ['Suits', 'Sarees', 'Lehengas', 'Shirts', 'Fabrics'];

export function StockItemLocator() {
  const [stockData, setStockData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showLocationDialog, setShowLocationDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  
  const [locationSearch, setLocationSearch] = useState({
    itemCode: '',
    itemName: '',
    barcode: '',
    category: 'all',
    warehouse: 'all',
  });

  const [editItem, setEditItem] = useState({
    itemCode: '',
    itemName: '',
    category: 'Suits',
    warehouse: 'Main Warehouse',
    zone: 'A',
    rack: 'R1',
    shelf: 'S1',
    bin: 'B1',
    currentStock: 0,
    reservedStock: 0,
    unitPrice: '',
    notes: '',
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateStockLocationData();
      setStockData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Low Stock': return 'warning';
      case 'Out of Stock': return 'error';
      case 'Reserved': return 'info';
      default: return 'default';
    }
  };

  // Enhanced Action Handlers
  const handleViewItem = (item) => {
    console.log('✅ VIEW ACTION WORKING - Item:', item.itemCode);
    setSelectedItem(item);
    setShowViewDialog(true);
  };

  const handleEditItem = (item) => {
    console.log('✅ EDIT ACTION WORKING - Item:', item.itemCode);
    setEditItem({
      ...item,
      unitPrice: item.unitPrice.toString(),
    });
    setShowEditDialog(true);
  };

  const handleDeleteItem = (item) => {
    console.log('✅ DELETE ACTION WORKING - Item:', item.itemCode);
    if (window.confirm(`Are you sure you want to delete item ${item.itemCode}?`)) {
      alert(`Item ${item.itemCode} deleted successfully!`);
    }
  };

  const handlePrintLabel = (item) => {
    console.log('✅ PRINT LABEL ACTION WORKING - Item:', item.itemCode);
    alert(`Printing location label for ${item.itemCode} at location ${item.location}`);
  };

  const handleLocateItem = () => {
    console.log('Locating item:', locationSearch);
    setShowLocationDialog(false);
    alert('Location search completed!');
  };

  const handleSaveEdit = () => {
    console.log('Saving item edits:', editItem);
    setShowEditDialog(false);
    alert(`Item ${editItem.itemCode} updated successfully!`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected stock items`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewItem,
    onEdit: handleEditItem,
    onPrint: handlePrintLabel,
    onDelete: handleDeleteItem,
  };

  // Column definitions for stock location data
  const columns = [
    {
      field: 'itemCode',
      headerName: 'Item Code',
      width: 120,
      pinnable: true,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.barcode}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'itemName',
      headerName: 'Item Name',
      width: 200,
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
      field: 'category',
      headerName: 'Category',
      width: 120,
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
      field: 'location',
      headerName: 'Location',
      width: 150,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocationOn sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {params.value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Zone: {params.row.zone}, Rack: {params.row.rack}
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      field: 'warehouse',
      headerName: 'Warehouse',
      width: 140,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Store sx={{ color: 'secondary.main', mr: 1, fontSize: 16 }} />
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      ),
    },
    {
      field: 'currentStock',
      headerName: 'Current Stock',
      width: 120,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value.toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'availableStock',
      headerName: 'Available',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" color="success.main" sx={{ fontWeight: 500 }}>
          {params.value.toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'reservedStock',
      headerName: 'Reserved',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
      renderCell: (params) => (
        <Typography variant="body2" color="warning.main" sx={{ fontWeight: 500 }}>
          {params.value.toLocaleString()}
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
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value)}
          size="small"
        />
      ),
    },
    {
      field: 'lastMovement',
      headerName: 'Last Movement',
      width: 140,
      type: 'date',
      renderCell: (params) => (
        <Typography variant="body2">
          {new Date(params.value).toLocaleDateString()}
        </Typography>
      ),
    },
    {
      field: 'supplier',
      headerName: 'Supplier',
      width: 120,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 180,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View Details">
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
          <Tooltip title="Edit Item">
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
          <Tooltip title="Print Label">
            <IconButton 
              size="small" 
              color="info"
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
      tooltip: 'Location Analytics',
      onClick: () => alert('Stock location analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Location Settings',
      onClick: () => alert('Location settings coming soon!'),
    },
  ];

  const locationSummary = {
    totalItems: stockData.length,
    totalStock: stockData.reduce((sum, item) => sum + item.currentStock, 0),
    availableStock: stockData.reduce((sum, item) => sum + item.availableStock, 0),
    reservedStock: stockData.reduce((sum, item) => sum + item.reservedStock, 0),
    totalValue: stockData.reduce((sum, item) => sum + (item.currentStock * parseFloat(item.unitPrice)), 0),
    lowStockItems: stockData.filter(item => item.status === 'Low Stock').length,
    outOfStockItems: stockData.filter(item => item.status === 'Out of Stock').length,
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
      {/* Compact Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Inventory color="primary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {locationSummary.totalItems.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Items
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
                <Assignment color="info" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {locationSummary.totalStock.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Stock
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
                <CheckCircle color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {locationSummary.availableStock.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Available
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
                <Warning color="warning" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {locationSummary.reservedStock.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Reserved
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
                <Analytics color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    ₹{locationSummary.totalValue.toLocaleString()}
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
                <Warning color="error" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {locationSummary.lowStockItems + locationSummary.outOfStockItems}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Low/Out Stock
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Action Bar */}
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<Search />}
          onClick={() => setShowLocationDialog(true)}
          size="small"
        >
          Locate Item
        </Button>
        <Button
          variant="outlined"
          startIcon={<QrCodeScanner />}
          size="small"
        >
          Scan Barcode
        </Button>
        <Button
          variant="outlined"
          startIcon={<Print />}
          onClick={() => window.print()}
          size="small"
        >
          Print
        </Button>
        <Button
          variant="outlined"
          startIcon={<Download />}
          size="small"
        >
          Export
        </Button>
      </Stack>

      {/* Enhanced DataGrid with Header Right-Click */}
      <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
        {loading && <LinearProgress />}
        
        <EnhancedDataGrid
          rows={stockData}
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
          onRowClick={(params) => console.log('Row clicked:', params.row.itemCode)}
          onRowDoubleClick={(params) => handleViewItem(params.row)}
        />
      </Paper>

      {/* Dialogs */}
      {/* Locate Item Dialog */}
      <Dialog open={showLocationDialog} onClose={() => setShowLocationDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Locate Stock Item</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Item Code"
                value={locationSearch.itemCode}
                onChange={(e) => setLocationSearch({...locationSearch, itemCode: e.target.value})}
                InputProps={{
                  startAdornment: <FindInPage sx={{ color: 'action.active', mr: 1 }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Item Name"
                value={locationSearch.itemName}
                onChange={(e) => setLocationSearch({...locationSearch, itemName: e.target.value})}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Barcode"
                value={locationSearch.barcode}
                onChange={(e) => setLocationSearch({...locationSearch, barcode: e.target.value})}
                InputProps={{
                  startAdornment: <QrCodeScanner sx={{ color: 'action.active', mr: 1 }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={locationSearch.category}
                  label="Category"
                  onChange={(e) => setLocationSearch({...locationSearch, category: e.target.value})}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {categoriesList.map(category => (
                    <MenuItem key={category} value={category}>{category}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Warehouse</InputLabel>
                <Select
                  value={locationSearch.warehouse}
                  label="Warehouse"
                  onChange={(e) => setLocationSearch({...locationSearch, warehouse: e.target.value})}
                >
                  <MenuItem value="all">All Warehouses</MenuItem>
                  {warehousesList.map(warehouse => (
                    <MenuItem key={warehouse} value={warehouse}>{warehouse}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowLocationDialog(false)}>Cancel</Button>
          <Button onClick={handleLocateItem} variant="contained" startIcon={<MyLocation />}>
            Find Location
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Item Dialog */}
      <Dialog open={showEditDialog} onClose={() => setShowEditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Stock Item</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Item Code"
                value={editItem.itemCode}
                onChange={(e) => setEditItem({...editItem, itemCode: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Item Name"
                value={editItem.itemName}
                onChange={(e) => setEditItem({...editItem, itemName: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={editItem.category}
                  label="Category"
                  onChange={(e) => setEditItem({...editItem, category: e.target.value})}
                >
                  {categoriesList.map(category => (
                    <MenuItem key={category} value={category}>{category}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Warehouse</InputLabel>
                <Select
                  value={editItem.warehouse}
                  label="Warehouse"
                  onChange={(e) => setEditItem({...editItem, warehouse: e.target.value})}
                >
                  {warehousesList.map(warehouse => (
                    <MenuItem key={warehouse} value={warehouse}>{warehouse}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Current Stock"
                value={editItem.currentStock}
                onChange={(e) => setEditItem({...editItem, currentStock: parseInt(e.target.value)})}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Reserved Stock"
                value={editItem.reservedStock}
                onChange={(e) => setEditItem({...editItem, reservedStock: parseInt(e.target.value)})}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Unit Price"
                value={editItem.unitPrice}
                onChange={(e) => setEditItem({...editItem, unitPrice: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Notes"
                value={editItem.notes}
                onChange={(e) => setEditItem({...editItem, notes: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowEditDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Item Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>Stock Item Details</DialogTitle>
        <DialogContent>
          {selectedItem && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Item Code"
                  value={selectedItem.itemCode}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Item Name"
                  value={selectedItem.itemName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Location"
                  value={selectedItem.location}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Warehouse"
                  value={selectedItem.warehouse}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Current Stock"
                  value={selectedItem.currentStock.toLocaleString()}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Available Stock"
                  value={selectedItem.availableStock.toLocaleString()}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Unit Price"
                  value={`₹${parseFloat(selectedItem.unitPrice).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedItem.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Location Label
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}