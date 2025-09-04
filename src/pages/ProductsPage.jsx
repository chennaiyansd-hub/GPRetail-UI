import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Button,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Fab,
} from '@mui/material'
import {
  Search,
  Add,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  FilterList,
} from '@mui/icons-material'

const ProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [filterCategory, setFilterCategory] = useState('')

  const products = [
    {
      id: 1,
      name: 'Premium Silk Saree',
      category: 'Sarees',
      price: '₹15,450',
      stock: 25,
      sku: 'SKU001',
      image: 'https://via.placeholder.com/300x200?text=Silk+Saree',
      status: 'In Stock',
      description: 'Beautiful handwoven silk saree with traditional patterns'
    },
    {
      id: 2,
      name: 'Designer Cotton Kurti',
      category: 'Kurtis',
      price: '₹2,890',
      stock: 45,
      sku: 'SKU002',
      image: 'https://via.placeholder.com/300x200?text=Cotton+Kurti',
      status: 'In Stock',
      description: 'Comfortable cotton kurti with modern design'
    },
    {
      id: 3,
      name: 'Bridal Lehenga Set',
      category: 'Lehengas',
      price: '₹45,000',
      stock: 8,
      sku: 'SKU003',
      image: 'https://via.placeholder.com/300x200?text=Bridal+Lehenga',
      status: 'Low Stock',
      description: 'Exquisite bridal lehenga with heavy embroidery'
    },
    {
      id: 4,
      name: 'Banarasi Dupatta',
      category: 'Dupatta',
      price: '₹3,250',
      stock: 0,
      sku: 'SKU004',
      image: 'https://via.placeholder.com/300x200?text=Banarasi+Dupatta',
      status: 'Out of Stock',
      description: 'Traditional Banarasi dupatta with gold work'
    },
    {
      id: 5,
      name: 'Formal Shirt',
      category: 'Shirts',
      price: '₹1,890',
      stock: 32,
      sku: 'SKU005',
      image: 'https://via.placeholder.com/300x200?text=Formal+Shirt',
      status: 'In Stock',
      description: 'Professional formal shirt for office wear'
    },
    {
      id: 6,
      name: 'Ethnic Palazzo Set',
      category: 'Sets',
      price: '₹4,500',
      stock: 18,
      sku: 'SKU006',
      image: 'https://via.placeholder.com/300x200?text=Palazzo+Set',
      status: 'In Stock',
      description: 'Trendy palazzo set with matching top'
    }
  ]

  const categories = ['All', 'Sarees', 'Kurtis', 'Lehengas', 'Dupatta', 'Shirts', 'Sets']

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === '' || filterCategory === 'All' || product.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleMenuClick = (event, product) => {
    setAnchorEl(event.currentTarget)
    setSelectedProduct(product)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedProduct(null)
  }

  const handleAddProduct = () => {
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Stock':
        return { backgroundColor: '#e8f5e8', color: '#2e7d32' }
      case 'Low Stock':
        return { backgroundColor: '#fff3e0', color: '#f57c00' }
      case 'Out of Stock':
        return { backgroundColor: '#fce4ec', color: '#c2185b' }
      default:
        return { backgroundColor: '#f5f5f5', color: '#757575' }
    }
  }

  return (
    <Box>
      <Box style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Typography variant="h4" style={{ fontWeight: 500 }}>
          Products
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddProduct}
          style={{ textTransform: 'none' }}
        >
          Add Product
        </Button>
      </Box>

      <Card style={{ marginBottom: 24 }}>
        <CardContent style={{ padding: 20 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search products..."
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
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={filterCategory}
                  label="Category"
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <Chip label={`Total: ${products.length}`} color="primary" />
                <Chip label={`In Stock: ${products.filter(p => p.status === 'In Stock').length}`} color="success" />
                <Chip label={`Low Stock: ${products.filter(p => p.status === 'Low Stock').length}`} color="warning" />
                <Chip label={`Out of Stock: ${products.filter(p => p.status === 'Out of Stock').length}`} color="error" />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {filteredProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={product.name}
                style={{ objectFit: 'cover' }}
              />
              <CardContent style={{ flexGrow: 1, padding: 16 }}>
                <Box style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <Typography variant="h6" style={{ fontWeight: 500, fontSize: '1rem' }}>
                    {product.name}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={(e) => handleMenuClick(e, product)}
                    style={{ padding: 4 }}
                  >
                    <MoreVert style={{ fontSize: 18 }} />
                  </IconButton>
                </Box>
                
                <Typography variant="body2" style={{ color: '#757575', marginBottom: 8 }}>
                  {product.category} • {product.sku}
                </Typography>
                
                <Typography variant="body2" style={{ marginBottom: 12, lineHeight: 1.4 }}>
                  {product.description}
                </Typography>
                
                <Box style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <Typography variant="h6" style={{ fontWeight: 600, color: '#1976d2' }}>
                    {product.price}
                  </Typography>
                  <Typography variant="body2" style={{ color: '#757575' }}>
                    Stock: {product.stock}
                  </Typography>
                </Box>
                
                <Chip
                  label={product.status}
                  size="small"
                  style={{
                    ...getStatusColor(product.status),
                    fontWeight: 500,
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredProducts.length === 0 && (
        <Box style={{ textAlign: 'center', padding: 48 }}>
          <Typography variant="h6" style={{ color: '#757575', marginBottom: 16 }}>
            No products found
          </Typography>
          <Typography variant="body2" style={{ color: '#999999' }}>
            Try adjusting your search or filter criteria
          </Typography>
        </Box>
      )}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <Visibility style={{ marginRight: 8, fontSize: 20 }} />
          View Details
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <Edit style={{ marginRight: 8, fontSize: 20 }} />
          Edit Product
        </MenuItem>
        <MenuItem onClick={handleMenuClose} style={{ color: '#f44336' }}>
          <Delete style={{ marginRight: 8, fontSize: 20 }} />
          Delete Product
        </MenuItem>
      </Menu>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>Add New Product</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} style={{ marginTop: 8 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Product Name"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select label="Category">
                  {categories.slice(1).map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Price"
                variant="outlined"
                InputProps={{
                  startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Stock Quantity"
                type="number"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="SKU"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Image URL"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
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
            Add Product
          </Button>
        </DialogActions>
      </Dialog>

      <Fab
        color="primary"
        aria-label="add"
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
        }}
        onClick={handleAddProduct}
      >
        <Add />
      </Fab>
    </Box>
  )
}

export default ProductsPage