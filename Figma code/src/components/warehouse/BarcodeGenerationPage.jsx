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
  NavigateNext as NextIcon,
  RemoveCircle as RemoveBarcodeIcon,
  Update as UpdatePriceIcon,
  Receipt as PrintBillIcon,
  QrCode as ChooseBarcodeIcon,
  Image as ImagesIcon
} from '@mui/icons-material';

// Import the reference image
import barcodeReference from 'figma:asset/7f463cbf314c77cf133129abd4093ec116d9d97e.png';

export function BarcodeGenerationPage({ themeSettings, onNavigationChange, onBack }) {
  // Table data state - matching the reference image exactly
  const [tableData, setTableData] = useState([
    {
      id: 1,
      selected: false,
      sNo: 1,
      productName: 'accer',
      size: '30',
      design: '100',
      qty: 2,
      cost: 500,
      margin: 89.39,
      price: 947,
      discPercent: 20,
      disc: 189,
      mrp: 947,
      final: 758,
      grnd: 0,
      barcode: '',
      hasEditButton: false
    },
    {
      id: 2,
      selected: true,
      sNo: 1,
      productName: 'accer',
      size: '32',
      design: '100',
      qty: 2,
      cost: 500,
      margin: 89.39,
      price: 947,
      discPercent: 19.96,
      disc: 189,
      mrp: 947,
      final: 758,
      grnd: 0,
      barcode: '',
      hasEditButton: true
    },
    {
      id: 3,
      selected: true,
      sNo: 1,
      productName: 'accer',
      size: '34',
      design: '100',
      qty: 4,
      cost: 500,
      margin: 89.39,
      price: 947,
      discPercent: 19.96,
      disc: 189,
      mrp: 947,
      final: 758,
      grnd: 0,
      barcode: '',
      hasEditButton: false
    },
    {
      id: 4,
      selected: false,
      sNo: 1,
      productName: 'accer',
      size: '36',
      design: '100',
      qty: 2,
      cost: 500,
      margin: 89.39,
      price: 947,
      discPercent: 20,
      disc: 189,
      mrp: 947,
      final: 758,
      grnd: 0,
      barcode: '',
      hasEditButton: false
    }
  ]);

  // Right panel form state
  const [formData, setFormData] = useState({
    product: 'Product',
    brandName: 'Brand',
    size: '',
    styleModel: 'Style',
    design: 'Design',
    materialWarranty: 'Material',
    patternQuality: 'Pattern',
    type: 'Type',
    color: '',
    glnEanImei: 'GLN/EAN/IMEI No',
    dpRate: 'DP Rate',
    minRate: 'Min Rate',
    mrp: 'MRP',
    discount: 'Discount',
    damages: 'Damages'
  });

  // Header info state - matching reference
  const [headerInfo, setHeaderInfo] = useState({
    supplier: 'MARKET',
    company: 'QUANTO MENS WEAR',
    pieces: '20/1',
    invNo: '100/16-11-2021'
  });

  // Bottom info state
  const [bottomInfo, setBottomInfo] = useState({
    quantity: '10/0',
    buttonText: 'Pending Barcode'
  });

  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalRows: 4,
    rowsPerPage: 10
  });

  // Select all state
  const [selectAll, setSelectAll] = useState(false);

  // Handle form field changes
  const handleInputChange = useCallback((field) => (event) => {
    const value = event.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  // Handle checkbox selection
  const handleRowSelect = useCallback((rowId) => {
    setTableData(prev => prev.map(row => 
      row.id === rowId ? { ...row, selected: !row.selected } : row
    ));
  }, []);

  // Handle select all
  const handleSelectAll = useCallback(() => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    setTableData(prev => prev.map(row => ({ ...row, selected: newSelectAll })));
  }, [selectAll]);

  // Handle form actions
  const handleSearch = () => {
    console.log('Opening search dialog');
    alert('Search functionality would open here');
  };

  const handleRemoveBarcode = () => {
    console.log('Removing barcode');
    alert('Remove Barcode functionality would open here');
  };

  const handleUpdatePrice = () => {
    console.log('Updating price');
    alert('Update Price functionality would open here');
  };

  const handleSaveAll = () => {
    console.log('Saving all');
    alert('Save All functionality would open here');
  };

  const handlePrintBill = () => {
    console.log('Printing bill');
    alert('Print Bill functionality would open here');
  };

  const handlePrint = () => {
    console.log('Printing');
    alert('Print functionality would open here');
  };

  const handleChooseBarcode = () => {
    console.log('Choosing barcode');
    alert('Choose Barcode functionality would open here');
  };

  const handleImages = () => {
    console.log('Opening images');
    alert('Images functionality would open here');
  };

  const handleEdit = (rowId) => {
    console.log('Editing row:', rowId);
    alert(`Edit functionality for row ${rowId} would open here`);
  };

  const handlePendingBarcode = () => {
    console.log('Pending Barcode action');
    alert('Pending Barcode functionality would open here');
  };

  // Pagination handlers
  const handleFirstPage = () => setPagination(prev => ({ ...prev, currentPage: 1 }));
  const handlePrevPage = () => setPagination(prev => ({ ...prev, currentPage: Math.max(1, prev.currentPage - 1) }));
  const handleNextPage = () => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }));
  const handleLastPage = () => setPagination(prev => ({ ...prev, currentPage: Math.ceil(prev.totalRows / prev.rowsPerPage) }));

  // Dropdown options
  const productOptions = ['Product', 'BABA SUIT', 'KURTA SET', 'SHIRT PIECE'];
  const sizeOptions = ['', 'Small', 'Medium', 'Large', 'XL'];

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
          Warehouse / Barcode Generation
        </Typography>
        
        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 0.5 }}>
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
          
          <Button
            variant="outlined"
            startIcon={<RemoveBarcodeIcon sx={{ fontSize: 12 }} />}
            onClick={handleRemoveBarcode}
            size="small"
            sx={{ 
              minWidth: 90,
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
            Remove Barcode
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<UpdatePriceIcon sx={{ fontSize: 12 }} />}
            onClick={handleUpdatePrice}
            size="small"
            sx={{ 
              minWidth: 80,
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
            Update Price
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<SaveIcon sx={{ fontSize: 12 }} />}
            onClick={handleSaveAll}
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
            Save All
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<PrintBillIcon sx={{ fontSize: 12 }} />}
            onClick={handlePrintBill}
            size="small"
            sx={{ 
              minWidth: 65,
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
            Print Bill
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<PrintIcon sx={{ fontSize: 12 }} />}
            onClick={handlePrint}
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
            Print
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<ChooseBarcodeIcon sx={{ fontSize: 12 }} />}
            onClick={handleChooseBarcode}
            size="small"
            sx={{ 
              minWidth: 90,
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
            Choose Barcode
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<ImagesIcon sx={{ fontSize: 12 }} />}
            onClick={handleImages}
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
            Images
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
        {/* Left Column (70%) - Items Table */}
        <Box sx={{ 
          flex: '0 0 70%',
          display: 'flex',
          flexDirection: 'column',
          p: 0.5,
          pr: 0.25,
          overflow: 'hidden'
        }}>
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
                    <TableCell 
                      padding="checkbox" 
                      sx={{ 
                        backgroundColor: '#4fc3f7', 
                        color: '#ffffff',
                        py: 0.25,
                        px: 0.5
                      }}
                    >
                      <Checkbox
                        checked={selectAll}
                        onChange={handleSelectAll}
                        size="small"
                        sx={{ 
                          color: '#ffffff',
                          '&.Mui-checked': { color: '#ffffff' },
                          '& .MuiSvgIcon-root': { fontSize: 14 }
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>S.No</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Product Name</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Size</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Design</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Qty</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Cost</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Margin</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Price</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Disc%</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Disc</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>MRP</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Final</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Grnd</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Barcode</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff' }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.map((row) => (
                    <TableRow 
                      key={row.id} 
                      hover
                      sx={{ 
                        backgroundColor: row.selected ? '#e3f2fd' : 'transparent',
                        '&:hover': { backgroundColor: row.selected ? '#e3f2fd' : 'rgba(66, 165, 245, 0.04)' }
                      }}
                    >
                      <TableCell padding="checkbox" sx={{ py: 0.25, px: 0.5 }}>
                        <Checkbox
                          checked={row.selected}
                          onChange={() => handleRowSelect(row.id)}
                          size="small"
                          sx={{ '& .MuiSvgIcon-root': { fontSize: 14 } }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.sNo}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.productName}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.size}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.design}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.qty}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.cost}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.margin}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.price}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.discPercent}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.disc}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.mrp}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.final}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.grnd}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.barcode}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>
                        {row.hasEditButton && (
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleEdit(row.id)}
                            sx={{
                              height: 18,
                              fontSize: '0.5rem',
                              backgroundColor: '#42a5f5',
                              color: '#ffffff',
                              textTransform: 'none',
                              minWidth: 30,
                              px: 0.5,
                              '&:hover': { backgroundColor: '#2196f3' }
                            }}
                          >
                            Edit
                          </Button>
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
        </Box>

        {/* Right Column (30%) - Product Details Panel */}
        <Box sx={{ 
          flex: '0 0 30%',
          display: 'flex',
          flexDirection: 'column',
          p: 0.5,
          pl: 0.25,
          overflow: 'hidden'
        }}>
          <Box sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1, 
            p: 0.75,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto'
          }}>
            {/* Header Info */}
            <Box sx={{ mb: 1, pb: 1, borderBottom: '1px solid #e0e0e0' }}>
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#666', fontWeight: 600 }}>
                    SUPPLIER
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#2c2c2c' }}>
                    {headerInfo.supplier}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#666', fontWeight: 600 }}>
                    MARKET
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#2c2c2c' }}>
                    {headerInfo.supplier}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#666', fontWeight: 600 }}>
                    COMPANY
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#2c2c2c' }}>
                    {headerInfo.company}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#666', fontWeight: 600 }}>
                    PIECES
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#2c2c2c' }}>
                    {headerInfo.pieces}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#666', fontWeight: 600 }}>
                    INV. NO
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#2c2c2c' }}>
                    {headerInfo.invNo}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            {/* Form Fields */}
            <Stack spacing={0.75} sx={{ flex: 1 }}>
              {/* Product */}
              <Box>
                <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Product
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.product}
                    onChange={handleInputChange('product')}
                    sx={{ height: 24, fontSize: '0.65rem' }}
                    displayEmpty
                  >
                    {productOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* BrandName | Size */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    BrandName
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.brandName}
                    onChange={handleInputChange('brandName')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Size
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      value={formData.size}
                      onChange={handleInputChange('size')}
                      sx={{ height: 24, fontSize: '0.65rem' }}
                      displayEmpty
                    >
                      {sizeOptions.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                          {option || 'Select Size'}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Style/Model | Design */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Style/Model
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.styleModel}
                    onChange={handleInputChange('styleModel')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Design
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.design}
                    onChange={handleInputChange('design')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>

              {/* Material/Warranty | Pattern/Quality */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Material/Warranty
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.materialWarranty}
                    onChange={handleInputChange('materialWarranty')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Pattern/Quality
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.patternQuality}
                    onChange={handleInputChange('patternQuality')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>

              {/* Type | Color */}
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Type
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.type}
                    onChange={handleInputChange('type')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Color
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.color}
                    onChange={handleInputChange('color')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>

              {/* GLN/EAN/IMEI No | DP Rate | Min Rate */}
              <Grid container spacing={0.5}>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    GLN/EAN/IMEI No
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.glnEanImei}
                    onChange={handleInputChange('glnEanImei')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    DP Rate
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.dpRate}
                    onChange={handleInputChange('dpRate')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Min Rate
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.minRate}
                    onChange={handleInputChange('minRate')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>

              {/* MRP | Discount | Damages */}
              <Grid container spacing={0.5}>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    MRP
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.mrp}
                    onChange={handleInputChange('mrp')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Discount
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.discount}
                    onChange={handleInputChange('discount')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Damages
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.damages}
                    onChange={handleInputChange('damages')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Grid>
              </Grid>
            </Stack>

            {/* Bottom Panel */}
            <Box sx={{ 
              mt: 1, 
              pt: 1, 
              borderTop: '1px solid #e0e0e0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <Typography sx={{ fontSize: '0.8rem', fontWeight: 600, color: '#2c2c2c' }}>
                {bottomInfo.quantity}
              </Typography>
              
              <Button
                variant="contained"
                onClick={handlePendingBarcode}
                sx={{
                  backgroundColor: '#42a5f5',
                  color: '#ffffff',
                  textTransform: 'none',
                  fontSize: '0.65rem',
                  px: 1.5,
                  height: 26,
                  '&:hover': { backgroundColor: '#2196f3' }
                }}
              >
                {bottomInfo.buttonText}
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}