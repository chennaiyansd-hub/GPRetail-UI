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
  CardContent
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
  Close as CloseIcon
} from '@mui/icons-material';

export function InvoicePage({ themeSettings, onNavigationChange, onBack }) {
  // Form state management - matching the reference image exactly
  const [formData, setFormData] = useState({
    company: 'QUANTO TEXTILES',
    entryDate: '2021-12-15',
    invoiceDate: '2021-12-02',
    lrNo: '',
    supplier: 'SHREE FASHION',
    interstate: false,
    invoiceNo: '123',
    lrExpense: ''
  });

  // Charge line composer state
  const [chargeLineData, setChargeLineData] = useState({
    type: 'Amount On',
    amountOn: '0',
    disPercent: '0',
    discount: '0',
    tax: '0',
    tValue: '0',
    nettAmount: '0'
  });

  // Bill value and flags state
  const [billData, setBillData] = useState({
    billValue: '0',
    expensePercent: '0',
    expenseAmount: '0',
    pieces: '0',
    bundles: '0',
    taxIncludedOnPrice: false,
    internalVendor: false,
    discountOnTotalValue: false,
    agentCommission: false
  });

  // Summary panel state
  const [summaryData, setSummaryData] = useState({
    lrNo: '',
    lrExpense: '',
    baseAmount: '0',
    discount: '0',
    pcsDiscount: '0',
    taxCharges: '0',
    grossAmount: '0',
    rounding: '0',
    netAmount: '0'
  });

  // Inverse calculation state
  const [inverseData, setInverseData] = useState({
    amountOn: 'Amount On',
    taxValue: '',
    billValue: '',
    discountPercent: '',
    computed: ''
  });

  // Invoices table state
  const [invoices, setInvoices] = useState([]);

  // Handle form field changes
  const handleInputChange = useCallback((section, field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    
    switch (section) {
      case 'form':
        setFormData(prev => ({ ...prev, [field]: value }));
        break;
      case 'charge':
        setChargeLineData(prev => ({ ...prev, [field]: value }));
        break;
      case 'bill':
        setBillData(prev => ({ ...prev, [field]: value }));
        break;
      case 'summary':
        setSummaryData(prev => ({ ...prev, [field]: value }));
        break;
      case 'inverse':
        setInverseData(prev => ({ ...prev, [field]: value }));
        break;
    }
  }, []);

  // Handle form actions
  const handleNew = () => {
    setFormData({
      company: '',
      entryDate: '',
      invoiceDate: '',
      lrNo: '',
      supplier: '',
      interstate: false,
      invoiceNo: '',
      lrExpense: ''
    });
    setChargeLineData({
      type: 'Amount On',
      amountOn: '0',
      disPercent: '0',
      discount: '0',
      tax: '0',
      tValue: '0',
      nettAmount: '0'
    });
    setBillData({
      billValue: '0',
      expensePercent: '0',
      expenseAmount: '0',
      pieces: '0',
      bundles: '0',
      taxIncludedOnPrice: false,
      internalVendor: false,
      discountOnTotalValue: false,
      agentCommission: false
    });
    setInvoices([]);
  };

  const handleSave = () => {
    console.log('Saving invoice:', { formData, billData, summaryData });
    alert('Invoice saved successfully!');
  };

  const handleSearch = () => {
    console.log('Opening search dialog');
    alert('Search functionality would open here');
  };

  const handlePrint = () => {
    console.log('Printing invoice');
    alert('Print functionality would open here');
  };

  const handleAddCharge = () => {
    console.log('Adding charge line:', chargeLineData);
    alert('Charge line added!');
  };

  const handleAddInvoice = () => {
    const newInvoice = {
      id: Date.now(),
      company: formData.company,
      invoiceNo: formData.invoiceNo,
      date: formData.invoiceDate,
      bundlesPiece: `${billData.bundles}/${billData.pieces}`,
      base: summaryData.baseAmount,
      tax: summaryData.taxCharges,
      expense: `${billData.expensePercent}%/₹${billData.expenseAmount}`,
      total: summaryData.netAmount
    };
    
    setInvoices(prev => [...prev, newInvoice]);
    alert('Invoice added to table!');
  };

  const handleAddInverse = () => {
    console.log('Adding inverse calculation:', inverseData);
    alert('Inverse calculation added!');
  };

  const handleSaveNext = () => {
    handleSave();
    handleNew();
    alert('Saved and ready for next invoice!');
  };

  const handleClear = () => {
    handleNew();
    setSummaryData({
      lrNo: '',
      lrExpense: '',
      baseAmount: '0',
      discount: '0',
      pcsDiscount: '0',
      taxCharges: '0',
      grossAmount: '0',
      rounding: '0',
      netAmount: '0'
    });
    alert('Form cleared!');
  };

  // Dropdown options
  const companyOptions = ['QUANTO TEXTILES', 'ABC Textiles', 'XYZ Mills'];
  const supplierOptions = ['SHREE FASHION', 'SPEEDY', 'Fast Express'];
  const chargeTypeOptions = ['Amount On', 'Tax Base', 'Discount Base'];
  const amountOnOptions = ['Amount On', 'Base Amount', 'Tax Amount'];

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
          Warehouse / Invoice
        </Typography>
        
        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 0.5 }}>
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
        </Box>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ 
        flex: 1,
        display: 'flex',
        overflow: 'hidden',
        minHeight: 0
      }}>
        {/* Left Section (70%) */}
        <Box sx={{ 
          flex: '0 0 70%',
          display: 'flex',
          flexDirection: 'column',
          p: 0.5,
          pr: 0.25,
          overflow: 'hidden'
        }}>
          {/* Header Form */}
          <Box sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1, 
            p: 0.75,
            mb: 0.5,
            flexShrink: 0
          }}>
            {/* Row 1 */}
            <Grid container spacing={0.75} sx={{ mb: 0.75 }}>
              <Grid item xs={4}>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * Company
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.company}
                    onChange={handleInputChange('form', 'company')}
                    sx={{ height: 22, fontSize: '0.6rem' }}
                    displayEmpty
                  >
                    {companyOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.6rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={4}>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * Entry Date
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={formData.entryDate}
                  onChange={handleInputChange('form', 'entryDate')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 22,
                      fontSize: '0.6rem'
                    }
                  }}
                />
              </Grid>
              
              <Grid item xs={4}>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * Invoice Date
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={formData.invoiceDate}
                  onChange={handleInputChange('form', 'invoiceDate')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 22,
                      fontSize: '0.6rem'
                    }
                  }}
                />
              </Grid>
            </Grid>

            {/* Row 2 */}
            <Grid container spacing={0.75}>
              <Grid item xs={4}>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * Supplier
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.supplier}
                    onChange={handleInputChange('form', 'supplier')}
                    sx={{ height: 22, fontSize: '0.6rem' }}
                    displayEmpty
                  >
                    {supplierOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.6rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={2}>
                <Box sx={{ mt: 1.5 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.interstate}
                        onChange={handleInputChange('form', 'interstate')}
                        size="small"
                        sx={{ '& .MuiSvgIcon-root': { fontSize: 12 } }}
                      />
                    }
                    label={
                      <Typography sx={{ fontSize: '0.6rem', color: '#333' }}>
                        Interstate
                      </Typography>
                    }
                    sx={{ ml: 0 }}
                  />
                </Box>
              </Grid>
              
              <Grid item xs={3}>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * Invoice No
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={formData.invoiceNo}
                  onChange={handleInputChange('form', 'invoiceNo')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 22,
                      fontSize: '0.6rem'
                    }
                  }}
                />
              </Grid>
              
              <Grid item xs={3}>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * LR No
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={formData.lrNo}
                  onChange={handleInputChange('form', 'lrNo')}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 22,
                      fontSize: '0.6rem'
                    }
                  }}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Charge Entry Row */}
          <Box sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1, 
            p: 0.5,
            mb: 0.5,
            flexShrink: 0
          }}>
            <Grid container spacing={0.5} alignItems="end">
              <Grid item xs={1.5}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Type</Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={chargeLineData.type}
                    onChange={handleInputChange('charge', 'type')}
                    sx={{ height: 20, fontSize: '0.55rem' }}
                  >
                    {chargeTypeOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.55rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={1.3}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Amount On</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={chargeLineData.amountOn}
                  onChange={handleInputChange('charge', 'amountOn')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Dis%</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={chargeLineData.disPercent}
                  onChange={handleInputChange('charge', 'disPercent')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1.3}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Discount</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={chargeLineData.discount}
                  onChange={handleInputChange('charge', 'discount')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Tax</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={chargeLineData.tax}
                  onChange={handleInputChange('charge', 'tax')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1.3}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>T.Value</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={chargeLineData.tValue}
                  onChange={handleInputChange('charge', 'tValue')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1.4}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Nett Amount</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={chargeLineData.nettAmount}
                  onChange={handleInputChange('charge', 'nettAmount')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1.2}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Action</Typography>
                <Button
                  variant="contained"
                  size="small"
                  onClick={handleAddCharge}
                  sx={{
                    height: 20,
                    fontSize: '0.55rem',
                    backgroundColor: '#f44336',
                    color: '#ffffff',
                    textTransform: 'none',
                    minWidth: 35,
                    px: 0.5,
                    '&:hover': { backgroundColor: '#d32f2f' }
                  }}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Bill Summary + Flags */}
          <Box sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1, 
            p: 0.5,
            mb: 0.5,
            flexShrink: 0
          }}>
            <Grid container spacing={0.5} alignItems="center">
              {/* Input Fields */}
              <Grid item xs={8}>
                <Grid container spacing={0.25}>
                  <Grid item xs={2.4}>
                    <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Bill Value</Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={billData.billValue}
                      onChange={handleInputChange('bill', 'billValue')}
                      sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                    />
                  </Grid>
                  
                  <Grid item xs={2.4}>
                    <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Expense %</Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={billData.expensePercent}
                      onChange={handleInputChange('bill', 'expensePercent')}
                      sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                    />
                  </Grid>
                  
                  <Grid item xs={2.4}>
                    <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Expense ₹</Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={billData.expenseAmount}
                      onChange={handleInputChange('bill', 'expenseAmount')}
                      sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                    />
                  </Grid>
                  
                  <Grid item xs={2.4}>
                    <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Pieces</Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={billData.pieces}
                      onChange={handleInputChange('bill', 'pieces')}
                      sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                    />
                  </Grid>
                  
                  <Grid item xs={2.4}>
                    <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>Bundles</Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={billData.bundles}
                      onChange={handleInputChange('bill', 'bundles')}
                      sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                    />
                  </Grid>
                </Grid>
              </Grid>

              {/* Checkboxes */}
              <Grid item xs={3}>
                <Grid container spacing={0}>
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={billData.taxIncludedOnPrice}
                          onChange={handleInputChange('bill', 'taxIncludedOnPrice')}
                          size="small"
                          sx={{ '& .MuiSvgIcon-root': { fontSize: 10 } }}
                        />
                      }
                      label={<Typography sx={{ fontSize: '0.5rem', color: '#333' }}>Tax Included On Price</Typography>}
                      sx={{ ml: 0 }}
                    />
                  </Grid>
                  
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={billData.discountOnTotalValue}
                          onChange={handleInputChange('bill', 'discountOnTotalValue')}
                          size="small"
                          sx={{ '& .MuiSvgIcon-root': { fontSize: 10 } }}
                        />
                      }
                      label={<Typography sx={{ fontSize: '0.5rem', color: '#333' }}>Discount on Total Value</Typography>}
                      sx={{ ml: 0 }}
                    />
                  </Grid>
                  
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={billData.internalVendor}
                          onChange={handleInputChange('bill', 'internalVendor')}
                          size="small"
                          sx={{ '& .MuiSvgIcon-root': { fontSize: 10 } }}
                        />
                      }
                      label={<Typography sx={{ fontSize: '0.5rem', color: '#333' }}>Internal Vendor</Typography>}
                      sx={{ ml: 0 }}
                    />
                  </Grid>
                  
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={billData.agentCommission}
                          onChange={handleInputChange('bill', 'agentCommission')}
                          size="small"
                          sx={{ '& .MuiSvgIcon-root': { fontSize: 10 } }}
                        />
                      }
                      label={<Typography sx={{ fontSize: '0.5rem', color: '#333' }}>Agent Commission</Typography>}
                      sx={{ ml: 0 }}
                    />
                  </Grid>
                </Grid>
              </Grid>

              {/* Add Invoice Button */}
              <Grid item xs={1}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={handleAddInvoice}
                  sx={{
                    height: 20,
                    fontSize: '0.55rem',
                    backgroundColor: '#42a5f5',
                    color: '#ffffff',
                    textTransform: 'none',
                    minWidth: 65,
                    px: 0.5,
                    '&:hover': { backgroundColor: '#2196f3' }
                  }}
                >
                  Add Invoice
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Invoice Details Table */}
          <Box sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1,
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            mb: 0.5
          }}>
            <TableContainer sx={{ flex: 1, minHeight: 0 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Company</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Invoice No</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Date</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Bundles/Piece</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Base</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Tax</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Expense %/₹</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Total</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5 }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {invoices.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} align="center" sx={{ 
                        fontSize: '0.55rem',
                        color: '#666',
                        py: 1
                      }}>
                        {/* Empty table */}
                      </TableCell>
                    </TableRow>
                  ) : (
                    invoices.map((invoice) => (
                      <TableRow key={invoice.id} hover>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{invoice.company}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{invoice.invoiceNo}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{invoice.date}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{invoice.bundlesPiece}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{invoice.base}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{invoice.tax}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{invoice.expense}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>₹{invoice.total}</TableCell>
                        <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>
                          <Box sx={{ display: 'flex', gap: 0.25 }}>
                            <IconButton size="small" sx={{ p: 0.1 }}>
                              <EditIcon sx={{ fontSize: 8, color: '#42a5f5' }} />
                            </IconButton>
                            <IconButton size="small" sx={{ p: 0.1 }}>
                              <DeleteIcon sx={{ fontSize: 8, color: '#f44336' }} />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Inverse Calculation */}
          <Box sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1, 
            p: 0.5,
            flexShrink: 0
          }}>
            <Grid container spacing={0.5} alignItems="center">
              <Grid item xs={2}>
                <Typography sx={{ fontSize: '0.55rem', color: '#333', mb: 0.25 }}>
                  Inverse Calculation
                </Typography>
              </Grid>
              
              <Grid item xs={1.8}>
                <FormControl fullWidth size="small">
                  <Select
                    value={inverseData.amountOn}
                    onChange={handleInputChange('inverse', 'amountOn')}
                    sx={{ height: 20, fontSize: '0.55rem' }}
                  >
                    {amountOnOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.55rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={1.5}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="tax value"
                  value={inverseData.taxValue}
                  onChange={handleInputChange('inverse', 'taxValue')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1.5}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="bill value"
                  value={inverseData.billValue}
                  onChange={handleInputChange('inverse', 'billValue')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={1.5}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="discount %"
                  value={inverseData.discountPercent}
                  onChange={handleInputChange('inverse', 'discountPercent')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 20, fontSize: '0.55rem' } }}
                />
              </Grid>
              
              <Grid item xs={2.5}>
                <TextField
                  fullWidth
                  size="small"
                  value={inverseData.computed}
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 20,
                      fontSize: '0.55rem',
                      backgroundColor: '#f5f5f5'
                    }
                  }}
                />
              </Grid>
              
              <Grid item xs={1.2}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={handleAddInverse}
                  sx={{
                    height: 20,
                    fontSize: '0.55rem',
                    backgroundColor: '#ff9800',
                    color: '#ffffff',
                    textTransform: 'none',
                    minWidth: 35,
                    px: 0.5,
                    '&:hover': { backgroundColor: '#f57c00' }
                  }}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* Right Section (30%) */}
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
            flexDirection: 'column'
          }}>
            <Stack spacing={0.5} sx={{ flex: 1 }}>
              {/* LR No */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * LR No
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.lrNo}
                  onChange={handleInputChange('summary', 'lrNo')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 22, fontSize: '0.6rem' } }}
                />
              </Box>

              {/* LR Expense */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  * LR Expense
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.lrExpense}
                  onChange={handleInputChange('summary', 'lrExpense')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 22, fontSize: '0.6rem' } }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" sx={{ p: 0.1 }}>
                          <EditIcon sx={{ fontSize: 10, color: '#666' }} />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Box>

              {/* Base Amount */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Base Amount
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.baseAmount}
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 22,
                      fontSize: '0.6rem',
                      backgroundColor: '#f5f5f5'
                    }
                  }}
                />
              </Box>

              {/* Discount */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Discount
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.discount}
                  onChange={handleInputChange('summary', 'discount')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 22, fontSize: '0.6rem' } }}
                />
              </Box>

              {/* Pcs Discount */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Pcs Discount
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.pcsDiscount}
                  onChange={handleInputChange('summary', 'pcsDiscount')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 22, fontSize: '0.6rem' } }}
                />
              </Box>

              {/* Tax Charges */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Tax Charges
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.taxCharges}
                  onChange={handleInputChange('summary', 'taxCharges')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 22, fontSize: '0.6rem' } }}
                />
              </Box>

              {/* Gross Amount */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Gross Amount
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.grossAmount}
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 22,
                      fontSize: '0.6rem',
                      backgroundColor: '#f5f5f5'
                    }
                  }}
                />
              </Box>

              {/* Rounding */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Rounding
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.rounding}
                  onChange={handleInputChange('summary', 'rounding')}
                  sx={{ '& .MuiOutlinedInput-root': { height: 22, fontSize: '0.6rem' } }}
                />
              </Box>

              {/* Net Amount */}
              <Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Net Amount
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={summaryData.netAmount}
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 22,
                      fontSize: '0.6rem',
                      backgroundColor: '#f8f9fa',
                      fontWeight: 600
                    }
                  }}
                />
              </Box>
            </Stack>
          </Box>
        </Box>
      </Box>

      {/* Footer Actions */}
      <Box sx={{ 
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e0e0e0',
        px: 1,
        py: 0.25,
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 0.5,
        height: '28px',
        alignItems: 'center',
        flexShrink: 0
      }}>
        <Button
          variant="contained"
          onClick={handleSaveNext}
          sx={{
            backgroundColor: '#42a5f5',
            color: '#ffffff',
            textTransform: 'none',
            fontSize: '0.6rem',
            px: 1,
            height: 22,
            '&:hover': { backgroundColor: '#2196f3' }
          }}
        >
          Save & Next
        </Button>
        
        <Button
          variant="contained"
          onClick={handleSave}
          sx={{
            backgroundColor: '#4caf50',
            color: '#ffffff',
            textTransform: 'none',
            fontSize: '0.6rem',
            px: 1,
            height: 22,
            '&:hover': { backgroundColor: '#45a049' }
          }}
        >
          Save
        </Button>
        
        <Button
          variant="outlined"
          onClick={handleClear}
          sx={{
            borderColor: '#d0d0d0',
            color: '#666',
            textTransform: 'none',
            fontSize: '0.6rem',
            px: 1,
            height: 22,
            '&:hover': { borderColor: '#999', backgroundColor: '#f5f5f5' }
          }}
        >
          Clear
        </Button>
      </Box>
    </Box>
  );
}