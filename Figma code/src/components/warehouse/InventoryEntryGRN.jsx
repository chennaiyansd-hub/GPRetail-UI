import { useState, useRef } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Divider,
  Card,
  CardContent,
  InputAdornment,
  Autocomplete,
  Breadcrumbs,
  Link,
  Toolbar,
  Stack,
  Alert,
  AppBar,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Search,
  Add,
  Remove,
  Clear,
  Settings,
  History,
  FileCopy,
  Print,
  Download,
  Warehouse,
  Inventory,
  MoreVert,
  Edit,
  Delete,
  Calculate,
  Analytics,
  Visibility,
  ViewList,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Sample GRN data for the enhanced view
const generateGRNData = (count = 100) => {
  const products = ['BABA SUIT', 'DESIGNER SUIT', 'COTTON SUIT', 'SILK SAREE', 'DESIGNER LEHENGA'];
  const suppliers = ['ABC Textiles', 'Fashion Suppliers Ltd', 'Cloth Mart', 'Textile World', 'Premium Fabrics'];
  const statuses = ['Draft', 'Received', 'Partially Received', 'Completed', 'Cancelled'];
  
  return Array.from({ length: count }, (_, index) => ({
    id: `GRN${String(index + 1).padStart(4, '0')}`,
    grnNo: `GRN-2024-${String(index + 1).padStart(4, '0')}`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    productName: products[Math.floor(Math.random() * products.length)],
    supplierName: suppliers[Math.floor(Math.random() * suppliers.length)],
    poNo: `PO-2024-${String(Math.floor(Math.random() * 1000) + 1).padStart(4, '0')}`,
    quantity: Math.floor(Math.random() * 100) + 1,
    receivedQty: Math.floor(Math.random() * 100) + 1,
    unitPrice: (Math.random() * 2000 + 500).toFixed(2),
    totalValue: 0,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    location: 'Main Warehouse',
    createdBy: ['Admin User', 'Operator', 'Manager'][Math.floor(Math.random() * 3)],
  })).map(item => {
    item.totalValue = (item.receivedQty * parseFloat(item.unitPrice)).toFixed(2);
    return item;
  });
};

export function InventoryEntryGRN({ onBack }) {
  const [viewMode, setViewMode] = useState('form'); // 'form' or 'list'
  const [grnData, setGrnData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedGRN, setSelectedGRN] = useState(null);
  
  const [formData, setFormData] = useState({
    // Product Details
    product: 'SABA SUIT',
    brand: '',
    color: '',
    hsnCode: '',
    pattern: '',
    fit: '',
    type: '',
    pdPercent: '',
    buyingPrice: '',
    pTax: '',
    sTax: '',
    pdList: '',
    
    // Supplier & Market
    supplier: '',
    market: '',
    
    // Totals
    itemValue: 101840.00,
    total: 106012.00
  });

  const [items, setItems] = useState([
    {
      id: 1,
      sNo: 1,
      size: 'Jumbo',
      designNo: 'Design No',
      hsn: '',
      qty: '',
      cost: '',
      mrp: '',
      price: '',
      dPrice: '',
      amount: '',
      margin: '',
      saleMrp: '',
      distPercent: 0,
      final: 0
    }
  ]);

  const [totals, setTotals] = useState({
    total: 0.00,
    taxable: 0.00,
    tax: 0.00,
    discount: 0.00,
    qty: '0.00/1.73t'
  });

  // Load GRN data when switching to list view
  React.useEffect(() => {
    if (viewMode === 'list') {
      setLoading(true);
      setTimeout(() => {
        const data = generateGRNData();
        setGrnData(data);
        setLoading(false);
      }, 1000);
    }
  }, [viewMode]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    };
    setItems(updatedItems);
    calculateTotals(updatedItems);
  };

  const addNewRow = () => {
    const newItem = {
      id: items.length + 1,
      sNo: items.length + 1,
      size: '',
      designNo: '',
      hsn: '',
      qty: '',
      cost: '',
      mrp: '',
      price: '',
      dPrice: '',
      amount: '',
      margin: '',
      saleMrp: '',
      distPercent: 0,
      final: 0
    };
    setItems([...items, newItem]);
  };

  const removeRow = (index) => {
    if (items.length > 1) {
      const updatedItems = items.filter((_, i) => i !== index);
      setItems(updatedItems);
      calculateTotals(updatedItems);
    }
  };

  const calculateTotals = (itemList) => {
    const total = itemList.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    setTotals(prev => ({
      ...prev,
      total: total.toFixed(2),
      taxable: (total * 0.9).toFixed(2),
      tax: (total * 0.1).toFixed(2)
    }));
  };

  // Enhanced DataGrid handlers
  const handleViewGRN = (grn) => {
    console.log('✅ VIEW ACTION WORKING - GRN:', grn.grnNo);
    setSelectedGRN(grn);
    setShowViewDialog(true);
  };

  const handleEditGRN = (grn) => {
    console.log('✅ EDIT ACTION WORKING - GRN:', grn.grnNo);
    // Switch to form mode and load data
    setViewMode('form');
    alert(`Loading GRN ${grn.grnNo} for editing...`);
  };

  const handleDeleteGRN = (grn) => {
    console.log('✅ DELETE ACTION WORKING - GRN:', grn.grnNo);
    if (confirm(`Are you sure you want to delete GRN ${grn.grnNo}?`)) {
      alert(`GRN ${grn.grnNo} has been deleted`);
    }
  };

  const handlePrintGRN = (grn) => {
    console.log('✅ PRINT ACTION WORKING - GRN:', grn.grnNo);
    alert(`Sending GRN ${grn.grnNo} to printer...`);
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected GRN entries`);
  };

  // DataGrid action handlers
  const actionHandlers = {
    onView: handleViewGRN,
    onEdit: handleEditGRN,
    onPrint: handlePrintGRN,
    onDelete: handleDeleteGRN,
  };

  // Column definitions for GRN data
  const columns = [
    {
      field: 'grnNo',
      headerName: 'GRN No',
      width: 130,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 120,
      type: 'date',
    },
    {
      field: 'productName',
      headerName: 'Product',
      width: 180,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.location}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'supplierName',
      headerName: 'Supplier',
      width: 160,
    },
    {
      field: 'poNo',
      headerName: 'PO No',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'quantity',
      headerName: 'Ordered Qty',
      width: 100,
      type: 'number',
      align: 'right',
      headerAlign: 'right',
    },
    {
      field: 'receivedQty',
      headerName: 'Received Qty',
      width: 120,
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
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
          ₹{parseFloat(params.value).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'totalValue',
      headerName: 'Total Value',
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
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'Completed' ? 'success' : params.value === 'Draft' ? 'default' : 'warning'}
          size="small"
        />
      ),
    },
    {
      field: 'createdBy',
      headerName: 'Created By',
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
      tooltip: 'GRN Analytics',
      onClick: () => alert('GRN analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'GRN Settings',
      onClick: () => alert('GRN settings coming soon!'),
    },
  ];

  const brandOptions = ['Brand A', 'Brand B', 'Brand C', 'Premium Brand'];
  const colorOptions = ['Red', 'Blue', 'Green', 'White', 'Black', 'Multi Color'];
  const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Jumbo', 'Free Size'];
  const supplierOptions = ['Supplier 1', 'Supplier 2', 'Supplier 3', 'Supplier 4'];

  const grnSummary = {
    totalGRNs: grnData.length,
    completed: grnData.filter(item => item.status === 'Completed').length,
    pending: grnData.filter(item => item.status === 'Draft').length,
    totalValue: grnData.reduce((sum, item) => sum + parseFloat(item.totalValue), 0),
  };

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
              <Breadcrumbs aria-label="breadcrumb" sx={{ fontSize: '0.875rem' }}>
                <Link 
                  color="inherit" 
                  href="#" 
                  onClick={onBack}
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 0.5,
                    color: '#42a5f5',
                    textDecoration: 'none',
                    '&:hover': { textDecoration: 'underline' }
                  }}
                >
                  <Warehouse sx={{ fontSize: 16 }} />
                  Warehouse
                </Link>
                <Typography color="text.primary" sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 0.5,
                  fontSize: '0.875rem',
                  fontWeight: 500
                }}>
                  <Inventory sx={{ fontSize: 16 }} />
                  Inventory Entry (GRN)
                </Typography>
              </Breadcrumbs>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {viewMode === 'form' ? 'Goods Received Note (GRN) Entry' : 'Right-click table headers for column options'}
              </Typography>
            </Box>
          </Box>
          
          <Stack direction="row" spacing={1}>
            <Button
              variant={viewMode === 'form' ? 'contained' : 'outlined'}
              size="small"
              startIcon={<Add />}
              onClick={() => setViewMode('form')}
              sx={{ minWidth: 'auto' }}
            >
              New Entry
            </Button>
            <Button
              variant={viewMode === 'list' ? 'contained' : 'outlined'}
              size="small"
              startIcon={<ViewList />}
              onClick={() => setViewMode('list')}
              sx={{ minWidth: 'auto' }}
            >
              View All
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<History />}
              sx={{ minWidth: 'auto' }}
            >
              Last Saved
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Settings />}
              sx={{ minWidth: 'auto' }}
            >
              Attributes
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<Save />}
              color="success"
              sx={{ minWidth: 'auto' }}
            >
              Save
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Search />}
              sx={{ minWidth: 'auto' }}
            >
              Search
            </Button>
          </Stack>
        </Box>
      </Paper>

      {/* Main Content */}
      {viewMode === 'form' ? (
        // Form View (Original Form)
        <Box sx={{ flex: 1, overflow: 'hidden', p: 2, backgroundColor: '#f8f9fa' }}>
          <Grid container spacing={2} sx={{ height: '100%' }}>
            {/* Left Panel - Product Details */}
            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%', overflow: 'auto' }}>
                <CardContent sx={{ p: 2 }}>
                  {/* Product Section */}
                  <Typography variant="h6" sx={{ 
                    color: '#2c2c2c', 
                    fontWeight: 600, 
                    mb: 2,
                    borderBottom: '2px solid #42a5f5',
                    pb: 1
                  }}>
                    Product
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Product Name"
                        value={formData.product}
                        onChange={(e) => handleInputChange('product', e.target.value)}
                        size="small"
                        sx={{ mb: 1 }}
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <Autocomplete
                        size="small"
                        options={brandOptions}
                        value={formData.brand}
                        onChange={(event, newValue) => handleInputChange('brand', newValue)}
                        renderInput={(params) => (
                          <TextField {...params} label="Brand" />
                        )}
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <Autocomplete
                        size="small"
                        options={colorOptions}
                        value={formData.color}
                        onChange={(event, newValue) => handleInputChange('color', newValue)}
                        renderInput={(params) => (
                          <TextField {...params} label="Color" />
                        )}
                      />
                    </Grid>
                    
                    {/* Add more form fields as needed... */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Buying Price"
                        value={formData.buyingPrice}
                        onChange={(e) => handleInputChange('buyingPrice', e.target.value)}
                        size="small"
                        type="number"
                        InputProps={{
                          startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                        }}
                      />
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 3 }} />

                  {/* Supplier Section */}
                  <Typography variant="h6" sx={{ 
                    color: '#2c2c2c', 
                    fontWeight: 600, 
                    mb: 2,
                    borderBottom: '2px solid #4caf50',
                    pb: 1
                  }}>
                    SUPPLIER
                  </Typography>
                  
                  <Autocomplete
                    size="small"
                    options={supplierOptions}
                    value={formData.supplier}
                    onChange={(event, newValue) => handleInputChange('supplier', newValue)}
                    renderInput={(params) => (
                      <TextField {...params} label="Select Supplier" />
                    )}
                    sx={{ mb: 2 }}
                  />

                  <Box sx={{ mt: 3, p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">
                          Item Value
                        </Typography>
                        <Typography variant="h6" color="primary">
                          ₹{formData.itemValue.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="text.secondary">
                          Total
                        </Typography>
                        <Typography variant="h6" color="success.main">
                          ₹{formData.total.toLocaleString()}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Right Panel - Items Grid */}
            <Grid item xs={12} md={8}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 0 }}>
                  {/* Items Table Header */}
                  <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Item Details
                      </Typography>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Add />}
                        onClick={addNewRow}
                      >
                        Add Row
                      </Button>
                    </Stack>
                  </Box>

                  {/* Table Container */}
                  <TableContainer sx={{ flex: 1, overflow: 'auto' }}>
                    <Table stickyHeader size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ minWidth: 60, backgroundColor: '#f5f7fa', fontWeight: 600 }}>S.No</TableCell>
                          <TableCell sx={{ minWidth: 100, backgroundColor: '#f5f7fa', fontWeight: 600 }}>Size</TableCell>
                          <TableCell sx={{ minWidth: 120, backgroundColor: '#f5f7fa', fontWeight: 600 }}>Design No</TableCell>
                          <TableCell sx={{ minWidth: 80, backgroundColor: '#f5f7fa', fontWeight: 600 }}>Qty</TableCell>
                          <TableCell sx={{ minWidth: 100, backgroundColor: '#f5f7fa', fontWeight: 600 }}>Cost</TableCell>
                          <TableCell sx={{ minWidth: 100, backgroundColor: '#f5f7fa', fontWeight: 600 }}>MRP</TableCell>
                          <TableCell sx={{ width: 60, backgroundColor: '#f5f7fa', fontWeight: 600 }}>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {items.map((item, index) => (
                          <TableRow key={item.id} sx={{ '&:hover': { backgroundColor: '#f8f9fa' } }}>
                            <TableCell>{item.sNo}</TableCell>
                            <TableCell>
                              <Autocomplete
                                size="small"
                                options={sizeOptions}
                                value={item.size}
                                onChange={(event, newValue) => handleItemChange(index, 'size', newValue)}
                                renderInput={(params) => (
                                  <TextField {...params} variant="standard" />
                                )}
                                sx={{ minWidth: 80 }}
                              />
                            </TableCell>
                            <TableCell>
                              <TextField
                                variant="standard"
                                value={item.designNo}
                                onChange={(e) => handleItemChange(index, 'designNo', e.target.value)}
                                size="small"
                                sx={{ minWidth: 100 }}
                              />
                            </TableCell>
                            <TableCell>
                              <TextField
                                variant="standard"
                                type="number"
                                value={item.qty}
                                onChange={(e) => handleItemChange(index, 'qty', e.target.value)}
                                size="small"
                                sx={{ width: 70 }}
                              />
                            </TableCell>
                            <TableCell>
                              <TextField
                                variant="standard"
                                type="number"
                                value={item.cost}
                                onChange={(e) => handleItemChange(index, 'cost', e.target.value)}
                                size="small"
                                sx={{ width: 80 }}
                              />
                            </TableCell>
                            <TableCell>
                              <TextField
                                variant="standard"
                                type="number"
                                value={item.mrp}
                                onChange={(e) => handleItemChange(index, 'mrp', e.target.value)}
                                size="small"
                                sx={{ width: 80 }}
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => removeRow(index)}
                                disabled={items.length === 1}
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      ) : (
        // List View with Enhanced DataGrid
        <Box sx={{ flex: 1, p: 3, backgroundColor: '#f8f9fa' }}>
          {/* Summary Cards */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Inventory sx={{ color: 'primary.main', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {grnSummary.totalGRNs}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Total GRNs
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Check sx={{ color: 'success.main', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {grnSummary.completed}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Completed
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Calculate sx={{ color: 'warning.main', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {grnSummary.pending}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Pending
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Analytics sx={{ color: 'info.main', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      ₹{grnSummary.totalValue.toLocaleString()}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Value
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Enhanced DataGrid with Header Right-Click */}
          <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
            <EnhancedDataGrid
              rows={grnData}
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
              onRowClick={(params) => console.log('Row clicked:', params.row.grnNo)}
              onRowDoubleClick={(params) => handleViewGRN(params.row)}
            />
          </Paper>
        </Box>
      )}

      {/* View GRN Dialog */}
      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>GRN Details</DialogTitle>
        <DialogContent>
          {selectedGRN && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="GRN No"
                  value={selectedGRN.grnNo}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Product Name"
                  value={selectedGRN.productName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Supplier"
                  value={selectedGRN.supplierName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedGRN.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Total Value"
                  value={`₹${parseFloat(selectedGRN.totalValue).toLocaleString()}`}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Created By"
                  value={selectedGRN.createdBy}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print GRN
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}