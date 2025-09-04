import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  Paper,
} from '@mui/material';
import {
  Add as AddIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  Download as DownloadIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Receipt as ReceiptIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock invoice data
const invoices = [
  { 
    id: 1, 
    invoiceNo: 'INV001', 
    date: '2024-01-15', 
    customer: 'Textile Mills Ltd', 
    amount: 45000, 
    paid: 45000,
    status: 'Paid',
    dueDate: '2024-02-14'
  },
  { 
    id: 2, 
    invoiceNo: 'INV002', 
    date: '2024-01-14', 
    customer: 'Fashion House', 
    amount: 32000, 
    paid: 0,
    status: 'Pending',
    dueDate: '2024-02-13'
  },
  { 
    id: 3, 
    invoiceNo: 'INV003', 
    date: '2024-01-13', 
    customer: 'Garment Factory', 
    amount: 67000, 
    paid: 30000,
    status: 'Partial',
    dueDate: '2024-02-12'
  },
  { 
    id: 4, 
    invoiceNo: 'INV004', 
    date: '2024-01-12', 
    customer: 'Export Co.', 
    amount: 89000, 
    paid: 0,
    status: 'Overdue',
    dueDate: '2024-01-12'
  },
  { 
    id: 5, 
    invoiceNo: 'INV005', 
    date: '2024-01-11', 
    customer: 'Local Retailer', 
    amount: 23000, 
    paid: 23000,
    status: 'Paid',
    dueDate: '2024-02-10'
  },
];

export function InvoiceManagement() {
  const [selectedInvoices, setSelectedInvoices] = useState([]);

  const columns = [
    { field: 'invoiceNo', headerName: 'Invoice No', width: 120 },
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'customer', headerName: 'Customer', width: 200 },
    { 
      field: 'amount', 
      headerName: 'Amount', 
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'paid', 
      headerName: 'Paid', 
      width: 130,
      renderCell: (params) => `₹${params.value.toLocaleString()}`
    },
    { 
      field: 'balance',
      headerName: 'Balance', 
      width: 130,
      renderCell: (params) => `₹${(params.row.amount - params.row.paid).toLocaleString()}`
    },
    { field: 'dueDate', headerName: 'Due Date', width: 120 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          size="small"
          color={
            params.value === 'Paid' ? 'success' :
            params.value === 'Partial' ? 'info' :
            params.value === 'Pending' ? 'warning' : 'error'
          }
        />
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="primary" title="View">
            <ViewIcon />
          </IconButton>
          <IconButton size="small" color="primary" title="Edit">
            <EditIcon />
          </IconButton>
          <IconButton size="small" color="info" title="Print">
            <PrintIcon />
          </IconButton>
          <IconButton size="small" color="secondary" title="Email">
            <EmailIcon />
          </IconButton>
          <IconButton size="small" color="error" title="Delete">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const getStatusStats = () => {
    const stats = {
      total: invoices.length,
      totalAmount: invoices.reduce((sum, inv) => sum + inv.amount, 0),
      paid: invoices.filter(inv => inv.status === 'Paid').length,
      paidAmount: invoices.filter(inv => inv.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0),
      pending: invoices.filter(inv => inv.status === 'Pending').length,
      pendingAmount: invoices.filter(inv => inv.status === 'Pending').reduce((sum, inv) => sum + inv.amount, 0),
      overdue: invoices.filter(inv => inv.status === 'Overdue').length,
      overdueAmount: invoices.filter(inv => inv.status === 'Overdue').reduce((sum, inv) => sum + inv.amount, 0),
    };
    return stats;
  };

  const stats = getStatusStats();

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header Actions */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Invoice Management
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    size="small"
                  >
                    Export
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                  >
                    New Invoice
                  </Button>
                </Box>
              </Box>

              {/* Quick Stats */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e3f2fd' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                      {stats.total}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Total Invoices
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#1976d2', fontWeight: 600 }}>
                      ₹{stats.totalAmount.toLocaleString()}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c' }}>
                      {stats.paid}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Paid Invoices
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#388e3c', fontWeight: 600 }}>
                      ₹{stats.paidAmount.toLocaleString()}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00' }}>
                      {stats.pending}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Pending Invoices
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#f57c00', fontWeight: 600 }}>
                      ₹{stats.pendingAmount.toLocaleString()}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#ffebee' }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#d32f2f' }}>
                      {stats.overdue}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Overdue Invoices
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#d32f2f', fontWeight: 600 }}>
                      ₹{stats.overdueAmount.toLocaleString()}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Invoices Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Invoices List
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<PrintIcon />}
                    size="small"
                    disabled={selectedInvoices.length === 0}
                  >
                    Print Selected
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<EmailIcon />}
                    size="small"
                    disabled={selectedInvoices.length === 0}
                  >
                    Email Selected
                  </Button>
                </Box>
              </Box>
              <Box sx={{ height: 400, width: '100%' }}>
                <DataGrid
                  rows={invoices}
                  columns={columns}
                  pageSize={5}
                  rowsPerPageOptions={[5, 10, 20]}
                  checkboxSelection
                  disableSelectionOnClick
                  onSelectionModelChange={(newSelection) => {
                    setSelectedInvoices(newSelection);
                  }}
                  sx={{
                    '& .MuiDataGrid-columnHeaders': {
                      backgroundColor: '#f5f5f5',
                      fontWeight: 600,
                    },
                    '& .MuiDataGrid-row': {
                      '&:hover': {
                        backgroundColor: '#f8f9fa',
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}