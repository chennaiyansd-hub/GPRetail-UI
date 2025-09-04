import { useState, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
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
  Paper,
  Divider,
  Chip
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Save as SaveIcon,
  SkipNext as SaveNextIcon,
  NoteAdd as NewIcon,
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  Edit as EditIcon
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

export function TransportEntry({ themeSettings, onNavigationChange }) {
  // Form state management
  const [formData, setFormData] = useState({
    company: '',
    lrMode: 'Hand Delivery',
    lrDate: new Date(),
    supplier: '',
    agentCommission: '',
    transport: '',
    fromCity: '',
    receivingCity: '',
    autoTransferLocation: 'NONE',
    purchaseManager: '',
    stockHoldingPeriod: '',
    noBundles: '',
    noPieces: '',
    totalAmount: '',
    lrEntryDate: new Date(),
    dueDate: null,
    invoiceNo: '',
    packagesSlipNo: '',
    freightCharge: false,
    remarks: '',
    lrEntryNo: '',
    payMode: '',
    invDate: new Date(),
    slipDate: null,
    loadingCharge: false,
    receivedDate: new Date(),
    noBoxes: '',
    actualWeight: '',
    chargedWeight: '',
    margin: ''
  });

  const [attachments, setAttachments] = useState([]);
  const [selectedFileType, setSelectedFileType] = useState('');

  // Handle form field changes
  const handleInputChange = useCallback((field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  // Handle date changes
  const handleDateChange = useCallback((field) => (date) => {
    setFormData(prev => ({
      ...prev,
      [field]: date
    }));
  }, []);

  // Handle file upload
  const handleFileUpload = useCallback(() => {
    if (!selectedFileType) {
      alert('Please select a file type first');
      return;
    }
    
    // Simulate file upload
    const newAttachment = {
      id: Date.now(),
      type: selectedFileType,
      name: `document_${Date.now()}.pdf`,
      uploadDate: new Date()
    };
    
    setAttachments(prev => [...prev, newAttachment]);
    setSelectedFileType('');
  }, [selectedFileType]);

  // Handle attachment deletion
  const handleDeleteAttachment = useCallback((id) => {
    setAttachments(prev => prev.filter(item => item.id !== id));
  }, []);

  // Handle form actions
  const handleNew = () => {
    setFormData({
      company: '',
      lrMode: 'Hand Delivery',
      lrDate: new Date(),
      supplier: '',
      agentCommission: '',
      transport: '',
      fromCity: '',
      receivingCity: '',
      autoTransferLocation: 'NONE',
      purchaseManager: '',
      stockHoldingPeriod: '',
      noBundles: '',
      noPieces: '',
      totalAmount: '',
      lrEntryDate: new Date(),
      dueDate: null,
      invoiceNo: '',
      packagesSlipNo: '',
      freightCharge: false,
      remarks: '',
      lrEntryNo: '',
      payMode: '',
      invDate: new Date(),
      slipDate: null,
      loadingCharge: false,
      receivedDate: new Date(),
      noBoxes: '',
      actualWeight: '',
      chargedWeight: '',
      margin: ''
    });
    setAttachments([]);
  };

  const handleSave = () => {
    console.log('Saving transport entry:', formData);
    // Add save logic here
  };

  const handleSaveNext = () => {
    console.log('Saving and continuing to next:', formData);
    // Add save and next logic here
  };

  const handleSearch = () => {
    console.log('Opening search dialog');
    // Add search logic here
  };

  // Dropdown options
  const lrModeOptions = ['Hand Delivery', 'Courier', 'Transport', 'Self Pickup'];
  const payModeOptions = ['Cash', 'Credit', 'Online', 'Cheque'];
  const fileTypeOptions = ['Invoice', 'Receipt', 'Transport Document', 'Other'];
  const cityOptions = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];
  const transportOptions = ['ABC Transport', 'XYZ Logistics', 'Express Delivery', 'Premium Movers'];

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f8f9fa'
    }}>
      {/* Top Toolbar */}
      <Paper elevation={1} sx={{ borderRadius: 0 }}>
        <Toolbar sx={{ gap: 1, py: 1, borderBottom: '1px solid #e0e0e0' }}>
          <Button
            variant="contained"
            startIcon={<NewIcon />}
            onClick={handleNew}
            sx={{ 
              minWidth: 80,
              backgroundColor: '#f44336',
              '&:hover': { backgroundColor: '#d32f2f' }
            }}
          >
            New
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            sx={{ 
              minWidth: 80,
              backgroundColor: '#4caf50',
              '&:hover': { backgroundColor: '#388e3c' }
            }}
          >
            Save
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveNextIcon />}
            onClick={handleSaveNext}
            sx={{ 
              minWidth: 100,
              backgroundColor: '#ff9800',
              '&:hover': { backgroundColor: '#f57c00' }
            }}
          >
            Save&Next
          </Button>
          <Button
            variant="contained"
            startIcon={<SearchIcon />}
            onClick={handleSearch}
            sx={{ 
              minWidth: 80,
              backgroundColor: '#2196f3',
              '&:hover': { backgroundColor: '#1976d2' }
            }}
          >
            Search
          </Button>
        </Toolbar>
      </Paper>

      {/* Main Form Content */}
      <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
        <Grid container spacing={2}>
          {/* Left Column */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Grid container spacing={2}>
                  {/* Company */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>* Company</InputLabel>
                      <Select
                        value={formData.company}
                        onChange={handleInputChange('company')}
                        label="* Company"
                      >
                        <MenuItem value="GP System Solution">GP System Solution</MenuItem>
                        <MenuItem value="Textile Mills Co">Textile Mills Co</MenuItem>
                        <MenuItem value="Fashion House Ltd">Fashion House Ltd</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* LR Mode/No */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>* LR Mode / No</InputLabel>
                      <Select
                        value={formData.lrMode}
                        onChange={handleInputChange('lrMode')}
                        label="* LR Mode / No"
                      >
                        {lrModeOptions.map(option => (
                          <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* LR Date */}
                  <Grid item xs={12}>
                    <DatePicker
                      label="* LR Date"
                      value={formData.lrDate}
                      onChange={handleDateChange('lrDate')}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true
                        }
                      }}
                    />
                  </Grid>

                  {/* Supplier */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>* Supplier</InputLabel>
                      <Select
                        value={formData.supplier}
                        onChange={handleInputChange('supplier')}
                        label="* Supplier"
                      >
                        <MenuItem value="Supplier A">Supplier A</MenuItem>
                        <MenuItem value="Supplier B">Supplier B</MenuItem>
                        <MenuItem value="Supplier C">Supplier C</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Agent/Commission */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>* Agent/Commission</InputLabel>
                      <Select
                        value={formData.agentCommission}
                        onChange={handleInputChange('agentCommission')}
                        label="* Agent/Commission"
                      >
                        <MenuItem value="Agent 1">Agent 1</MenuItem>
                        <MenuItem value="Agent 2">Agent 2</MenuItem>
                        <MenuItem value="Agent 3">Agent 3</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Transport */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Transport</InputLabel>
                      <Select
                        value={formData.transport}
                        onChange={handleInputChange('transport')}
                        label="Transport"
                      >
                        {transportOptions.map(option => (
                          <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* From City */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>From City</InputLabel>
                      <Select
                        value={formData.fromCity}
                        onChange={handleInputChange('fromCity')}
                        label="From City"
                      >
                        {cityOptions.map(option => (
                          <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Receiving City */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Receiving City</InputLabel>
                      <Select
                        value={formData.receivingCity}
                        onChange={handleInputChange('receivingCity')}
                        label="Receiving City"
                      >
                        {cityOptions.map(option => (
                          <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Auto transfer Location */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Auto transfer Location</InputLabel>
                      <Select
                        value={formData.autoTransferLocation}
                        onChange={handleInputChange('autoTransferLocation')}
                        label="Auto transfer Location"
                      >
                        <MenuItem value="NONE">NONE</MenuItem>
                        <MenuItem value="Warehouse A">Warehouse A</MenuItem>
                        <MenuItem value="Warehouse B">Warehouse B</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Purchase Manager */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Purchase Manager</InputLabel>
                      <Select
                        value={formData.purchaseManager}
                        onChange={handleInputChange('purchaseManager')}
                        label="Purchase Manager"
                      >
                        <MenuItem value="Manager 1">Manager 1</MenuItem>
                        <MenuItem value="Manager 2">Manager 2</MenuItem>
                        <MenuItem value="Manager 3">Manager 3</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Stock Holding Period */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Stock Holding Period (days)"
                      value={formData.stockHoldingPeriod}
                      onChange={handleInputChange('stockHoldingPeriod')}
                      type="number"
                    />
                  </Grid>

                  {/* No of Bundles */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="* No of Bundles"
                      value={formData.noBundles}
                      onChange={handleInputChange('noBundles')}
                      type="number"
                    />
                  </Grid>

                  {/* No of Pieces */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="* No of Pieces"
                      value={formData.noPieces}
                      onChange={handleInputChange('noPieces')}
                      type="number"
                    />
                  </Grid>

                  {/* Total Amount */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Total Amount"
                      value={formData.totalAmount}
                      onChange={handleInputChange('totalAmount')}
                      type="number"
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Middle Column */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Grid container spacing={2}>
                  {/* Received Date */}
                  <Grid item xs={12}>
                    <DatePicker
                      label="* Received Date"
                      value={formData.receivedDate}
                      onChange={handleDateChange('receivedDate')}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true
                        }
                      }}
                    />
                  </Grid>

                  {/* No of Boxes */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="* No of Boxes"
                      value={formData.noBoxes}
                      onChange={handleInputChange('noBoxes')}
                      type="number"
                    />
                  </Grid>

                  {/* Actual Weight */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Actual Wgt"
                      value={formData.actualWeight}
                      onChange={handleInputChange('actualWeight')}
                      type="number"
                    />
                  </Grid>

                  {/* Charged Weight */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Charged Weight"
                      value={formData.chargedWeight}
                      onChange={handleInputChange('chargedWeight')}
                      type="number"
                    />
                  </Grid>

                  {/* Margin */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Margin"
                      value={formData.margin}
                      onChange={handleInputChange('margin')}
                      type="number"
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Grid container spacing={2}>
                  {/* LR Entry Date */}
                  <Grid item xs={12}>
                    <DatePicker
                      label="* LR Entry Date"
                      value={formData.lrEntryDate}
                      onChange={handleDateChange('lrEntryDate')}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true
                        }
                      }}
                    />
                  </Grid>

                  {/* Due Date */}
                  <Grid item xs={12}>
                    <DatePicker
                      label="Due Date"
                      value={formData.dueDate}
                      onChange={handleDateChange('dueDate')}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true
                        }
                      }}
                    />
                  </Grid>

                  {/* Invoice No */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Invoice No"
                      value={formData.invoiceNo}
                      onChange={handleInputChange('invoiceNo')}
                    />
                  </Grid>

                  {/* Packages/Slip No */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Packages/Slip No"
                      value={formData.packagesSlipNo}
                      onChange={handleInputChange('packagesSlipNo')}
                    />
                  </Grid>

                  {/* Freight Charge */}
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={formData.freightCharge}
                          onChange={handleInputChange('freightCharge')}
                        />
                      }
                      label="Freight Charge"
                    />
                  </Grid>

                  {/* Remarks */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Remarks"
                      value={formData.remarks}
                      onChange={handleInputChange('remarks')}
                      multiline
                      rows={3}
                    />
                  </Grid>

                  {/* LR Entry No */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="LR Entry No"
                      value={formData.lrEntryNo}
                      onChange={handleInputChange('lrEntryNo')}
                    />
                  </Grid>

                  {/* Pay Mode */}
                  <Grid item xs={12}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Pay Mode</InputLabel>
                      <Select
                        value={formData.payMode}
                        onChange={handleInputChange('payMode')}
                        label="Pay Mode"
                      >
                        {payModeOptions.map(option => (
                          <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Inv Date */}
                  <Grid item xs={12}>
                    <DatePicker
                      label="Inv Date"
                      value={formData.invDate}
                      onChange={handleDateChange('invDate')}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true
                        }
                      }}
                    />
                  </Grid>

                  {/* Slip Date */}
                  <Grid item xs={12}>
                    <DatePicker
                      label="Slip Date"
                      value={formData.slipDate}
                      onChange={handleDateChange('slipDate')}
                      slotProps={{
                        textField: {
                          size: 'small',
                          fullWidth: true
                        }
                      }}
                    />
                  </Grid>

                  {/* Loading Charge */}
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={formData.loadingCharge}
                          onChange={handleInputChange('loadingCharge')}
                        />
                      }
                      label="Loading Charge"
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* File Attachments Section */}
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontSize: '1rem', fontWeight: 600 }}>
                  File Attachments
                </Typography>
                
                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={8}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Type</InputLabel>
                      <Select
                        value={selectedFileType}
                        onChange={(e) => setSelectedFileType(e.target.value)}
                        label="Type"
                      >
                        {fileTypeOptions.map(option => (
                          <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={4}>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<AddIcon />}
                      onClick={handleFileUpload}
                      fullWidth
                      sx={{ height: '40px' }}
                    >
                      Add
                    </Button>
                  </Grid>
                </Grid>

                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                  Images
                </Typography>
                
                <Button
                  variant="outlined"
                  startIcon={<UploadIcon />}
                  sx={{ mb: 2 }}
                  fullWidth
                >
                  Upload Files
                </Button>

                {/* Attachments Table */}
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Image Type</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {attachments.map((attachment) => (
                      <TableRow key={attachment.id}>
                        <TableCell>
                          <Chip 
                            label={attachment.type} 
                            size="small" 
                            color="primary" 
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteAttachment(attachment.id)}
                            color="error"
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                    {attachments.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={2} align="center" sx={{ color: '#666666', fontStyle: 'italic' }}>
                          No attachments uploaded
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}