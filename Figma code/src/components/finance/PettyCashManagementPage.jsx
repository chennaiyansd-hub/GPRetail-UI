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
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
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
  Image as ImagesIcon,
  CalendarToday as CalendarIcon,
  Download as DownloadIcon,
  Visibility as ViewLedgerIcon,
  NoteAdd as NewLedgerIcon
} from '@mui/icons-material';

// Import the reference image
import pettyCashReference from 'figma:asset/f324b9c13e5b57b9c55384631549c6407d9bcd5b.png';

export function PettyCashManagementPage({ themeSettings, onNavigationChange, onBack }) {
  // Left panel form state
  const [formData, setFormData] = useState({
    ledger: 'Petty Cash',
    company: 'QUANTO TEXTILES',
    location: 'MADURAI',
    date: '26-11-2021'
  });

  // Cash summary state
  const [cashSummary, setCashSummary] = useState({
    opening: '0',
    cashTransferIn: '0',
    voucherIncome: '0',
    cashTransferOut: '0',
    voucherExpense: '0',
    pettyCashExpenses: '0',
    closing: '0'
  });

  // Expense grid state - matching the reference image exactly
  const [expenseData, setExpenseData] = useState([
    {
      id: 1,
      selected: false,
      particular: 'Courier',
      total: 0,
      day1: 0,
      day2: 0,
      day3: 0,
      day4: 0,
      day5: 0,
      day6: 0,
      day7: 0,
      day8: 0,
      day9: 0
    },
    {
      id: 2,
      selected: false,
      particular: 'Electric Bill',
      total: 0,
      day1: 0,
      day2: 0,
      day3: 0,
      day4: 0,
      day5: 0,
      day6: 0,
      day7: 0,
      day8: 0,
      day9: 0
    },
    {
      id: 3,
      selected: false,
      particular: 'Tea',
      total: 0,
      day1: 0,
      day2: 0,
      day3: 0,
      day4: 0,
      day5: 0,
      day6: 0,
      day7: 0,
      day8: 0,
      day9: 0
    },
    {
      id: 4,
      selected: false,
      particular: 'Transport',
      total: 0,
      day1: 0,
      day2: 0,
      day3: 0,
      day4: 0,
      day5: 0,
      day6: 0,
      day7: 0,
      day8: 0,
      day9: 0
    },
    {
      id: 5,
      selected: false,
      particular: 'Water',
      total: 0,
      day1: 0,
      day2: 0,
      day3: 0,
      day4: 0,
      day5: 0,
      day6: 0,
      day7: 0,
      day8: 0,
      day9: 0
    }
  ]);

  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalRows: 5,
    rowsPerPage: 10
  });

  // Select all state
  const [selectAll, setSelectAll] = useState(false);

  // New Ledger dialog state
  const [newLedgerDialogOpen, setNewLedgerDialogOpen] = useState(false);
  const [newLedgerData, setNewLedgerData] = useState({
    type: 'Petty Cash In-Direct Expense',
    group: 'Petty Cash In-Direct Expense',
    name: '',
    contactPerson: '',
    phoneNo: '',
    emailId: ''
  });

  // Handle form field changes
  const handleInputChange = useCallback((section, field) => (event) => {
    const value = event.target.value;
    
    switch (section) {
      case 'form':
        setFormData(prev => ({ ...prev, [field]: value }));
        break;
      case 'cash':
        setCashSummary(prev => ({ ...prev, [field]: value }));
        break;
    }
  }, []);

  // Handle expense data changes
  const handleExpenseChange = useCallback((rowId, field, value) => {
    setExpenseData(prev => prev.map(row => {
      if (row.id === rowId) {
        const updatedRow = { ...row, [field]: value };
        
        // Recalculate total if it's a day field
        if (field.startsWith('day')) {
          updatedRow.total = 
            updatedRow.day1 + updatedRow.day2 + updatedRow.day3 + 
            updatedRow.day4 + updatedRow.day5 + updatedRow.day6 + 
            updatedRow.day7 + updatedRow.day8 + updatedRow.day9;
        }
        
        return updatedRow;
      }
      return row;
    }));
  }, []);

  // Handle checkbox selection
  const handleRowSelect = useCallback((rowId) => {
    setExpenseData(prev => prev.map(row => 
      row.id === rowId ? { ...row, selected: !row.selected } : row
    ));
  }, []);

  // Handle select all
  const handleSelectAll = useCallback(() => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    setExpenseData(prev => prev.map(row => ({ ...row, selected: newSelectAll })));
  }, [selectAll]);

  // Handle form actions
  const handleViewLedger = () => {
    console.log('Opening ledger view');
    alert('View Ledger functionality would open here');
  };

  const handleSave = () => {
    console.log('Saving petty cash data:', { formData, cashSummary, expenseData });
    alert('Petty Cash data saved successfully!');
  };

  const handleDownload = () => {
    console.log('Downloading/Exporting data');
    alert('Download/Export functionality would open here');
  };

  const handleAddDate = () => {
    console.log('Adding new date entry');
    alert('Add Date functionality would open here');
  };

  // New Ledger dialog handlers
  const handleNewLedger = () => {
    setNewLedgerDialogOpen(true);
  };

  const handleNewLedgerClose = () => {
    setNewLedgerDialogOpen(false);
    // Reset form data
    setNewLedgerData({
      type: 'Petty Cash In-Direct Expense',
      group: 'Petty Cash In-Direct Expense',
      name: '',
      contactPerson: '',
      phoneNo: '',
      emailId: ''
    });
  };

  const handleNewLedgerSave = () => {
    console.log('Saving new ledger:', newLedgerData);
    alert('New Ledger created successfully!');
    handleNewLedgerClose();
  };

  const handleNewLedgerInputChange = (field) => (event) => {
    const value = event.target.value;
    setNewLedgerData(prev => ({ ...prev, [field]: value }));
  };

  // Dropdown options
  const ledgerOptions = ['Petty Cash', 'Cash Account', 'Bank Account'];
  const companyOptions = ['QUANTO TEXTILES', 'ABC Textiles', 'XYZ Mills'];
  const locationOptions = ['MADURAI', 'CHENNAI', 'BANGALORE', 'MUMBAI'];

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
          Finance / Petty Cash Management
        </Typography>
        
        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Button
            variant="outlined"
            startIcon={<ViewLedgerIcon sx={{ fontSize: 12 }} />}
            onClick={handleViewLedger}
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
            View Ledger
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<NewLedgerIcon sx={{ fontSize: 12 }} />}
            onClick={handleNewLedger}
            size="small"
            sx={{ 
              minWidth: 75,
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
            New Ledger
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
          
          <IconButton
            onClick={handleDownload}
            size="small"
            sx={{ 
              width: 22,
              height: 22,
              borderRadius: 1,
              border: '1px solid #d0d0d0',
              color: '#666',
              '&:hover': { 
                borderColor: '#999',
                backgroundColor: '#f5f5f5'
              }
            }}
          >
            <DownloadIcon sx={{ fontSize: 12 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Main Content Area */}
      <Box sx={{ 
        flex: 1,
        display: 'flex',
        overflow: 'hidden',
        minHeight: 0
      }}>
        {/* Left Column (40%) - Ledger & Cash Details */}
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
            <Stack spacing={1}>
              {/* Ledger Selection */}
              <Box>
                <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Ledger
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.ledger}
                    onChange={handleInputChange('form', 'ledger')}
                    sx={{ height: 24, fontSize: '0.65rem' }}
                    displayEmpty
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          sx={{ p: 0.1, mr: 0.5 }}
                        >
                          <CloseIcon sx={{ fontSize: 10 }} />
                        </IconButton>
                      </InputAdornment>
                    }
                  >
                    {ledgerOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Company Selection */}
              <Box>
                <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Company
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.company}
                    onChange={handleInputChange('form', 'company')}
                    sx={{ height: 24, fontSize: '0.65rem' }}
                    displayEmpty
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          sx={{ p: 0.1, mr: 0.5 }}
                        >
                          <CloseIcon sx={{ fontSize: 10 }} />
                        </IconButton>
                      </InputAdornment>
                    }
                  >
                    {companyOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Location Selection */}
              <Box>
                <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Location
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.location}
                    onChange={handleInputChange('form', 'location')}
                    sx={{ height: 24, fontSize: '0.65rem' }}
                    displayEmpty
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          sx={{ p: 0.1, mr: 0.5 }}
                        >
                          <CloseIcon sx={{ fontSize: 10 }} />
                        </IconButton>
                      </InputAdornment>
                    }
                  >
                    {locationOptions.map((option) => (
                      <MenuItem key={option} value={option} sx={{ fontSize: '0.65rem' }}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Date Picker */}
              <Box>
                <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                  Date
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange('form', 'date')}
                    sx={{ 
                      '& .MuiOutlinedInput-root': { 
                        height: 24, 
                        fontSize: '0.65rem',
                        backgroundColor: '#e3f2fd' // Light blue background like in reference
                      } 
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <CalendarIcon sx={{ fontSize: 12, color: '#42a5f5' }} />
                        </InputAdornment>
                      )
                    }}
                  />
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleAddDate}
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
                    <AddIcon sx={{ fontSize: 12 }} />
                  </Button>
                </Box>
              </Box>

              {/* Divider */}
              <Divider sx={{ my: 1 }} />

              {/* Cash Summary Fields */}
              <Stack spacing={0.75}>
                {/* Opening */}
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Opening
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={cashSummary.opening}
                    disabled
                    sx={{ 
                      '& .MuiOutlinedInput-root': { 
                        height: 24, 
                        fontSize: '0.65rem',
                        backgroundColor: '#f5f5f5'
                      } 
                    }}
                  />
                </Box>

                {/* Cash Transfer In */}
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Cash Transfer In
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={cashSummary.cashTransferIn}
                    onChange={handleInputChange('cash', 'cashTransferIn')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Box>

                {/* Voucher Income (+) */}
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Voucher Income (+)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={cashSummary.voucherIncome}
                    onChange={handleInputChange('cash', 'voucherIncome')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Box>

                {/* Cash Transfer Out (-) */}
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Cash Transfer Out (-)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={cashSummary.cashTransferOut}
                    onChange={handleInputChange('cash', 'cashTransferOut')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Box>

                {/* Voucher Expense (-) */}
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Voucher Expense (-)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={cashSummary.voucherExpense}
                    onChange={handleInputChange('cash', 'voucherExpense')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Box>

                {/* Petty Cash Expenses (-) */}
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Petty Cash Expenses (-)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={cashSummary.pettyCashExpenses}
                    onChange={handleInputChange('cash', 'pettyCashExpenses')}
                    sx={{ '& .MuiOutlinedInput-root': { height: 24, fontSize: '0.65rem' } }}
                  />
                </Box>

                {/* Closing */}
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', color: '#333', mb: 0.25, fontWeight: 500 }}>
                    Closing
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={cashSummary.closing}
                    disabled
                    sx={{ 
                      '& .MuiOutlinedInput-root': { 
                        height: 24, 
                        fontSize: '0.65rem',
                        backgroundColor: '#f5f5f5'
                      } 
                    }}
                  />
                </Box>
              </Stack>
            </Stack>
          </Box>
        </Box>

        {/* Right Column (60%) - Expense Grid */}
        <Box sx={{ 
          flex: '0 0 60%',
          display: 'flex',
          flexDirection: 'column',
          p: 0.5,
          pl: 0.25,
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
                        px: 0.5,
                        width: 40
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
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 120 }}>Particulars</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 60 }}>Total</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>1</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>2</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>3</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>4</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>5</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>6</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>7</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>8</TableCell>
                    <TableCell sx={{ fontSize: '0.55rem', fontWeight: 600, py: 0.25, px: 0.5, backgroundColor: '#4fc3f7', color: '#ffffff', width: 50 }}>9</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {expenseData.map((row) => (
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
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.particular}</TableCell>
                      <TableCell sx={{ fontSize: '0.55rem', py: 0.25, px: 0.5 }}>{row.total}</TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day1}
                          onChange={(e) => handleExpenseChange(row.id, 'day1', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day2}
                          onChange={(e) => handleExpenseChange(row.id, 'day2', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day3}
                          onChange={(e) => handleExpenseChange(row.id, 'day3', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day4}
                          onChange={(e) => handleExpenseChange(row.id, 'day4', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day5}
                          onChange={(e) => handleExpenseChange(row.id, 'day5', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day6}
                          onChange={(e) => handleExpenseChange(row.id, 'day6', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day7}
                          onChange={(e) => handleExpenseChange(row.id, 'day7', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day8}
                          onChange={(e) => handleExpenseChange(row.id, 'day8', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 0.125, px: 0.25 }}>
                        <TextField
                          size="small"
                          value={row.day9}
                          onChange={(e) => handleExpenseChange(row.id, 'day9', parseFloat(e.target.value) || 0)}
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              height: 18, 
                              fontSize: '0.5rem',
                              width: 40
                            } 
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            
            {/* Pagination Footer */}
            <Box sx={{ 
              borderTop: '1px solid #e0e0e0',
              p: 0.5,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#f8f9fa',
              flexShrink: 0
            }}>
              <Typography sx={{ fontSize: '0.55rem', color: '#666' }}>
                Showing all {pagination.totalRows} rows
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* New Ledger Dialog */}
      <Dialog
        open={newLedgerDialogOpen}
        onClose={handleNewLedgerClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)'
          }
        }}
      >
        <DialogTitle sx={{ 
          p: 2, 
          pb: 1,
          borderBottom: '1px solid #e0e0e0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ArrowBackIcon 
              sx={{ 
                fontSize: 18, 
                color: '#42a5f5',
                cursor: 'pointer',
                '&:hover': { color: '#2196f3' }
              }} 
              onClick={handleNewLedgerClose}
            />
            <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, color: '#2c2c2c' }}>
              Finance / Manage Ledger Entry
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              size="small"
              onClick={handleNewLedgerClose}
              sx={{ 
                minWidth: 50,
                height: 24,
                fontSize: '0.65rem',
                borderColor: '#d0d0d0',
                color: '#666',
                textTransform: 'none',
                px: 1,
                '&:hover': { 
                  borderColor: '#999',
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              Close
            </Button>
            <Button
              variant="outlined"
              size="small"
              onClick={handleNewLedgerSave}
              sx={{ 
                minWidth: 50,
                height: 24,
                fontSize: '0.65rem',
                borderColor: '#d0d0d0',
                color: '#666',
                textTransform: 'none',
                px: 1,
                '&:hover': { 
                  borderColor: '#999',
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              Save
            </Button>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ 
            fontSize: '1.1rem', 
            fontWeight: 600, 
            color: '#2c2c2c',
            mb: 3
          }}>
            Create Ledger
          </Typography>

          <Stack spacing={2.5}>
            {/* Type Field */}
            <Box>
              <Typography sx={{ fontSize: '0.875rem', color: '#333', mb: 0.5, fontWeight: 500 }}>
                Type
              </Typography>
              <FormControl fullWidth size="small">
                <Select
                  value={newLedgerData.type}
                  onChange={handleNewLedgerInputChange('type')}
                  sx={{ 
                    height: 36, 
                    fontSize: '0.875rem',
                    backgroundColor: '#f8f9fa'
                  }}
                  displayEmpty
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        sx={{ p: 0.25, mr: 0.5 }}
                      >
                        <CloseIcon sx={{ fontSize: 12 }} />
                      </IconButton>
                    </InputAdornment>
                  }
                >
                  <MenuItem value="Petty Cash In-Direct Expense" sx={{ fontSize: '0.875rem' }}>
                    Petty Cash In-Direct Expense
                  </MenuItem>
                  <MenuItem value="Direct Expense" sx={{ fontSize: '0.875rem' }}>
                    Direct Expense
                  </MenuItem>
                  <MenuItem value="Indirect Expense" sx={{ fontSize: '0.875rem' }}>
                    Indirect Expense
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Group Field */}
            <Box>
              <Typography sx={{ fontSize: '0.875rem', color: '#333', mb: 0.5, fontWeight: 500 }}>
                Group
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={newLedgerData.group}
                onChange={handleNewLedgerInputChange('group')}
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    height: 36, 
                    fontSize: '0.875rem',
                    backgroundColor: '#f8f9fa'
                  } 
                }}
              />
            </Box>

            {/* Name Field */}
            <Box>
              <Typography sx={{ fontSize: '0.875rem', color: '#333', mb: 0.5, fontWeight: 500 }}>
                Name
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={newLedgerData.name}
                onChange={handleNewLedgerInputChange('name')}
                placeholder="A"
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    height: 36, 
                    fontSize: '0.875rem'
                  } 
                }}
              />
            </Box>

            {/* Contact Person Field */}
            <Box>
              <Typography sx={{ fontSize: '0.875rem', color: '#333', mb: 0.5, fontWeight: 500 }}>
                Contact Person
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={newLedgerData.contactPerson}
                onChange={handleNewLedgerInputChange('contactPerson')}
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    height: 36, 
                    fontSize: '0.875rem'
                  } 
                }}
              />
            </Box>

            {/* Phone No Field */}
            <Box>
              <Typography sx={{ fontSize: '0.875rem', color: '#333', mb: 0.5, fontWeight: 500 }}>
                Phone No
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={newLedgerData.phoneNo}
                onChange={handleNewLedgerInputChange('phoneNo')}
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    height: 36, 
                    fontSize: '0.875rem'
                  } 
                }}
              />
            </Box>

            {/* Email Id Field */}
            <Box>
              <Typography sx={{ fontSize: '0.875rem', color: '#333', mb: 0.5, fontWeight: 500 }}>
                Email Id
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={newLedgerData.emailId}
                onChange={handleNewLedgerInputChange('emailId')}
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    height: 36, 
                    fontSize: '0.875rem'
                  } 
                }}
              />
            </Box>
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}