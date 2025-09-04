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
  AppBar
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Save as SaveIcon,
  SkipNext as SaveNextIcon,
  NoteAdd as NewIcon,
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  Clear as ClearIcon,
  CalendarToday as CalendarIcon,
  CameraAlt as CameraIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';

// Import the reference image
import exampleImage from 'figma:asset/8e23c6b1fad67014892563febef9ff8c6e76ee73.png';

export function TransportEntryPage({ themeSettings, onNavigationChange, onBack }) {
  // Form state management - matching the reference image exactly
  const [formData, setFormData] = useState({
    company: 'QUANTO TEXTILES',
    lrMode: 'Hand Delivery',
    lrNo: '',
    lrDate: '2021-12-15',
    receivedDate: '2021-12-15',
    supplier: 'Supplier',
    agentCommission: '',
    transport: 'Transport',
    fromCity: 'City',
    receivingCity: 'City',
    autoTransferLocation: 'NONE',
    purchaseManager: '',
    stockHoldingPeriod: '',
    noBundles: '',
    noBoxes: '',
    noPieces: '',
    margin: '',
    actualWeight: '',
    chargedWeight: '',
    totalAmount: '',
    lrEntryDate: '2021-12-15',
    lrEntryNo: '',
    dueDate: '',
    invoiceNo: '',
    payMode: '',
    invDate: '2021-12-15',
    packageSlipNo: '',
    slipDate: '',
    freightCharge: true,
    loadingCharge: false,
    remarks: ''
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

  // Handle file upload
  const handleFileUpload = useCallback(() => {
    if (!selectedFileType) {
      alert('Please select a file type first');
      return;
    }
    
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
      lrNo: '',
      lrDate: '',
      receivedDate: '',
      supplier: '',
      agentCommission: '',
      transport: '',
      fromCity: '',
      receivingCity: '',
      autoTransferLocation: 'NONE',
      purchaseManager: '',
      stockHoldingPeriod: '',
      noBundles: '',
      noBoxes: '',
      noPieces: '',
      margin: '',
      actualWeight: '',
      chargedWeight: '',
      totalAmount: '',
      lrEntryDate: '',
      lrEntryNo: '',
      dueDate: '',
      invoiceNo: '',
      payMode: '',
      invDate: '',
      packageSlipNo: '',
      slipDate: '',
      freightCharge: false,
      loadingCharge: false,
      remarks: ''
    });
    setAttachments([]);
  };

  const handleSave = () => {
    console.log('Saving transport entry:', formData);
    alert('Transport entry saved successfully!');
  };

  const handleSaveNext = () => {
    console.log('Saving and continuing to next:', formData);
    alert('Transport entry saved! Ready for next entry.');
    handleNew();
  };

  const handleSearch = () => {
    console.log('Opening search dialog');
    alert('Search functionality would open here');
  };

  // Dropdown options
  const fileTypeOptions = ['Invoice', 'Receipt', 'Transport Document', 'Other'];
  const lrModeOptions = ['Hand Delivery', 'Transport', 'Courier', 'Self Pick'];
  const companyOptions = ['QUANTO TEXTILES', 'ABC Textiles', 'XYZ Mills'];
  const supplierOptions = ['Supplier', 'SPEEDY', 'Fast Express'];
  const cityOptions = ['City', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai'];
  const payModeOptions = ['Cash', 'Credit', 'Bank Transfer', 'Cheque'];

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f8f9fa',
      overflow: 'hidden'
    }}>
      {/* Navigation Bar with Title and Actions */}
      <AppBar position="static" elevation={0} sx={{ 
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        color: '#333'
      }}>
        <Toolbar sx={{ 
          minHeight: '48px !important',
          px: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Left Side - Navigation Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ArrowBackIcon sx={{ fontSize: 18, color: '#42a5f5', cursor: 'pointer' }} />
            <Typography variant="h6" sx={{ 
              fontSize: '0.9rem', 
              fontWeight: 600,
              color: '#333'
            }}>
              Warehouse / Transport Entry
            </Typography>
            <Typography variant="caption" sx={{ 
              fontSize: '0.75rem', 
              color: '#666',
              ml: 2
            }}>
              Last Entry No: M.M
            </Typography>
          </Box>

          {/* Right Side - Action Buttons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<NewIcon sx={{ fontSize: 14 }} />}
              onClick={handleNew}
              size="small"
              sx={{ 
                minWidth: 60,
                height: 32,
                fontSize: '0.75rem',
                borderColor: '#d0d0d0',
                color: '#666',
                textTransform: 'none',
                px: 1.5,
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
              startIcon={<SaveIcon sx={{ fontSize: 14 }} />}
              onClick={handleSave}
              size="small"
              sx={{ 
                minWidth: 60,
                height: 32,
                fontSize: '0.75rem',
                borderColor: '#d0d0d0',
                color: '#666',
                textTransform: 'none',
                px: 1.5,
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
              startIcon={<SaveNextIcon sx={{ fontSize: 14 }} />}
              onClick={handleSaveNext}
              size="small"
              sx={{ 
                minWidth: 90,
                height: 32,
                fontSize: '0.75rem',
                borderColor: '#d0d0d0',
                color: '#666',
                textTransform: 'none',
                px: 1.5,
                '&:hover': { 
                  borderColor: '#999',
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              Save&Next
            </Button>
            <Button
              variant="outlined"
              startIcon={<SearchIcon sx={{ fontSize: 14 }} />}
              onClick={handleSearch}
              size="small"
              sx={{ 
                minWidth: 70,
                height: 32,
                fontSize: '0.75rem',
                borderColor: '#d0d0d0',
                color: '#666',
                textTransform: 'none',
                px: 1.5,
                '&:hover': { 
                  borderColor: '#999',
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              Search
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Form Content - Two Column Layout matching the reference image */}
      <Box sx={{ 
        flex: 1, 
        p: 2,
        overflow: 'auto',
        backgroundColor: '#ffffff'
      }}>
        <Grid container spacing={3}>
          {/* Left Column */}
          <Grid item xs={12} md={6}>
            <Stack spacing={2.5}>
              {/* Company */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  * Company
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.company}
                    onChange={handleInputChange('company')}
                    sx={{
                      height: 36,
                      fontSize: '0.8rem'
                    }}
                    displayEmpty
                  >
                    {companyOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.8rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* LR Mode/No */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  * LR Mode / No
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <FormControl size="small" sx={{ flex: 1 }}>
                    <Select
                      value={formData.lrMode}
                      onChange={handleInputChange('lrMode')}
                      sx={{
                        height: 36,
                        fontSize: '0.8rem'
                      }}
                      displayEmpty
                    >
                      {lrModeOptions.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: '0.8rem' }}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <TextField
                    size="small"
                    value={formData.lrNo}
                    onChange={handleInputChange('lrNo')}
                    placeholder="LR No"
                    sx={{
                      width: 100,
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
              </Box>

              {/* LR Date */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  * LR Date
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={formData.lrDate}
                  onChange={handleInputChange('lrDate')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 36,
                      fontSize: '0.8rem'
                    }
                  }}
                />
              </Box>

              {/* Received Date */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  * Received Date
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={formData.receivedDate}
                  onChange={handleInputChange('receivedDate')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 36,
                      fontSize: '0.8rem'
                    }
                  }}
                />
              </Box>

              {/* Supplier */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  * Supplier
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.supplier}
                    onChange={handleInputChange('supplier')}
                    sx={{
                      height: 36,
                      fontSize: '0.8rem'
                    }}
                    displayEmpty
                  >
                    {supplierOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.8rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Agent/Commission */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  * Agent/Commission
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={formData.agentCommission}
                  onChange={handleInputChange('agentCommission')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 36,
                      fontSize: '0.8rem'
                    }
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <SearchIcon sx={{ fontSize: 16, color: '#666' }} />
                      </InputAdornment>
                    )
                  }}
                />
              </Box>

              {/* Transport */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  Transport
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.transport}
                    onChange={handleInputChange('transport')}
                    sx={{
                      height: 36,
                      fontSize: '0.8rem'
                    }}
                    displayEmpty
                  >
                    <MenuItem value="Transport" sx={{ fontSize: '0.8rem' }}>Transport</MenuItem>
                    <MenuItem value="Express" sx={{ fontSize: '0.8rem' }}>Express</MenuItem>
                    <MenuItem value="Standard" sx={{ fontSize: '0.8rem' }}>Standard</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              {/* From City */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  From City
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.fromCity}
                    onChange={handleInputChange('fromCity')}
                    sx={{
                      height: 36,
                      fontSize: '0.8rem'
                    }}
                    displayEmpty
                  >
                    {cityOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.8rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Receiving City */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  Receiving City
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.receivingCity}
                    onChange={handleInputChange('receivingCity')}
                    sx={{
                      height: 36,
                      fontSize: '0.8rem'
                    }}
                    displayEmpty
                  >
                    {cityOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.8rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Auto Transfer Location */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  Auto Transfer Location
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.autoTransferLocation}
                    onChange={handleInputChange('autoTransferLocation')}
                    sx={{
                      height: 36,
                      fontSize: '0.8rem'
                    }}
                    displayEmpty
                  >
                    <MenuItem value="NONE" sx={{ fontSize: '0.8rem' }}>NONE</MenuItem>
                    <MenuItem value="Auto Location 1" sx={{ fontSize: '0.8rem' }}>Auto Location 1</MenuItem>
                    <MenuItem value="Auto Location 2" sx={{ fontSize: '0.8rem' }}>Auto Location 2</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              {/* Purchase Manager */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  Purchase Manager
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.purchaseManager}
                    onChange={handleInputChange('purchaseManager')}
                    sx={{
                      height: 36,
                      fontSize: '0.8rem'
                    }}
                    displayEmpty
                  >
                    <MenuItem value="" sx={{ fontSize: '0.8rem' }}>Select Manager</MenuItem>
                    <MenuItem value="Manager 1" sx={{ fontSize: '0.8rem' }}>Manager 1</MenuItem>
                    <MenuItem value="Manager 2" sx={{ fontSize: '0.8rem' }}>Manager 2</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              {/* Row: Stock Holding Period and No Of Bundles */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Stock Holding Period (days)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.stockHoldingPeriod}
                    onChange={handleInputChange('stockHoldingPeriod')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    * No Of Bundles
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.noBundles}
                    onChange={handleInputChange('noBundles')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
              </Box>

              {/* Row: No Of Boxes and No Of Pieces */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    * No Of Boxes (Mandatory)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.noBoxes}
                    onChange={handleInputChange('noBoxes')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    * No Of Pieces (Mandatory)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.noPieces}
                    onChange={handleInputChange('noPieces')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
              </Box>

              {/* Row: Margin and Actual Weight */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Margin
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.margin}
                    onChange={handleInputChange('margin')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Actual Weight
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.actualWeight}
                    onChange={handleInputChange('actualWeight')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
              </Box>

              {/* Row: Charged Weight and Total Amount */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Charged Weight
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.chargedWeight}
                    onChange={handleInputChange('chargedWeight')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Total Amount
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.totalAmount}
                    onChange={handleInputChange('totalAmount')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
              </Box>
            </Stack>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} md={6}>
            <Stack spacing={2.5}>
              {/* Row: LR Entry Date and LR Entry No */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    LR Entry Date
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.lrEntryDate}
                    onChange={handleInputChange('lrEntryDate')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    LR Entry No
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.lrEntryNo}
                    onChange={handleInputChange('lrEntryNo')}
                    disabled
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem',
                        backgroundColor: '#f5f5f5'
                      }
                    }}
                  />
                </Box>
              </Box>

              {/* Row: Due Date and Pay Mode */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Due Date
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.dueDate}
                    onChange={handleInputChange('dueDate')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Pay Mode
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      value={formData.payMode}
                      onChange={handleInputChange('payMode')}
                      sx={{
                        height: 36,
                        fontSize: '0.8rem'
                      }}
                      displayEmpty
                    >
                      {payModeOptions.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: '0.8rem' }}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
              </Box>

              {/* Row: Invoice No and Inv Date */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Invoice No
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.invoiceNo}
                    onChange={handleInputChange('invoiceNo')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Inv Date
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.invDate}
                    onChange={handleInputChange('invDate')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
              </Box>

              {/* Row: Package Slip No and Slip Date */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Package Slip No
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={formData.packageSlipNo}
                    onChange={handleInputChange('packageSlipNo')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.8rem', 
                    color: '#333',
                    mb: 0.8,
                    fontWeight: 500
                  }}>
                    Slip Date
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.slipDate}
                    onChange={handleInputChange('slipDate')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: 36,
                        fontSize: '0.8rem'
                      }
                    }}
                  />
                </Box>
              </Box>

              {/* Row: Freight Charge and Loading Charge */}
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 1 }}>
                <Box sx={{ flex: 1 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.freightCharge}
                        onChange={handleInputChange('freightCharge')}
                        size="small"
                        sx={{ 
                          '& .MuiSvgIcon-root': { fontSize: 18 }
                        }}
                      />
                    }
                    label={
                      <Typography sx={{ fontSize: '0.8rem', color: '#333' }}>
                        Freight Charge
                      </Typography>
                    }
                    sx={{ ml: 0 }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.loadingCharge}
                        onChange={handleInputChange('loadingCharge')}
                        size="small"
                        sx={{ 
                          '& .MuiSvgIcon-root': { fontSize: 18 }
                        }}
                      />
                    }
                    label={
                      <Typography sx={{ fontSize: '0.8rem', color: '#333' }}>
                        Loading Charge
                      </Typography>
                    }
                    sx={{ ml: 0 }}
                  />
                </Box>
              </Box>

              {/* Remarks */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 0.8,
                  fontWeight: 500
                }}>
                  Remarks
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  value={formData.remarks}
                  onChange={handleInputChange('remarks')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      fontSize: '0.8rem'
                    }
                  }}
                />
              </Box>

              {/* File Attachments Section */}
              <Box>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem', 
                  color: '#333',
                  mb: 1,
                  fontWeight: 600
                }}>
                  File Attachments
                </Typography>

                {/* File Type Dropdown */}
                <Box sx={{ mb: 1.5 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.75rem', 
                    color: '#333',
                    mb: 0.5,
                    fontWeight: 500
                  }}>
                    Type
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      value={selectedFileType}
                      onChange={(e) => setSelectedFileType(e.target.value)}
                      sx={{
                        height: 32,
                        fontSize: '0.75rem'
                      }}
                      displayEmpty
                    >
                      <MenuItem value="" sx={{ fontSize: '0.75rem' }}>Select Type</MenuItem>
                      {fileTypeOptions.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: '0.75rem' }}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                {/* Images Upload Section */}
                <Box sx={{ mb: 1.5 }}>
                  <Typography variant="body2" sx={{ 
                    fontSize: '0.75rem', 
                    color: '#333',
                    mb: 0.5,
                    fontWeight: 500
                  }}>
                    Images
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <IconButton
                      size="small"
                      sx={{
                        width: 32,
                        height: 32,
                        border: '1px solid #d0d0d0',
                        borderRadius: 1,
                        backgroundColor: '#f8f9fa',
                        '&:hover': {
                          backgroundColor: '#e9ecef'
                        }
                      }}
                    >
                      <CameraIcon sx={{ fontSize: 16, color: '#666' }} />
                    </IconButton>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<UploadIcon sx={{ fontSize: 14 }} />}
                      onClick={handleFileUpload}
                      sx={{
                        height: 32,
                        fontSize: '0.7rem',
                        backgroundColor: '#4caf50',
                        textTransform: 'none',
                        px: 2,
                        '&:hover': {
                          backgroundColor: '#45a049'
                        }
                      }}
                    >
                      Upload Files
                    </Button>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={handleFileUpload}
                      sx={{
                        height: 32,
                        fontSize: '0.7rem',
                        backgroundColor: '#2196f3',
                        textTransform: 'none',
                        px: 2,
                        '&:hover': {
                          backgroundColor: '#1976d2'
                        }
                      }}
                    >
                      ADD
                    </Button>
                  </Box>
                </Box>

                {/* File Attachments Table */}
                <Box>
                  <TableContainer component={Paper} elevation={0} sx={{ 
                    border: '1px solid #e0e0e0',
                    maxHeight: 150
                  }}>
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ 
                            fontSize: '0.75rem', 
                            fontWeight: 600,
                            py: 1,
                            backgroundColor: '#f8f9fa'
                          }}>
                            Image Type
                          </TableCell>
                          <TableCell sx={{ 
                            fontSize: '0.75rem', 
                            fontWeight: 600,
                            py: 1,
                            backgroundColor: '#f8f9fa'
                          }}>
                            Action
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {attachments.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={2} align="center" sx={{ 
                              fontSize: '0.75rem',
                              color: '#666',
                              py: 2
                            }}>
                              No files attached
                            </TableCell>
                          </TableRow>
                        ) : (
                          attachments.map((attachment) => (
                            <TableRow key={attachment.id}>
                              <TableCell sx={{ fontSize: '0.75rem', py: 1 }}>
                                {attachment.type}
                              </TableCell>
                              <TableCell sx={{ fontSize: '0.75rem', py: 1 }}>
                                <IconButton
                                  size="small"
                                  onClick={() => handleDeleteAttachment(attachment.id)}
                                  sx={{ p: 0.5 }}
                                >
                                  <DeleteIcon sx={{ fontSize: 14, color: '#f44336' }} />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}