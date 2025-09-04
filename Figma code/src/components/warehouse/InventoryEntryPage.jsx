import { useState, useCallback } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Toolbar,
  Stack,
  TableContainer,
  Divider,
  InputAdornment,
  AppBar,
  Card,
  CardContent,
  Chip,
  Avatar
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Save as SaveIcon,
  Print as PrintIcon,
  NoteAdd as NewIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Clear as ClearIcon,
  Close as CloseIcon,
  LocationOn as LocationIcon,
  Email as EmailIcon,
  Settings as AttributesIcon,
  CheckCircle as SavedIcon,
  FirstPage as FirstPageIcon,
  LastPage as LastPageIcon,
  NavigateBefore as PrevIcon,
  NavigateNext as NextIcon
} from '@mui/icons-material';

// Import the reference image
import inventoryReference from 'figma:asset/b161124b3634113d751ac6b945249e25b6cde16b.png';

export function InventoryEntryPage({ themeSettings, onNavigationChange, onBack }) {
  // Product form state - Left Column
  const [productData, setProductData] = useState({
    product: 'BABA SUIT',
    brand: '',
    color: '',
    hsnCode: '',
    sTax: 'GST 5-12 %',
    pattern: '',
    style: '',
    fit: '',
    sleeve: '',
    type: '',
    material: '',
    pdPercent: '',
    pdValue: '',
    buyingPrice: '',
    sDiscount: '',
    pTax: '',
    sTaxValue: '',
    poList: '',
    lastPrice: '100'
  });

  // Right column header state
  const [headerData, setHeaderData] = useState({
    supplier: 'S.No',
    market: 'MARKET',
    itemValue: '101,840.00',
    total: '106,812.00'
  });

  // Item entry row state
  const [itemEntry, setItemEntry] = useState({
    sNo: '2',
    size: 'Jump',
    designNo: '123',
    qty: 'Qty',
    cost: 'Cost',
    marginDP: '47',
    sale: 'margin',
    mrp: 'Selling Pr',
    distPercent: 'MRP',
    final: 'salesDisc'
  });

  // Data table state
  const [tableData, setTableData] = useState([
    {
      id: 1,
      sNo: 'S.No',
      designId: 'DesignId',
      hsn: 'HSN',
      qty: 'Qty',
      cost: 'Cost',
      mrp: 'MRP',
      price: 'Price',
      dPrice: 'D.Price',
      amount: 'Amount'
    },
    {
      id: 2,
      sNo: '',
      designId: 'BABA SUIT',
      hsn: '123',
      qty: '10',
      cost: '290.00',
      mrp: '545.00',
      price: '545.00',
      dPrice: 'Null',
      amount: '2,900.00'
    }
  ]);

  // Summary state
  const [summaryData, setSummaryData] = useState({
    total: '5,025.00',
    taxable: '2,500.00',
    tax: '125.00',
    discount: '0.00',
    qty: '10.00',
    status: ''
  });

  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalRows: 1,
    rowsPerPage: 10
  });

  // Handle form field changes
  const handleInputChange = useCallback((section, field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    
    switch (section) {
      case 'product':
        setProductData(prev => ({ ...prev, [field]: value }));
        break;
      case 'header':
        setHeaderData(prev => ({ ...prev, [field]: value }));
        break;
      case 'item':
        setItemEntry(prev => ({ ...prev, [field]: value }));
        break;
      case 'summary':
        setSummaryData(prev => ({ ...prev, [field]: value }));
        break;
    }
  }, []);

  // Handle form actions
  const handleNew = () => {
    setProductData({
      product: '',
      brand: '',
      color: '',
      hsnCode: '',
      sTax: '',
      pattern: '',
      style: '',
      fit: '',
      sleeve: '',
      type: '',
      material: '',
      pdPercent: '',
      pdValue: '',
      buyingPrice: '',
      sDiscount: '',
      pTax: '',
      sTaxValue: '',
      poList: '',
      lastPrice: ''
    });
    setTableData([]);
  };

  const handleSave = () => {
    console.log('Saving inventory entry:', { productData, headerData, itemEntry, tableData });
    alert('Inventory entry saved successfully!');
  };

  const handleSearch = () => {
    console.log('Opening search dialog');
    alert('Search functionality would open here');
  };

  const handleAttributes = () => {
    console.log('Opening attributes dialog');
    alert('Attributes dialog would open here');
  };

  // Add item to table
  const handleAddItem = () => {
    const newItem = {
      id: Date.now(),
      sNo: tableData.length,
      designId: productData.product || 'New Item',
      hsn: productData.hsnCode,
      qty: itemEntry.qty,
      cost: itemEntry.cost,
      mrp: itemEntry.mrp,
      price: itemEntry.sale,
      dPrice: itemEntry.distPercent,
      amount: (parseFloat(itemEntry.qty || 0) * parseFloat(itemEntry.cost || 0)).toFixed(2)
    };
    
    setTableData(prev => [...prev, newItem]);
    alert('Item added to inventory!');
  };

  const handlePOList = () => {
    console.log('Opening PO List');
    alert('Purchase Order List would open here');
  };

  // Pagination handlers
  const handleFirstPage = () => setPagination(prev => ({ ...prev, currentPage: 1 }));
  const handlePrevPage = () => setPagination(prev => ({ ...prev, currentPage: Math.max(1, prev.currentPage - 1) }));
  const handleNextPage = () => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }));
  const handleLastPage = () => setPagination(prev => ({ ...prev, currentPage: Math.ceil(prev.totalRows / prev.rowsPerPage) }));

  // Dropdown options
  const productOptions = ['BABA SUIT', 'KURTA SET', 'SHIRT PIECE'];
  const sizeOptions = ['Jump', 'Small', 'Medium', 'Large', 'XL'];
  const taxOptions = ['GST 5-12 %', 'GST 18%', 'GST 28%'];
  const statusOptions = ['Draft', 'Pending', 'Approved', 'Completed'];

  return (
    <Box sx={{ 
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#ffffff',
      overflow: 'hidden'
    }}>
      {/* Top Action Bar */}
      <Box sx={{ 
        backgroundColor: '#f8f9fa',
        borderBottom: '1px solid #e0e0e0',
        px: 1,
        py: 0.25,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '32px',
        flexShrink: 0
      }}>
        {/* Title */}
        <Typography sx={{ 
          fontSize: '0.875rem', 
          fontWeight: 600, 
          color: '#2c2c2c' 
        }}>
          Warehouse / Inventory Entry
        </Typography>
        
        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          {/* Last Saved Status */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mr: 1 }}>
            <SavedIcon sx={{ fontSize: 12, color: '#4caf50' }} />
            <Typography sx={{ fontSize: '0.6rem', color: '#666' }}>
              Last Saved
            </Typography>
          </Box>
          
          <Button
            variant="outlined"
            startIcon={<AttributesIcon sx={{ fontSize: 12 }} />}
            onClick={handleAttributes}
            size="small"
            sx={{ 
              minWidth: 70,
              height: 22,
              fontSize: '0.6rem',
              borderColor: '#d0d0d0',
              color: '#666',
              textTransform: 'none',
              px: 0.75,
              '&:hover': { 
                borderColor: '#999',
                backgroundColor: '#f5f5f5'
              }
            }}
          >
            Attributes
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<NewIcon sx={{ fontSize: 12 }} />}
            onClick={handleNew}
            size="small"
            sx={{ 
              minWidth: 50,
              height: 22,
              fontSize: '0.6rem',
              borderColor: '#d0d0d0',
              color: '#666',
              textTransform: 'none',
              px: 0.75,
              '&:hover': { 
                borderColor: '#999',
                backgroundColor: '#f5f5f5'
              }
            }}
          >
            New
          </Button>
          <Button
            variant="outlined"
            startIcon={<SaveIcon sx={{ fontSize: 12 }} />}
            onClick={handleSave}
            size="small"
            sx={{ 
              minWidth: 50,
              height: 22,
              fontSize: '0.6rem',
              borderColor: '#d0d0d0',
              color: '#666',
              textTransform: 'none',
              px: 0.75,
              '&:hover': { 
                borderColor: '#999',
                backgroundColor: '#f5f5f5'
              }
            }}
          >
            Save
          </Button>
          <Button
            variant="outlined"
            startIcon={<SearchIcon sx={{ fontSize: 12 }} />}
            onClick={handleSearch}
            size="small"
            sx={{ 
              minWidth: 60,
              height: 22,
              fontSize: '0.6rem',
              borderColor: '#d0d0d0',
              color: '#666',
              textTransform: 'none',
              px: 0.75,
              '&:hover': { 
                borderColor: '#999',
                backgroundColor: '#f5f5f5'
              }
            }}
          >
            Search
          </Button>
        </Box>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ 
        flex: 1,
        display: 'flex',
        overflow: 'hidden',
        minHeight: 0
      }}>
        {/* Left Column (40%) - Product Attributes Form */}
        <Box sx={{ 
          flex: '0 0 40%',
          display: 'flex',
          flexDirection: 'column',
          p: 0.5,
          pr: 0.25,
          overflow: 'hidden',
          borderRight: '1px solid #e0e0e0'
        }}>
          <Box sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1, 
            p: 0.75,
            flex: 1,
            overflow: 'auto'
          }}>
            <Stack spacing={0.75}>
              {/* Product */}
              <Box>
                <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Product
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={productData.product}
                    onChange={handleInputChange('product', 'product')}
                    sx={{ height: 24, fontSize: '0.65rem' }}
                    displayEmpty
                    endAdornment={productData.product && (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setProductData(prev => ({ ...prev, product: '' }))}
                          sx={{ p: 0.1, mr: 0.5 }}
                        >
                          <CloseIcon sx={{ fontSize: 10 }} />
                        </IconButton>
                      </InputAdornment>
                    )}
                  >
                    {productOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Brand | Color */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Brand
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.brand}
                    onChange={handleInputChange('product', 'brand')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.brand && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, brand: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Color
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.color}
                    onChange={handleInputChange('product', 'color')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.color && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, color: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
              </Grid>

              {/* HSN Code | S.Tax */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    HSN Code
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.hsnCode}
                    onChange={handleInputChange('product', 'hsnCode')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.hsnCode && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, hsnCode: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    S.Tax
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      value={productData.sTax}
                      onChange={handleInputChange('product', 'sTax')}
                      sx={{ height: 24, fontSize: '0.65rem' }}
                      displayEmpty
                      endAdornment={productData.sTax && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, sTax: '' }))}
                            sx={{ p: 0.1, mr: 0.5 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )}
                    >
                      {taxOptions.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Pattern | Style */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Pattern
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.pattern}
                    onChange={handleInputChange('product', 'pattern')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.pattern && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, pattern: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Style
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.style}
                    onChange={handleInputChange('product', 'style')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.style && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, style: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
              </Grid>

              {/* Fit | Sleeve */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Fit
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.fit}
                    onChange={handleInputChange('product', 'fit')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.fit && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, fit: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Sleeve
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.sleeve}
                    onChange={handleInputChange('product', 'sleeve')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.sleeve && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, sleeve: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
              </Grid>

              {/* Type | Material */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Type
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.type}
                    onChange={handleInputChange('product', 'type')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.type && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, type: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Material
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.material}
                    onChange={handleInputChange('product', 'material')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.material && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, material: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
              </Grid>

              {/* P.D % | P.D V */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    P.D %
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.pdPercent}
                    onChange={handleInputChange('product', 'pdPercent')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    InputProps={{
                      endAdornment: productData.pdPercent && (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setProductData(prev => ({ ...prev, pdPercent: '' }))}
                            sx={{ p: 0.1 }}
                          >
                            <CloseIcon sx={{ fontSize: 10 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    P.D V
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.pdValue}
                    onChange={handleInputChange('product', 'pdValue')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>

              {/* Buying Price | S.Discount */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Buying Price
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="buying price"
                    value={productData.buyingPrice}
                    onChange={handleInputChange('product', 'buyingPrice')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    S.Discount
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.sDiscount}
                    onChange={handleInputChange('product', 'sDiscount')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>

              {/* P.Tax | S.Tax */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    P.Tax
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.pTax}
                    onChange={handleInputChange('product', 'pTax')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    S.Tax
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={productData.sTaxValue}
                    onChange={handleInputChange('product', 'sTaxValue')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>

              {/* P.O List | Last Price */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    P.O List
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="P.O List"
                      value={productData.poList}
                      onChange={handleInputChange('product', 'poList')}
                      sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    />
                    <Button
                      variant="contained"
                      size="small"
                      onClick={handlePOList}
                      sx={{
                        height: 24,
                        minWidth: 24,
                        px: 0.5,
                        backgroundColor: '#4caf50',
                        color: '#ffffff',
                        fontSize: '0.55rem',
                        '&:hover': { backgroundColor: '#45a049' }
                      }}
                    >
                      ✓
                    </Button>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Last Price
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                    <TextField
                      fullWidth
                      size="small"
                      value={productData.lastPrice}
                      onChange={handleInputChange('product', 'lastPrice')}
                      sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                    />
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        height: 24,
                        minWidth: 24,
                        px: 0.5,
                        backgroundColor: '#42a5f5',
                        color: '#ffffff',
                        fontSize: '0.55rem',
                        '&:hover': { backgroundColor: '#2196f3' }
                      }}
                    >
                      ○
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Stack>
          </Box>
        </Box>

        {/* Right Column (60%) - Item Entry and Table */}
        <Box sx={{ 
          flex: '0 0 60%',
          display: 'flex',
          flexDirection: 'column',
          p: 0.5,
          pl: 0.25,
          overflow: 'hidden'
        }}>
          <Stack spacing={0.5} sx={{ flex: 1, minHeight: 0 }}>
            {/* Header Row - Supplier, Market, Values */}
            <Box sx={{ 
              border: '1px solid #e0e0e0', 
              borderRadius: 1, 
              p: 0.75,
              backgroundColor: '#f8f9fa',
              flexShrink: 0
            }}>
              <Grid container spacing={1} alignItems="center">
                <Grid item xs={2}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    SUPPLIER
                  </Typography>
                  <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#2c2c2c' }}>
                    {headerData.supplier}
                  </Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    MARKET
                  </Typography>
                  <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#2c2c2c' }}>
                    {headerData.market}
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Item Value
                  </Typography>
                  <Typography sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#42a5f5' }}>
                    {headerData.itemValue}
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Total
                  </Typography>
                  <Typography sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#4caf50' }}>
                    {headerData.total}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            {/* Item Input Row */}
            <Box sx={{ 
              border: '1px solid #e0e0e0', 
              borderRadius: 1, 
              p: 0.5,
              flexShrink: 0,
              backgroundColor: '#ffffff'
            }}>
              <Grid container spacing={0.5} alignItems="end">
                <Grid item xs={1}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>S.No</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.sNo}
                    onChange={handleInputChange('item', 'sNo')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1.2}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Size</Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      value={itemEntry.size}
                      onChange={handleInputChange('item', 'size')}
                      sx={{ height: 20, fontSize: '0.55rem' }}
                      endAdornment={
                        <InputAdornment position="end">
                          <IconButton size="small" sx={{ p: 0.1, mr: 0.5 }}>
                            <CloseIcon sx={{ fontSize: 8 }} />
                          </IconButton>
                        </InputAdornment>
                      }
                    >
                      {sizeOptions.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: '0.55rem' }}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={1.3}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Design No</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.designNo}
                    onChange={handleInputChange('item', 'designNo')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Qty</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.qty}
                    onChange={handleInputChange('item', 'qty')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Cost</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.cost}
                    onChange={handleInputChange('item', 'cost')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1.2}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Margin %DP</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.marginDP}
                    onChange={handleInputChange('item', 'marginDP')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Sale</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.sale}
                    onChange={handleInputChange('item', 'sale')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>MRP</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.mrp}
                    onChange={handleInputChange('item', 'mrp')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Dist%</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.distPercent}
                    onChange={handleInputChange('item', 'distPercent')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={1}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Final</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={itemEntry.final}
                    onChange={handleInputChange('item', 'final')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                  />
                </Grid>
                
                <Grid item xs={0.3}>
                  <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Add</Typography>
                  <IconButton
                    size="small"
                    onClick={handleAddItem}
                    sx={{
                      height: 20,
                      width: 20,
                      backgroundColor: '#42a5f5',
                      color: '#ffffff',
                      borderRadius: 1,
                      '&:hover': { backgroundColor: '#2196f3' }
                    }}
                  >
                    <AddIcon sx={{ fontSize: 12 }} />
                  </IconButton>
                </Grid>
              </Grid>
            </Box>

            {/* Data Table */}
            <Box sx={{ 
              border: '1px solid #e0e0e0', 
              borderRadius: 1,
              flex: 1,
              minHeight: 0,
              display: 'flex',
              flexDirection: 'column'
            }}>
              <TableContainer sx={{ flex: 1, minHeight: 0 }}>
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#4fc3f7' }}>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>S.No</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>DesignId</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>HSN</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Qty</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Cost</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>MRP</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Price</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>D.Price</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Amount</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableData.map((item, index) => (
                      <TableRow 
                        key={item.id} 
                        hover
                        sx={{ 
                          backgroundColor: index === 1 ? '#e3f2fd' : 'transparent',
                          '&:hover': { backgroundColor: 'rgba(66, 165, 245, 0.04)' }
                        }}
                      >
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{item.sNo}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5, fontWeight: index === 1 ? 600 : 400 }}>{item.designId}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{item.hsn}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{item.qty}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{item.cost}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{item.mrp}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{item.price}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{item.dPrice}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5, fontWeight: index === 1 ? 600 : 400 }}>{item.amount}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>
                          {index === 1 && (
                            <Box sx={{ display: 'flex', gap: 0.25 }}>
                              <IconButton 
                                size="small" 
                                sx={{ 
                                  p: 0.1, 
                                  backgroundColor: '#f44336', 
                                  color: '#ffffff',
                                  width: 16,
                                  height: 16,
                                  '&:hover': { backgroundColor: '#d32f2f' }
                                }}
                              >
                                <DeleteIcon sx={{ fontSize: 8 }} />
                              </IconButton>
                              <IconButton 
                                size="small" 
                                sx={{ 
                                  p: 0.1, 
                                  backgroundColor: '#42a5f5', 
                                  color: '#ffffff',
                                  width: 16,
                                  height: 16,
                                  '&:hover': { backgroundColor: '#2196f3' }
                                }}
                              >
                                <EditIcon sx={{ fontSize: 8 }} />
                              </IconButton>
                              <IconButton 
                                size="small" 
                                sx={{ 
                                  p: 0.1, 
                                  backgroundColor: '#ff9800', 
                                  color: '#ffffff',
                                  width: 16,
                                  height: 16,
                                  '&:hover': { backgroundColor: '#f57c00' }
                                }}
                              >
                                <LocationIcon sx={{ fontSize: 8 }} />
                              </IconButton>
                              <IconButton 
                                size="small" 
                                sx={{ 
                                  p: 0.1, 
                                  backgroundColor: '#9e9e9e', 
                                  color: '#ffffff',
                                  width: 16,
                                  height: 16,
                                  '&:hover': { backgroundColor: '#757575' }
                                }}
                              >
                                <EmailIcon sx={{ fontSize: 8 }} />
                              </IconButton>
                            </Box>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              
              {/* Pagination Controls */}
              <Box sx={{ 
                borderTop: '1px solid #e0e0e0',
                p: 0.5,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#f8f9fa',
                flexShrink: 0
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <IconButton size="small" onClick={handleFirstPage} sx={{ p: 0.25 }}>
                    <FirstPageIcon sx={{ fontSize: 12 }} />
                  </IconButton>
                  <IconButton size="small" onClick={handlePrevPage} sx={{ p: 0.25 }}>
                    <PrevIcon sx={{ fontSize: 12 }} />
                  </IconButton>
                  <IconButton size="small" onClick={handleNextPage} sx={{ p: 0.25 }}>
                    <NextIcon sx={{ fontSize: 12 }} />
                  </IconButton>
                  <IconButton size="small" onClick={handleLastPage} sx={{ p: 0.25 }}>
                    <LastPageIcon sx={{ fontSize: 12 }} />
                  </IconButton>
                </Box>
                
                <Typography sx={{ fontSize: '0.55rem', color: '#666' }}>
                  Showing all {pagination.totalRows} rows
                </Typography>
              </Box>
            </Box>

            {/* Summary Row */}
            <Box sx={{ 
              border: '1px solid #e0e0e0', 
              borderRadius: 1, 
              p: 0.75,
              backgroundColor: '#f8f9fa',
              flexShrink: 0
            }}>
              <Grid container spacing={1} alignItems="center">
                <Grid item xs={1.5}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 600 }}>
                    TOTAL
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#4caf50' }}>
                    {summaryData.total}
                  </Typography>
                </Grid>
                <Grid item xs={1.5}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 600 }}>
                    Taxable
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#f44336' }}>
                    {summaryData.taxable}
                  </Typography>
                </Grid>
                <Grid item xs={1.5}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 600 }}>
                    Tax
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#42a5f5' }}>
                    {summaryData.tax}
                  </Typography>
                </Grid>
                <Grid item xs={1.5}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 600 }}>
                    Discount
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#ff9800' }}>
                    {summaryData.discount}
                  </Typography>
                </Grid>
                <Grid item xs={1.5}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 600 }}>
                    Qty
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#2c2c2c' }}>
                    {summaryData.qty}
                  </Typography>
                </Grid>
                <Grid item xs={4.5}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 600 }}>
                    Status
                  </Typography>
                  <FormControl size="small" sx={{ minWidth: 120 }}>
                    <Select
                      value={summaryData.status}
                      onChange={handleInputChange('summary', 'status')}
                      sx={{ height: 24, fontSize: '0.65rem' }}
                      displayEmpty
                    >
                      <MenuItem value="" sx={{ fontSize: '0.65rem' }}>
                        <em>Select Status</em>
                      </MenuItem>
                      {statusOptions.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}