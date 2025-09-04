import { useState, useRef, useEffect } from 'react';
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
  InputAdornment,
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
  Check,
  Close,
  Receipt,
  QrCode,
  Visibility,
  Analytics,
  Schedule,
  AssignmentTurnedIn,
  LocationOn,
  QrCodeScanner,
  CloudUpload,
  Upload,
} from '@mui/icons-material';

import { EnhancedDataGrid } from './components/EnhancedDataGrid.jsx';

// Mock data for barcode generation
const generateBarcodeData = () => {
  const productTypes = ['Fabric', 'Suit', 'Saree', 'Shirt', 'Trouser'];
  const categories = ['Cotton', 'Silk', 'Polyester', 'Wool', 'Linen'];
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['White', 'Black', 'Red', 'Blue', 'Green', 'Yellow'];
  
  return Array.from({ length: 200 }, (_, index) => ({
    id: `BC${String(index + 1).padStart(4, '0')}`,
    barcodeId: `BC${String(index + 1).padStart(4, '0')}`,
    productCode: `PRD${String(index + 1).padStart(6, '0')}`,
    productName: `${productTypes[Math.floor(Math.random() * productTypes.length)]} - ${colors[Math.floor(Math.random() * colors.length)]}`,
    category: categories[Math.floor(Math.random() * categories.length)],
    size: sizes[Math.floor(Math.random() * sizes.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    barcodeType: ['Code128', 'QR Code', 'EAN13'][Math.floor(Math.random() * 3)],
    createdDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    quantity: Math.floor(Math.random() * 100) + 1,
    price: (Math.random() * 5000 + 500).toFixed(2),
    batchNo: `BATCH${String(index + 1).padStart(3, '0')}`,
    status: ['Generated', 'Printed', 'Applied'][Math.floor(Math.random() * 3)],
    location: ['A1-R1-S1', 'A1-R1-S2', 'A1-R1-S3'][Math.floor(Math.random() * 3)],
    updatedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    createdBy: ['Admin User', 'Operator', 'Manager'][Math.floor(Math.random() * 3)],
    supplier: ['ABC Textiles', 'Fashion Hub', 'Cloth World'][Math.floor(Math.random() * 3)],
    printCount: Math.floor(Math.random() * 10),
  }));
};

export function BarcodeImageUpload() {
  const [barcodeData, setBarcodeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectionModel, setSelectionModel] = useState([]);
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [showBulkUploadDialog, setShowBulkUploadDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedBarcode, setSelectedBarcode] = useState(null);
  const fileInputRef = useRef(null);
  
  const [newBarcode, setNewBarcode] = useState({
    productCode: '',
    productName: '',
    category: 'Cotton',
    size: 'M',
    color: 'White',
    barcodeType: 'QR Code',
    quantity: 1,
    price: '',
    batchNo: '',
    location: 'A1-R1-S1',
  });

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = generateBarcodeData();
      setBarcodeData(data);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Generated': return 'info';
      case 'Printed': return 'success';
      case 'Applied': return 'primary';
      default: return 'default';
    }
  };

  // Enhanced Action Handlers
  const handleViewBarcode = (barcode) => {
    console.log('✅ VIEW ACTION WORKING - Barcode:', barcode.barcodeId);
    setSelectedBarcode(barcode);
    setShowViewDialog(true);
  };

  const handleEditBarcode = (barcode) => {
    console.log('✅ EDIT ACTION WORKING - Barcode:', barcode.barcodeId);
    setNewBarcode({
      productCode: barcode.productCode,
      productName: barcode.productName,
      category: barcode.category,
      size: barcode.size,
      color: barcode.color,
      barcodeType: barcode.barcodeType,
      quantity: barcode.quantity,
      price: barcode.price,
      batchNo: barcode.batchNo,
      location: barcode.location,
    });
    setShowGenerateDialog(true);
  };

  const handlePrintBarcode = (barcode) => {
    console.log('✅ PRINT ACTION WORKING - Barcode:', barcode.productCode);
    alert(`Sending barcode ${barcode.productCode} to printer...`);
  };

  const handleDownloadBarcode = (barcode) => {
    console.log('✅ DOWNLOAD ACTION WORKING - Barcode:', barcode.productCode);
    alert(`Downloading barcode ${barcode.productCode}...`);
  };

  const handleDeleteBarcode = (barcode) => {
    console.log('✅ DELETE ACTION WORKING - Barcode:', barcode.productCode);
    if (window.confirm(`Are you sure you want to delete barcode for ${barcode.productCode}?`)) {
      alert(`Barcode for ${barcode.productCode} deleted successfully!`);
    }
  };

  const handleBulkAction = (selectedRows) => {
    console.log('✅ BULK ACTION - Selected rows:', selectedRows.length);
    alert(`Bulk action on ${selectedRows.length} selected barcode entries`);
  };

  // Column definitions for barcode data
  const columns = [
    {
      field: 'barcodeId',
      headerName: 'Barcode ID',
      width: 120,
      pinnable: true,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'productCode',
      headerName: 'Product Code',
      width: 140,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'productName',
      headerName: 'Product Name',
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
      field: 'sizeColor',
      headerName: 'Size/Color',
      width: 120,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2">{params.row.size}</Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.color}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'barcodeType',
      headerName: 'Barcode Type',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          variant="outlined"
          color={params.value === 'QR Code' ? 'primary' : 'default'}
          icon={params.value === 'QR Code' ? <QrCode /> : <Receipt />}
        />
      ),
    },
    {
      field: 'quantity',
      headerName: 'Quantity',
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
      field: 'price',
      headerName: 'Price',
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
      field: 'location',
      headerName: 'Location',
      width: 120,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LocationOn sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      ),
    },
    {
      field: 'createdDate',
      headerName: 'Created Date',
      width: 140,
      type: 'date',
      renderCell: (params) => (
        <Typography variant="body2">
          {new Date(params.value).toLocaleDateString()}
        </Typography>
      ),
    },
    {
      field: 'printCount',
      headerName: 'Print Count',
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
      field: 'actions',
      headerName: 'Actions',
      width: 200,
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
                handleViewBarcode(params.row);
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
                handleEditBarcode(params.row);
              }}
            >
              <Edit sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Print">
            <IconButton 
              size="small" 
              color="info"
              onClick={(e) => {
                e.stopPropagation();
                handlePrintBarcode(params.row);
              }}
            >
              <Print sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Download">
            <IconButton 
              size="small" 
              color="secondary"
              onClick={(e) => {
                e.stopPropagation();
                handleDownloadBarcode(params.row);
              }}
            >
              <Download sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton 
              size="small" 
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteBarcode(params.row);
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
      tooltip: 'Barcode Analytics',
      onClick: () => alert('Barcode analytics view coming soon!'),
    },
    {
      icon: <Settings />,
      tooltip: 'Barcode Settings',
      onClick: () => alert('Barcode settings coming soon!'),
    },
  ];

  // Action handlers
  const handleGenerateBarcode = () => {
    console.log('Generating barcode:', newBarcode);
    setShowGenerateDialog(false);
    alert(`Barcode generated successfully for ${newBarcode.productName}!`);
  };

  const handleBulkUpload = () => {
    console.log('Processing bulk upload');
    setShowBulkUploadDialog(false);
    alert('Bulk barcode upload completed successfully!');
  };

  const handleFileUpload = (event) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      console.log('Files uploaded:', files);
      alert(`${files.length} file(s) uploaded successfully!`);
    }
  };

  const barcodeSummary = {
    totalBarcodes: barcodeData.length,
    generatedToday: barcodeData.filter(item => 
      new Date(item.createdDate).toDateString() === new Date().toDateString()
    ).length,
    printedBarcodes: barcodeData.filter(item => item.status === 'Printed').length,
    appliedBarcodes: barcodeData.filter(item => item.status === 'Applied').length,
    qrCodes: barcodeData.filter(item => item.barcodeType === 'QR Code').length,
    traditionalBarcodes: barcodeData.filter(item => item.barcodeType !== 'QR Code').length,
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
      {/* Compact Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card size="small" sx={{ minHeight: 80 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <QrCode color="primary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {barcodeSummary.totalBarcodes}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Total Barcodes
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
                <Schedule color="warning" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {barcodeSummary.generatedToday}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Generated Today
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
                <Print color="success" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {barcodeSummary.printedBarcodes}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Printed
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
                <AssignmentTurnedIn color="info" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {barcodeSummary.appliedBarcodes}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Applied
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
                <QrCodeScanner color="secondary" sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    {barcodeSummary.qrCodes}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    QR Codes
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
                    {barcodeSummary.traditionalBarcodes}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Traditional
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
          startIcon={<Add />}
          onClick={() => setShowGenerateDialog(true)}
          size="small"
        >
          Generate Barcode
        </Button>
        <Button
          variant="outlined"
          startIcon={<Upload />}
          onClick={() => setShowBulkUploadDialog(true)}
          size="small"
        >
          Bulk Upload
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
        <EnhancedDataGrid
          rows={barcodeData}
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
          onRowClick={(params) => console.log('Row clicked:', params.row.barcodeId)}
          onRowDoubleClick={(params) => handleViewBarcode(params.row)}
        />
      </Paper>

      {/* Dialogs */}
      <Dialog open={showGenerateDialog} onClose={() => setShowGenerateDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Generate New Barcode</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Product Code"
                value={newBarcode.productCode}
                onChange={(e) => setNewBarcode({...newBarcode, productCode: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Product Name"
                value={newBarcode.productName}
                onChange={(e) => setNewBarcode({...newBarcode, productName: e.target.value})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={newBarcode.category}
                  label="Category"
                  onChange={(e) => setNewBarcode({...newBarcode, category: e.target.value})}
                >
                  <MenuItem value="Cotton">Cotton</MenuItem>
                  <MenuItem value="Silk">Silk</MenuItem>
                  <MenuItem value="Polyester">Polyester</MenuItem>
                  <MenuItem value="Wool">Wool</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Barcode Type</InputLabel>
                <Select
                  value={newBarcode.barcodeType}
                  label="Barcode Type"
                  onChange={(e) => setNewBarcode({...newBarcode, barcodeType: e.target.value})}
                >
                  <MenuItem value="QR Code">QR Code</MenuItem>
                  <MenuItem value="Code128">Code128</MenuItem>
                  <MenuItem value="EAN13">EAN13</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Quantity"
                value={newBarcode.quantity}
                onChange={(e) => setNewBarcode({...newBarcode, quantity: parseInt(e.target.value)})}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Price"
                value={newBarcode.price}
                onChange={(e) => setNewBarcode({...newBarcode, price: e.target.value})}
                InputProps={{
                  startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                }}
                required
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowGenerateDialog(false)}>Cancel</Button>
          <Button onClick={handleGenerateBarcode} variant="contained">
            Generate Barcode
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showViewDialog} onClose={() => setShowViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Barcode Details</DialogTitle>
        <DialogContent>
          {selectedBarcode && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Barcode ID"
                  value={selectedBarcode.barcodeId}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Product Code"
                  value={selectedBarcode.productCode}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Product Name"
                  value={selectedBarcode.productName}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Status"
                  value={selectedBarcode.status}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Barcode Type"
                  value={selectedBarcode.barcodeType}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Print Count"
                  value={selectedBarcode.printCount}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Print />}>
            Print Barcode
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showBulkUploadDialog} onClose={() => setShowBulkUploadDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Bulk Upload Barcodes</DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <input
              accept=".csv,.xlsx,.xls"
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              style={{ display: 'none' }}
              multiple
            />
            <Button
              variant="outlined"
              startIcon={<CloudUpload />}
              onClick={() => fileInputRef.current?.click()}
              sx={{ mb: 2 }}
            >
              Choose Files
            </Button>
            <Typography variant="body2" color="text.secondary">
              Supported formats: CSV, Excel (.xlsx, .xls)
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowBulkUploadDialog(false)}>Cancel</Button>
          <Button onClick={handleBulkUpload} variant="contained">
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}