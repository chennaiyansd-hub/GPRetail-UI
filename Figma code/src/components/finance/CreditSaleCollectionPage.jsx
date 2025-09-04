import { useState, useCallback, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  InputAdornment,
  Chip,
  Divider,
  TableFooter,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert
} from '@mui/material';
import {
  Search as SearchIcon,
  Save as SaveIcon,
  NoteAdd as NewIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  AccountBalance as BankIcon,
  LocationOn as LocationIcon,
  Payment as PaymentIcon,
  Receipt as ReceiptIcon,
  CurrencyRupee as CurrencyIcon,
  Close as CloseIcon
} from '@mui/icons-material';

const CreditSaleCollectionPage = ({ themeSettings, onBack, onNavigationChange }) => {
  // State for customer and payment details
  const [customerDetails, setCustomerDetails] = useState({
    customer: 'JOSEPH',
    company: 'QUANTO TEXTILES',
    billDate: '2021-11-26'
  });

  const [balanceInfo, setBalanceInfo] = useState({
    balance: 538.00,
    payable: 538.00,
    rounding: 0.00
  });

  const [paymentDetails, setPaymentDetails] = useState({
    collectedAt: 'Settlement Counter',
    location: 'CHENNAI',
    counter: 'F BILL',
    paymentDate: '2021-11-26',
    mode: 'Card',
    bank: 'SBI',
    remarks: ''
  });

  const [summaryInfo, setSummaryInfo] = useState({
    discount: 0.00,
    allocated: 538.00,
    tds: false,
    paidAmount: 538.00
  });

  // Bill details table data
  const [billData, setBillData] = useState([
    {
      id: 1,
      sNo: 1,
      billNo: 'FMJ-CB21/22-00001',
      billDate: '2021-11-29',
      billed: 538.00,
      paid: 0.00,
      selected: true,
      balance: 538.00,
      amount: 538.00,
      discount: 0.00,
      newBalance: 0.00
    }
  ]);

  // Dialog states
  const [newEntryDialog, setNewEntryDialog] = useState(false);
  const [searchDialog, setSearchDialog] = useState(false);
  const [saveConfirmDialog, setSaveConfirmDialog] = useState(false);

  // Dropdown options
  const companyOptions = [
    'QUANTO TEXTILES',
    'TEXTILE MILLS CO',
    'FABRIC WORLD LTD',
    'COTTON TEXTILES'
  ];

  const collectedAtOptions = [
    'Settlement Counter',
    'Main Counter',
    'Regional Office',
    'Branch Office'
  ];

  const paymentModeOptions = [
    'Card',
    'Cash',
    'Cheque',
    'Bank Transfer',
    'UPI',
    'Net Banking'
  ];

  const bankOptions = [
    'SBI',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Union Bank',
    'Bank of Baroda'
  ];

  // Update navigation when component mounts
  useEffect(() => {
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: ['Finance Menus', 'Credit Sale Collection'],
        canGoBack: true,
        onBack: onBack
      });
    }
  }, [onNavigationChange, onBack]);

  // Calculate totals
  const calculateTotals = useCallback(() => {
    return billData.reduce((totals, row) => ({
      billed: totals.billed + row.billed,
      amount: totals.amount + row.amount,
      discount: totals.discount + row.discount,
      newBalance: totals.newBalance + row.newBalance
    }), { billed: 0, amount: 0, discount: 0, newBalance: 0 });
  }, [billData]);

  const totals = calculateTotals();

  // Handle bill row selection
  const handleRowSelection = (id, checked) => {
    setBillData(prev => prev.map(row => 
      row.id === id ? { ...row, selected: checked } : row
    ));
  };

  // Handle amount change in bill table
  const handleAmountChange = (id, newAmount) => {
    setBillData(prev => prev.map(row => 
      row.id === id ? { 
        ...row, 
        amount: parseFloat(newAmount) || 0,
        newBalance: row.balance - (parseFloat(newAmount) || 0)
      } : row
    ));
  };

  // Handle save operation
  const handleSave = () => {
    setSaveConfirmDialog(false);
    // Add save logic here
    console.log('Saving credit sale collection data:', {
      customerDetails,
      paymentDetails,
      billData,
      summaryInfo
    });
  };

  // Handle new entry
  const handleNewEntry = () => {
    // Reset form data
    setCustomerDetails({
      customer: '',
      company: '',
      billDate: new Date().toISOString().split('T')[0]
    });
    setPaymentDetails({
      collectedAt: '',
      location: '',
      counter: '',
      paymentDate: new Date().toISOString().split('T')[0],
      mode: '',
      bank: '',
      remarks: ''
    });
    setBillData([]);
    setNewEntryDialog(false);
  };

  return (
    <Box sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: '#f8f9fa',
      overflow: 'hidden'
    }}>
      {/* Header Section */}
      <Paper sx={{ 
        backgroundColor: '#ffffff',
        borderRadius: 0,
        boxShadow: 'none',
        borderBottom: '2px solid #e0e0e0',
        px: 3,
        py: 2,
        flexShrink: 0
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ReceiptIcon sx={{ fontSize: 28, color: '#6c5ce7' }} />
            <Box>
              <Typography variant="h5" sx={{ 
                fontWeight: 700, 
                color: '#2c2c2c',
                fontSize: '1.5rem',
                letterSpacing: '0.5px'
              }}>
                Credit Sale Collection
              </Typography>
              <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.875rem' }}>
                Manage credit sales collection and payment processing
              </Typography>
            </Box>
          </Box>
          
          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              variant="contained"
              startIcon={<NewIcon />}
              onClick={() => setNewEntryDialog(true)}
              sx={{
                backgroundColor: '#00b894',
                '&:hover': { backgroundColor: '#00a085' },
                borderRadius: 2,
                px: 3,
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              New
            </Button>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={() => setSaveConfirmDialog(true)}
              sx={{
                backgroundColor: '#0984e3',
                '&:hover': { backgroundColor: '#0770c4' },
                borderRadius: 2,
                px: 3,
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Save
            </Button>
            <Button
              variant="outlined"
              startIcon={<SearchIcon />}
              onClick={() => setSearchDialog(true)}
              sx={{
                borderColor: '#6c5ce7',
                color: '#6c5ce7',
                '&:hover': { 
                  borderColor: '#5f3dc4',
                  backgroundColor: 'rgba(108, 92, 231, 0.04)'
                },
                borderRadius: 2,
                px: 3,
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Search
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Main Content - Two Column Layout */}
      <Box sx={{ 
        flex: 1,
        p: 2,
        display: 'flex',
        gap: 2,
        overflow: 'hidden'
      }}>
        {/* Left Panel - Customer & Payment Details (40% width) */}
        <Card sx={{ 
          width: '40%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#ffffff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: 3,
          overflow: 'hidden'
        }}>
          <CardContent sx={{ p: 3, flex: 1, overflow: 'auto' }}>
            {/* Customer & Company Details */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ 
                fontWeight: 600, 
                color: '#2c2c2c', 
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <PersonIcon sx={{ fontSize: 20, color: '#6c5ce7' }} />
                Customer & Company Details
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Customer"
                    value={customerDetails.customer}
                    onChange={(e) => setCustomerDetails(prev => ({ ...prev, customer: e.target.value }))}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton size="small">
                            <SearchIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                    sx={{ mb: 2 }}
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Company</InputLabel>
                    <Select
                      value={customerDetails.company}
                      label="Company"
                      onChange={(e) => setCustomerDetails(prev => ({ ...prev, company: e.target.value }))}
                    >
                      {companyOptions.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Bill Date"
                    type="date"
                    value={customerDetails.billDate}
                    onChange={(e) => setCustomerDetails(prev => ({ ...prev, billDate: e.target.value }))}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Balance Information */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ 
                fontWeight: 600, 
                color: '#2c2c2c', 
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <CurrencyIcon sx={{ fontSize: 20, color: '#00b894' }} />
                Balance Information
              </Typography>
              
              <Box sx={{ 
                backgroundColor: '#f8f9fa',
                borderRadius: 2,
                p: 2,
                border: '1px solid #e0e0e0'
              }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: '#666666' }}>Balance:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#2c2c2c' }}>
                    ₹{balanceInfo.balance.toFixed(2)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" sx={{ color: '#666666' }}>Payable/Rounding:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#2c2c2c' }}>
                    ₹{balanceInfo.payable.toFixed(2)} / ₹{balanceInfo.rounding.toFixed(2)}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Payment Details */}
            <Box>
              <Typography variant="h6" sx={{ 
                fontWeight: 600, 
                color: '#2c2c2c', 
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <PaymentIcon sx={{ fontSize: 20, color: '#0984e3' }} />
                Payment Details
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Collected At</InputLabel>
                    <Select
                      value={paymentDetails.collectedAt}
                      label="Collected At"
                      onChange={(e) => setPaymentDetails(prev => ({ ...prev, collectedAt: e.target.value }))}
                    >
                      {collectedAtOptions.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Location/Counter"
                    value={`${paymentDetails.location} / ${paymentDetails.counter}`}
                    onChange={(e) => {
                      const [location, counter] = e.target.value.split(' / ');
                      setPaymentDetails(prev => ({ ...prev, location: location || '', counter: counter || '' }));
                    }}
                    sx={{ mb: 2 }}
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Payment Date"
                    type="date"
                    value={paymentDetails.paymentDate}
                    onChange={(e) => setPaymentDetails(prev => ({ ...prev, paymentDate: e.target.value }))}
                    InputLabelProps={{ shrink: true }}
                    sx={{ mb: 2 }}
                  />
                </Grid>
                
                <Grid item xs={6}>
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Mode</InputLabel>
                    <Select
                      value={paymentDetails.mode}
                      label="Mode"
                      onChange={(e) => setPaymentDetails(prev => ({ ...prev, mode: e.target.value }))}
                    >
                      {paymentModeOptions.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={6}>
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Bank</InputLabel>
                    <Select
                      value={paymentDetails.bank}
                      label="Bank"
                      onChange={(e) => setPaymentDetails(prev => ({ ...prev, bank: e.target.value }))}
                    >
                      {bankOptions.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Remarks"
                    multiline
                    rows={3}
                    value={paymentDetails.remarks}
                    onChange={(e) => setPaymentDetails(prev => ({ ...prev, remarks: e.target.value }))}
                    placeholder="Enter any additional remarks..."
                  />
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>

        {/* Right Panel - Bill Details Table (60% width) */}
        <Card sx={{ 
          width: '60%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#ffffff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: 3,
          overflow: 'hidden'
        }}>
          <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Summary Info Row */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              mb: 3,
              p: 2,
              backgroundColor: '#f8f9fa',
              borderRadius: 2,
              border: '1px solid #e0e0e0'
            }}>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Box>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Discount
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#2c2c2c' }}>
                    ₹{summaryInfo.discount.toFixed(2)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#666666', fontSize: '0.75rem' }}>
                    Allocated
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#2c2c2c' }}>
                    ₹{summaryInfo.allocated.toFixed(2)}
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={summaryInfo.tds}
                      onChange={(e) => setSummaryInfo(prev => ({ ...prev, tds: e.target.checked }))}
                      size="small"
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ fontSize: '0.8125rem' }}>
                      {summaryInfo.tds ? 'TDS' : 'No TDS'}
                    </Typography>
                  }
                />
                
                <TextField
                  label="Paid Amount"
                  value={summaryInfo.paidAmount}
                  onChange={(e) => setSummaryInfo(prev => ({ ...prev, paidAmount: parseFloat(e.target.value) || 0 }))}
                  size="small"
                  sx={{ width: 120 }}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>
                  }}
                />
              </Box>
            </Box>

            {/* Bill Details Table */}
            <TableContainer sx={{ flex: 1, border: '1px solid #e0e0e0', borderRadius: 2 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>S.No</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>Bill No</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>Bill Date</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>Billed</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>Paid</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5, textAlign: 'center' }}>☑</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>Balance</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>Discount</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem', py: 1.5 }}>New Balance</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {billData.map((row) => (
                    <TableRow key={row.id} sx={{ '&:hover': { backgroundColor: '#f8f9fa' } }}>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>{row.sNo}</TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>{row.billNo}</TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>{row.billDate}</TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>₹{row.billed.toFixed(2)}</TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>₹{row.paid.toFixed(2)}</TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1, textAlign: 'center' }}>
                        <Checkbox
                          size="small"
                          checked={row.selected}
                          onChange={(e) => handleRowSelection(row.id, e.target.checked)}
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>₹{row.balance.toFixed(2)}</TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>
                        <TextField
                          size="small"
                          value={row.amount}
                          onChange={(e) => handleAmountChange(row.id, e.target.value)}
                          sx={{ width: 80 }}
                          inputProps={{ style: { fontSize: '0.8125rem', textAlign: 'right' } }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>₹{row.discount.toFixed(2)}</TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem', py: 1 }}>₹{row.newBalance.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow sx={{ backgroundColor: '#f0f0f0', fontWeight: 600 }}>
                    <TableCell colSpan={3} sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>
                      Showing all {billData.length} rows
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>₹{totals.billed.toFixed(2)}</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem' }}></TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem' }}></TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem' }}></TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>₹{totals.amount.toFixed(2)}</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>₹{totals.discount.toFixed(2)}</TableCell>
                    <TableCell sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>₹{totals.newBalance.toFixed(2)}</TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>

      {/* New Entry Dialog */}
      <Dialog open={newEntryDialog} onClose={() => setNewEntryDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>New Credit Sale Collection</Typography>
            <IconButton onClick={() => setNewEntryDialog(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 3 }}>
            This will clear all current data and start a new credit sale collection entry.
          </Alert>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setNewEntryDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleNewEntry} variant="contained" color="primary">
            Create New Entry
          </Button>
        </DialogActions>
      </Dialog>

      {/* Save Confirmation Dialog */}
      <Dialog open={saveConfirmDialog} onClose={() => setSaveConfirmDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Save Credit Sale Collection</DialogTitle>
        <DialogContent>
          <Alert severity="success" sx={{ mb: 2 }}>
            Are you sure you want to save this credit sale collection entry?
          </Alert>
          <Typography variant="body2" sx={{ color: '#666666' }}>
            Customer: {customerDetails.customer}<br />
            Company: {customerDetails.company}<br />
            Total Amount: ₹{summaryInfo.paidAmount.toFixed(2)}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setSaveConfirmDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Save Collection
          </Button>
        </DialogActions>
      </Dialog>

      {/* Search Dialog */}
      <Dialog open={searchDialog} onClose={() => setSearchDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Search Credit Sale Collections</Typography>
            <IconButton onClick={() => setSearchDialog(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Customer Name"
                placeholder="Search by customer name..."
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Bill Number"
                placeholder="Search by bill number..."
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="From Date"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="To Date"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setSearchDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button variant="contained" startIcon={<SearchIcon />}>
            Search
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export { CreditSaleCollectionPage };