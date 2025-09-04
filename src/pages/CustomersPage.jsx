import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
} from '@mui/material'
import {
  Search,
  Add,
  MoreVert,
  Edit,
  Delete,
  Phone,
  Email,
  LocationOn,
} from '@mui/icons-material'

const CustomersPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)

  const customers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 98765 43210',
      location: 'Mumbai, Maharashtra',
      totalOrders: 45,
      totalSpent: '₹2,45,670',
      status: 'Active',
      joinDate: '2023-01-15'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 87654 32109',
      location: 'Delhi, Delhi',
      totalOrders: 32,
      totalSpent: '₹1,89,450',
      status: 'Active',
      joinDate: '2023-02-20'
    },
    {
      id: 3,
      name: 'Amit Singh',
      email: 'amit.singh@email.com',
      phone: '+91 76543 21098',
      location: 'Bangalore, Karnataka',
      totalOrders: 28,
      totalSpent: '₹1,56,890',
      status: 'Inactive',
      joinDate: '2023-03-10'
    },
    {
      id: 4,
      name: 'Sunita Devi',
      email: 'sunita.devi@email.com',
      phone: '+91 65432 10987',
      location: 'Chennai, Tamil Nadu',
      totalOrders: 52,
      totalSpent: '₹3,12,450',
      status: 'Active',
      joinDate: '2022-12-05'
    },
    {
      id: 5,
      name: 'Vikram Patel',
      email: 'vikram.patel@email.com',
      phone: '+91 54321 09876',
      location: 'Ahmedabad, Gujarat',
      totalOrders: 19,
      totalSpent: '₹98,750',
      status: 'Active',
      joinDate: '2023-04-18'
    }
  ]

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleMenuClick = (event, customer) => {
    setAnchorEl(event.currentTarget)
    setSelectedCustomer(customer)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedCustomer(null)
  }

  const handleAddCustomer = () => {
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  return (
    <Box>
      <Box style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Typography variant="h4" style={{ fontWeight: 500 }}>
          Customers
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddCustomer}
          style={{ textTransform: 'none' }}
        >
          Add Customer
        </Button>
      </Box>

      <Card style={{ marginBottom: 24 }}>
        <CardContent style={{ padding: 20 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search style={{ color: '#757575' }} />
                    </InputAdornment>
                  ),
                }}
                style={{ backgroundColor: '#f5f5f5', borderRadius: 8 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Box style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <Chip label={`Total: ${customers.length}`} color="primary" />
                <Chip label={`Active: ${customers.filter(c => c.status === 'Active').length}`} color="success" />
                <Chip label={`Inactive: ${customers.filter(c => c.status === 'Inactive').length}`} color="default" />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow style={{ backgroundColor: '#f5f5f5' }}>
                <TableCell style={{ fontWeight: 600 }}>Customer</TableCell>
                <TableCell style={{ fontWeight: 600 }}>Contact</TableCell>
                <TableCell style={{ fontWeight: 600 }}>Location</TableCell>
                <TableCell style={{ fontWeight: 600 }}>Orders</TableCell>
                <TableCell style={{ fontWeight: 600 }}>Total Spent</TableCell>
                <TableCell style={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell style={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id} hover>
                  <TableCell>
                    <Box style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Avatar style={{ backgroundColor: '#1976d2', width: 40, height: 40 }}>
                        {customer.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body1" style={{ fontWeight: 500 }}>
                          {customer.name}
                        </Typography>
                        <Typography variant="caption" style={{ color: '#757575' }}>
                          Joined {customer.joinDate}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Box style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                        <Email style={{ fontSize: 16, color: '#757575' }} />
                        <Typography variant="body2">{customer.email}</Typography>
                      </Box>
                      <Box style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Phone style={{ fontSize: 16, color: '#757575' }} />
                        <Typography variant="body2">{customer.phone}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <LocationOn style={{ fontSize: 16, color: '#757575' }} />
                      <Typography variant="body2">{customer.location}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" style={{ fontWeight: 500 }}>
                      {customer.totalOrders}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" style={{ fontWeight: 500, color: '#4caf50' }}>
                      {customer.totalSpent}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={customer.status}
                      size="small"
                      style={{
                        backgroundColor: customer.status === 'Active' ? '#e8f5e8' : '#fce4ec',
                        color: customer.status === 'Active' ? '#2e7d32' : '#c2185b',
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, customer)}
                    >
                      <MoreVert />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <Edit style={{ marginRight: 8, fontSize: 20 }} />
          Edit Customer
        </MenuItem>
        <MenuItem onClick={handleMenuClose} style={{ color: '#f44336' }}>
          <Delete style={{ marginRight: 8, fontSize: 20 }} />
          Delete Customer
        </MenuItem>
      </Menu>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Customer</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} style={{ marginTop: 8 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Location"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={3}
                variant="outlined"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions style={{ padding: 20 }}>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleCloseDialog}>
            Add Customer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default CustomersPage