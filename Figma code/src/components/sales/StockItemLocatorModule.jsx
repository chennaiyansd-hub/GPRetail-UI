import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  InputAdornment,
  Avatar,
} from '@mui/material';
import {
  Search as SearchIcon,
  QrCodeScanner as ScanIcon,
  LocationOn as LocationIcon,
  Inventory as InventoryIcon,
  Store as StoreIcon,
  Warehouse as WarehouseIcon,
  CheckCircle as AvailableIcon,
  Cancel as UnavailableIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for stock items
const stockItems = [
  {
    id: 1,
    itemCode: 'CS001',
    itemName: 'Cotton Shirt - White',
    category: 'Shirts',
    brand: 'Premium Cotton',
    size: 'L',
    color: 'White',
    location: 'Store-A, Rack-12, Shelf-3',
    warehouse: 'Main Warehouse',
    stockQuantity: 25,
    reservedQuantity: 5,
    availableQuantity: 20,
    status: 'Available',
    lastUpdated: '2024-01-15 10:30 AM',
  },
  {
    id: 2,
    itemCode: 'SS002',
    itemName: 'Silk Saree - Red',
    category: 'Sarees',
    brand: 'Royal Silk',
    size: 'Free Size',
    color: 'Red',
    location: 'Store-B, Section-5, Display-1',
    warehouse: 'Premium Store',
    stockQuantity: 8,
    reservedQuantity: 3,
    availableQuantity: 5,
    status: 'Low Stock',
    lastUpdated: '2024-01-15 09:45 AM',
  },
  {
    id: 3,
    itemCode: 'DJ003',
    itemName: 'Denim Jeans - Blue',
    category: 'Jeans',
    brand: 'Denim Pro',
    size: '32',
    color: 'Blue',
    location: 'Store-A, Section-2, Rack-8',
    warehouse: 'Main Warehouse',
    stockQuantity: 0,
    reservedQuantity: 0,
    availableQuantity: 0,
    status: 'Out of Stock',
    lastUpdated: '2024-01-14 06:20 PM',
  },
  {
    id: 4,
    itemCode: 'CK004',
    itemName: 'Cotton Kurta - Navy',
    category: 'Kurtas',
    brand: 'Traditional Wear',
    size: 'M',
    color: 'Navy Blue',
    location: 'Store-C, Section-1, Rack-5',
    warehouse: 'Branch Store',
    stockQuantity: 15,
    reservedQuantity: 2,
    availableQuantity: 13,
    status: 'Available',
    lastUpdated: '2024-01-15 11:15 AM',
  },
];

export function StockItemLocatorModule() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('itemCode');
  const [selectedWarehouse, setSelectedWarehouse] = useState('all');
  const [searchResults, setSearchResults] = useState(stockItems);

  const handleSearch = () => {
    if (!searchQuery) {
      setSearchResults(stockItems);
      return;
    }

    const filtered = stockItems.filter(item => {
      const searchValue = searchQuery.toLowerCase();
      switch (searchType) {
        case 'itemCode':
          return item.itemCode.toLowerCase().includes(searchValue);
        case 'itemName':
          return item.itemName.toLowerCase().includes(searchValue);
        case 'category':
          return item.category.toLowerCase().includes(searchValue);
        case 'location':
          return item.location.toLowerCase().includes(searchValue);
        default:
          return true;
      }
    });

    const warehouseFiltered = selectedWarehouse === 'all' 
      ? filtered 
      : filtered.filter(item => item.warehouse === selectedWarehouse);

    setSearchResults(warehouseFiltered);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'success';
      case 'Low Stock':
        return 'warning';
      case 'Out of Stock':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Available':
        return <AvailableIcon />;
      case 'Low Stock':
        return <InfoIcon />;
      case 'Out of Stock':
        return <UnavailableIcon />;
      default:
        return <InfoIcon />;
    }
  };

  const columns = [
    { field: 'itemCode', headerName: 'Item Code', width: 120 },
    { field: 'itemName', headerName: 'Item Name', width: 200 },
    { field: 'category', headerName: 'Category', width: 120 },
    { field: 'size', headerName: 'Size', width: 80 },
    { field: 'color', headerName: 'Color', width: 100 },
    {
      field: 'availableQuantity',
      headerName: 'Available',
      width: 100,
      renderCell: (params) => (
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: params.value > 0 ? '#4caf50' : '#f44336',
          }}
        >
          {params.value}
        </Typography>
      ),
    },
    { field: 'location', headerName: 'Location', width: 200 },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={getStatusColor(params.value)}
          icon={getStatusIcon(params.value)}
        />
      ),
    },
  ];

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Stock Item Locator
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Find exact location of items in warehouses and stores
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  startIcon={<ScanIcon />}
                  size="large"
                >
                  Scan Barcode
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Search Section */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Search Items
              </Typography>
              <Grid container spacing={3} alignItems="end">
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Search By</InputLabel>
                    <Select
                      value={searchType}
                      onChange={(e) => setSearchType(e.target.value)}
                    >
                      <MenuItem value="itemCode">Item Code</MenuItem>
                      <MenuItem value="itemName">Item Name</MenuItem>
                      <MenuItem value="category">Category</MenuItem>
                      <MenuItem value="location">Location</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Search Query"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Warehouse</InputLabel>
                    <Select
                      value={selectedWarehouse}
                      onChange={(e) => setSelectedWarehouse(e.target.value)}
                    >
                      <MenuItem value="all">All Warehouses</MenuItem>
                      <MenuItem value="Main Warehouse">Main Warehouse</MenuItem>
                      <MenuItem value="Premium Store">Premium Store</MenuItem>
                      <MenuItem value="Branch Store">Branch Store</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={1}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleSearch}
                    sx={{ height: 56 }}
                  >
                    Search
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                <InventoryIcon sx={{ fontSize: 40, color: '#388e3c', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                  {searchResults.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Items Found
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                <AvailableIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {searchResults.filter(item => item.status === 'Available').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Available
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                <InfoIcon sx={{ fontSize: 40, color: '#f57c00', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                  {searchResults.filter(item => item.status === 'Low Stock').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Low Stock
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: '#ffeaea' }}>
                <UnavailableIcon sx={{ fontSize: 40, color: '#f44336', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, color: '#f44336' }}>
                  {searchResults.filter(item => item.status === 'Out of Stock').length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Out of Stock
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Search Results */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Search Results ({searchResults.length} items)
              </Typography>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={searchResults}
                  columns={columns}
                  pageSize={10}
                  rowsPerPageOptions={[10]}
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

        {/* Detailed Item Cards */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Item Details
              </Typography>
              <Grid container spacing={3}>
                {searchResults.slice(0, 4).map((item) => (
                  <Grid item xs={12} md={6} lg={3} key={item.id}>
                    <Card variant="outlined" sx={{ height: '100%' }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar
                            sx={{
                              bgcolor: getStatusColor(item.status) === 'success' ? '#4caf50' : 
                                      getStatusColor(item.status) === 'warning' ? '#ff9800' : '#f44336',
                              mr: 2,
                            }}
                          >
                            <InventoryIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {item.itemCode}
                            </Typography>
                            <Chip
                              label={item.status}
                              size="small"
                              color={getStatusColor(item.status)}
                            />
                          </Box>
                        </Box>
                        
                        <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                          {item.itemName}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <LocationIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {item.location}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <WarehouseIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {item.warehouse}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                          <Box textAlign="center">
                            <Typography variant="h6" sx={{ fontWeight: 600, color: '#2196f3' }}>
                              {item.stockQuantity}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Total Stock
                            </Typography>
                          </Box>
                          <Box textAlign="center">
                            <Typography variant="h6" sx={{ fontWeight: 600, color: '#4caf50' }}>
                              {item.availableQuantity}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Available
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}