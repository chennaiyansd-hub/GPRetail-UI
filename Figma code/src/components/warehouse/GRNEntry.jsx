import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Grid,
  Divider,
  AppBar,
  Toolbar,
  Card,
  CardContent,
  Stack,
  Tooltip,
} from '@mui/material';
import {
  ArrowBack as ArrowLeft,
  Add,
  Save,
  Search,
  Info,
  Refresh,
  Remove,
  MoreHoriz,
} from '@mui/icons-material';

// Mock data for dropdowns
const suppliersData = [
  { value: 'supplier1', label: 'Amreen Textiles Pvt Ltd' },
  { value: 'supplier2', label: 'Fashion House Chennai' },
  { value: 'supplier3', label: 'Silk Center Madurai' },
  { value: 'supplier4', label: 'Designer Boutique' },
];

const marketsData = [
  { value: 'chennai', label: 'Chennai Market' },
  { value: 'madurai', label: 'Madurai Market' },
  { value: 'coimbatore', label: 'Coimbatore Market' },
  { value: 'bangalore', label: 'Bangalore Market' },
];

const productsData = [
  { value: 'BABA SUIT', label: 'BABA SUIT' },
  { value: 'DESIGNER SUIT', label: 'DESIGNER SUIT' },
  { value: 'COTTON SUIT', label: 'COTTON SUIT' },
  { value: 'SILK SAREE', label: 'SILK SAREE' },
  { value: 'DESIGNER LEHENGA', label: 'DESIGNER LEHENGA' },
];

const brandsData = [
  { value: 'biba', label: 'Biba' },
  { value: 'westside', label: 'Westside' },
  { value: 'fabindia', label: 'FabIndia' },
  { value: 'ethnicwear', label: 'Ethnic Wear Co.' },
];

const colorsData = [
  { value: 'red', label: 'Red' },
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'black', label: 'Black' },
  { value: 'white', label: 'White' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'pink', label: 'Pink' },
  { value: 'purple', label: 'Purple' },
];

const hsnCodesData = [
  { value: 'hsn001', label: 'HSN62034319 - Men\'s Suits' },
  { value: 'hsn002', label: 'HSN62046318 - Women\'s Suits' },
  { value: 'hsn003', label: 'HSN62052000 - Men\'s Shirts' },
  { value: 'hsn004', label: 'HSN62053000 - Men\'s Trousers' },
];

const patternData = [
  { value: 'plain', label: 'Plain' },
  { value: 'printed', label: 'Printed' },
  { value: 'embroidered', label: 'Embroidered' },
  { value: 'striped', label: 'Striped' },
];

const styleData = [
  { value: 'regular', label: 'Regular' },
  { value: 'slim', label: 'Slim' },
  { value: 'casual', label: 'Casual' },
  { value: 'formal', label: 'Formal' },
];

const fitData = [
  { value: 'regular', label: 'Regular' },
  { value: 'slim', label: 'Slim' },
  { value: 'loose', label: 'Loose' },
  { value: 'tight', label: 'Tight' },
];

const sleeveData = [
  { value: 'full', label: 'Full' },
  { value: 'half', label: 'Half' },
  { value: 'sleeveless', label: 'Sleeveless' },
  { value: 'quarter', label: 'Quarter' },
];

const typeData = [
  { value: 'formal', label: 'Formal' },
  { value: 'casual', label: 'Casual' },
  { value: 'party', label: 'Party' },
  { value: 'ethnic', label: 'Ethnic' },
];

const materialData = [
  { value: 'cotton', label: 'Cotton' },
  { value: 'silk', label: 'Silk' },
  { value: 'polyester', label: 'Polyester' },
  { value: 'linen', label: 'Linen' },
];

const sizeData = [
  { value: 'Jump', label: 'Jump' },
  { value: 'S', label: 'S' },
  { value: 'M', label: 'M' },
  { value: 'L', label: 'L' },
  { value: 'XL', label: 'XL' },
  { value: 'XXL', label: 'XXL' },
];

export function GRNEntry() {
  const [productForm, setProductForm] = useState({
    product: 'BABA SUIT',
    brand: '',
    color: '',
    hsnCode: '',
    sTax: 'GST 5-12 %',
    pattern: '',
    style: '',
    fit: '',
    sleeve: '',
    type: '',
    material: '',
    pdPercent: '',
    pdValue: '',
    buyingPrice: '',
    sDiscount: '',
    pTax: '',
    sTaxValue: '',
    poList: '0/0'
  });

  const [inventoryRows, setInventoryRows] = useState([]);

  // New state for the persistent input form
  const [inventoryInput, setInventoryInput] = useState({
    size: '',
    designNo: '',
    qty: '',
    cost: '',
    costMargin: '',
    mrp: '',
    price: '',
    dPrice: '',
    amount: '0.00'
  });

  const [totals, setTotals] = useState({
    itemValue: '101,840.00',
    totalMarginOP: '4.88',
    total: '106,812.00',
    mrp: '125,450.00',
    distPercent: '12.5',
    final: '109,875.00',
    summaryTotal: '0.00',
    taxable: '0.00',
    tax: '0.00',
    discount: '0.00',
    qty: '0.00/1.73'
  });

  const [filters, setFilters] = useState({
    supplier: '',
    market: ''
  });

  // Calculate totals when inventory rows change
  useEffect(() => {
    calculateTotals();
  }, [inventoryRows]);

  const calculateTotals = () => {
    let totalAmount = 0;
    let totalQty = 0;
    let totalTaxable = 0;
    let totalTax = 0;
    let totalDiscount = 0;

    inventoryRows.forEach(row => {
      const qty = parseFloat(row.qty) || 0;
      const cost = parseFloat(row.cost) || 0;
      const amount = qty * cost;
      
      totalAmount += amount;
      totalQty += qty;
      totalTaxable += amount * 0.95; // Assuming 5% tax exclusion
      totalTax += amount * 0.12; // 12% tax rate
      totalDiscount += amount * 0.02; // 2% discount
    });

    setTotals(prev => ({
      ...prev,
      summaryTotal: totalAmount.toFixed(2),
      taxable: totalTaxable.toFixed(2),
      tax: totalTax.toFixed(2),
      discount: totalDiscount.toFixed(2),
      qty: `${totalQty.toFixed(2)}/1.73`
    }));
  };

  // Update inventory input fields
  const updateInventoryInput = (field, value) => {
    setInventoryInput(prev => {
      const updated = { ...prev, [field]: value };
      
      // Auto-calculate amount when qty or cost changes
      if (field === 'qty' || field === 'cost') {
        const qty = parseFloat(field === 'qty' ? value : updated.qty) || 0;
        const cost = parseFloat(field === 'cost' ? value : updated.cost) || 0;
        updated.amount = (qty * cost).toFixed(2);
      }
      
      return updated;
    });
  };

  // Add inventory row from input
  const addInventoryFromInput = () => {
    // Validate required fields
    if (!inventoryInput.size || !inventoryInput.qty || !inventoryInput.cost) {
      alert('Please fill in Size, Qty, and Cost fields');
      return;
    }

    const newRow = {
      id: Date.now(), // Use timestamp as unique ID
      sNo: inventoryRows.length + 1,
      ...inventoryInput
    };
    
    setInventoryRows([...inventoryRows, newRow]);
    
    // Clear input form
    setInventoryInput({
      size: '',
      designNo: '',
      qty: '',
      cost: '',
      costMargin: '',
      mrp: '',
      price: '',
      dPrice: '',
      amount: '0.00'
    });
  };

  const removeInventoryRow = (id) => {
    setInventoryRows(inventoryRows.filter(row => row.id !== id));
  };

  const updateInventoryRow = (id, field, value) => {
    setInventoryRows(prev => prev.map(row => {
      if (row.id === id) {
        const updatedRow = { ...row, [field]: value };
        
        // Auto-calculate amount when qty or cost changes
        if (field === 'qty' || field === 'cost') {
          const qty = parseFloat(field === 'qty' ? value : updatedRow.qty) || 0;
          const cost = parseFloat(field === 'cost' ? value : updatedRow.cost) || 0;
          updatedRow.amount = (qty * cost).toFixed(2);
        }
        
        return updatedRow;
      }
      return row;
    }));
  };

  const updateProductForm = (field, value) => {
    setProductForm(prev => ({ ...prev, [field]: value }));
  };

  const updateFilters = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log('Saving GRN Entry:', { productForm, inventoryRows, totals, filters });
    alert('GRN Entry saved successfully!');
  };

  const handleNew = () => {
    // Reset all form data
    setProductForm({
      product: 'BABA SUIT',
      brand: '',
      color: '',
      hsnCode: '',
      sTax: 'GST 5-12 %',
      pattern: '',
      style: '',
      fit: '',
      sleeve: '',
      type: '',
      material: '',
      pdPercent: '',
      pdValue: '',
      buyingPrice: '',
      sDiscount: '',
      pTax: '',
      sTaxValue: '',
      poList: '0/0'
    });
    setInventoryRows([]);
    setFilters({
      supplier: '',
      market: ''
    });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', bgcolor: 'background.default' }}>
      {/* Header Bar - Dark blue bar at top */}
      <AppBar position="static" sx={{ bgcolor: '#1976d2', color: 'white' }}>
        <Toolbar sx={{ minHeight: '56px !important' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
            <Typography variant="h6" component="h1" sx={{ fontWeight: 500, fontSize: '1.1rem' }}>
              Warehouse / Inventory Entry
            </Typography>
            
            <Stack direction="row" spacing={1.5}>
              <Button 
                startIcon={<ArrowLeft />}
                color="inherit"
                size="small"
                sx={{ textTransform: 'none', fontSize: '0.8rem' }}
              >
                Last Saved
              </Button>
              
              <Button 
                startIcon={<Add />}
                color="inherit"
                size="small"
                sx={{ textTransform: 'none', fontSize: '0.8rem' }}
              >
                Attributes
              </Button>
            </Stack>
          </Box>
          
          <Stack direction="row" spacing={1}>
            <Button 
              onClick={handleNew}
              variant="outlined" 
              size="small" 
              sx={{ 
                color: 'white', 
                borderColor: 'white',
                textTransform: 'none',
                fontSize: '0.8rem',
                py: 0.5,
                '&:hover': { 
                  bgcolor: 'white', 
                  color: '#1976d2',
                  borderColor: 'white'
                }
              }}
            >
              New
            </Button>
            <Button 
              onClick={handleSave}
              variant="outlined"
              size="small"
              startIcon={<Save />}
              sx={{ 
                color: 'white', 
                borderColor: 'white',
                textTransform: 'none',
                fontSize: '0.8rem',
                py: 0.5,
                '&:hover': { 
                  bgcolor: 'white', 
                  color: '#1976d2',
                  borderColor: 'white'
                }
              }}
            >
              Save
            </Button>
            <IconButton 
              color="inherit"
              size="small"
              sx={{ p: 0.5 }}
            >
              <Search sx={{ fontSize: '1.2rem' }} />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Top Info/Filter Section - Compact horizontal area */}
      <Paper sx={{ borderRadius: 0, boxShadow: 1 }}>
        <Box sx={{ px: 2, py: 1.5 }}>
          <Grid container spacing={2} alignItems="center">
            {/* Left side - Filters */}
            <Grid item xs={12} md={6}>
              <Stack direction="row" spacing={2} alignItems="center">
                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <InputLabel sx={{ fontSize: '0.75rem' }}>SUPPLIER</InputLabel>
                  <Select
                    value={filters.supplier}
                    label="SUPPLIER"
                    onChange={(e) => updateFilters('supplier', e.target.value)}
                    sx={{ '& .MuiSelect-select': { py: 0.75, fontSize: '0.8rem' } }}
                  >
                    {suppliersData.map((supplier) => (
                      <MenuItem key={supplier.value} value={supplier.value}>
                        {supplier.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                
                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <InputLabel sx={{ fontSize: '0.75rem' }}>MARKET</InputLabel>
                  <Select
                    value={filters.market}
                    label="MARKET"
                    onChange={(e) => updateFilters('market', e.target.value)}
                    sx={{ '& .MuiSelect-select': { py: 0.75, fontSize: '0.8rem' } }}
                  >
                    {marketsData.map((market) => (
                      <MenuItem key={market.value} value={market.value}>
                        {market.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>
            </Grid>
            
            {/* Right side - Summary data points */}
            <Grid item xs={12} md={6}>
              <Stack direction="row" spacing={2} justifyContent="flex-end" flexWrap="wrap">
                {[
                  { label: 'Item Value', value: totals.itemValue },
                  { label: 'Total Margin%OP', value: totals.totalMarginOP },
                  { label: 'Total', value: totals.total },
                  { label: 'MRP', value: totals.mrp },
                  { label: 'Dist%', value: totals.distPercent },
                  { label: 'Final', value: totals.final },
                ].map((item) => (
                  <Box key={item.label} sx={{ textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
                      {item.value}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Main Content Area - Split Pane Layout */}
      <Box sx={{ flexGrow: 1, display: 'flex', overflow: 'hidden' }}>
        
        {/* Left Pane: Product Information Form - Made wider and ultra-compact */}
        <Paper sx={{ 
          width: 420, 
          flexShrink: 0, 
          borderRadius: 0, 
          borderRight: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <Box sx={{ p: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h6" sx={{ fontWeight: 500, fontSize: '0.9rem' }}>
              Product Details
            </Typography>
          </Box>
          
          <Box sx={{ p: 1, flexGrow: 1, overflow: 'visible' }}>
            <Stack spacing={1}>
              {/* First row - Product (full width) */}
              <FormControl size="small" fullWidth>
                <InputLabel sx={{ fontSize: '0.7rem' }}>Product</InputLabel>
                <Select
                  value={productForm.product}
                  label="Product"
                  onChange={(e) => updateProductForm('product', e.target.value)}
                  sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                >
                  {productsData.map((product) => (
                    <MenuItem key={product.value} value={product.value}>
                      {product.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Second row - Brand, Color, HSN (3 columns) */}
              <Grid container spacing={0.5}>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Brand</InputLabel>
                    <Select
                      value={productForm.brand}
                      label="Brand"
                      onChange={(e) => updateProductForm('brand', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {brandsData.map((brand) => (
                        <MenuItem key={brand.value} value={brand.value}>
                          {brand.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Color</InputLabel>
                    <Select
                      value={productForm.color}
                      label="Color"
                      onChange={(e) => updateProductForm('color', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {colorsData.map((color) => (
                        <MenuItem key={color.value} value={color.value}>
                          {color.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>HSN</InputLabel>
                    <Select
                      value={productForm.hsnCode}
                      label="HSN"
                      onChange={(e) => updateProductForm('hsnCode', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {hsnCodesData.map((hsn) => (
                        <MenuItem key={hsn.value} value={hsn.value}>
                          {hsn.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Third row - S.Tax (full width) */}
              <FormControl size="small" fullWidth>
                <InputLabel sx={{ fontSize: '0.7rem' }}>S.Tax</InputLabel>
                <Select
                  value={productForm.sTax}
                  label="S.Tax"
                  onChange={(e) => updateProductForm('sTax', e.target.value)}
                  sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                >
                  <MenuItem value="GST 5-12 %">GST 5-12 %</MenuItem>
                  <MenuItem value="GST 18%">GST 18%</MenuItem>
                  <MenuItem value="GST 28%">GST 28%</MenuItem>
                </Select>
              </FormControl>

              {/* Fourth row - Pattern, Style, Fit (3 columns) */}
              <Grid container spacing={0.5}>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Pattern</InputLabel>
                    <Select
                      value={productForm.pattern}
                      label="Pattern"
                      onChange={(e) => updateProductForm('pattern', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {patternData.map((pattern) => (
                        <MenuItem key={pattern.value} value={pattern.value}>
                          {pattern.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Style</InputLabel>
                    <Select
                      value={productForm.style}
                      label="Style"
                      onChange={(e) => updateProductForm('style', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {styleData.map((style) => (
                        <MenuItem key={style.value} value={style.value}>
                          {style.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Fit</InputLabel>
                    <Select
                      value={productForm.fit}
                      label="Fit"
                      onChange={(e) => updateProductForm('fit', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {fitData.map((fit) => (
                        <MenuItem key={fit.value} value={fit.value}>
                          {fit.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Fifth row - Sleeve, Type, Material (3 columns) */}
              <Grid container spacing={0.5}>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Sleeve</InputLabel>
                    <Select
                      value={productForm.sleeve}
                      label="Sleeve"
                      onChange={(e) => updateProductForm('sleeve', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {sleeveData.map((sleeve) => (
                        <MenuItem key={sleeve.value} value={sleeve.value}>
                          {sleeve.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Type</InputLabel>
                    <Select
                      value={productForm.type}
                      label="Type"
                      onChange={(e) => updateProductForm('type', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {typeData.map((type) => (
                        <MenuItem key={type.value} value={type.value}>
                          {type.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={4}>
                  <FormControl size="small" fullWidth>
                    <InputLabel sx={{ fontSize: '0.7rem' }}>Material</InputLabel>
                    <Select
                      value={productForm.material}
                      label="Material"
                      onChange={(e) => updateProductForm('material', e.target.value)}
                      sx={{ '& .MuiSelect-select': { py: 0.5, fontSize: '0.8rem' } }}
                    >
                      {materialData.map((material) => (
                        <MenuItem key={material.value} value={material.value}>
                          {material.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Sixth row - P.D %, P.D V, Buying Price (3 columns) */}
              <Grid container spacing={0.5}>
                <Grid item xs={4}>
                  <TextField
                    size="small"
                    fullWidth
                    label="P.D %"
                    value={productForm.pdPercent}
                    onChange={(e) => updateProductForm('pdPercent', e.target.value)}
                    placeholder="0"
                    InputLabelProps={{ sx: { fontSize: '0.7rem' } }}
                    sx={{ '& .MuiOutlinedInput-input': { py: 0.5, fontSize: '0.8rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    size="small"
                    fullWidth
                    label="P.D V"
                    value={productForm.pdValue}
                    onChange={(e) => updateProductForm('pdValue', e.target.value)}
                    placeholder="0"
                    InputLabelProps={{ sx: { fontSize: '0.7rem' } }}
                    sx={{ '& .MuiOutlinedInput-input': { py: 0.5, fontSize: '0.8rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    size="small"
                    fullWidth
                    label="Buy Price"
                    value={productForm.buyingPrice}
                    onChange={(e) => updateProductForm('buyingPrice', e.target.value)}
                    placeholder="0"
                    InputLabelProps={{ sx: { fontSize: '0.7rem' } }}
                    sx={{ '& .MuiOutlinedInput-input': { py: 0.5, fontSize: '0.8rem' } }}
                  />
                </Grid>
              </Grid>

              {/* Seventh row - S.Discount, P.Tax, S.Tax (3 columns) */}
              <Grid container spacing={0.5}>
                <Grid item xs={4}>
                  <TextField
                    size="small"
                    fullWidth
                    label="S.Disc"
                    value={productForm.sDiscount}
                    onChange={(e) => updateProductForm('sDiscount', e.target.value)}
                    placeholder="0"
                    InputLabelProps={{ sx: { fontSize: '0.7rem' } }}
                    sx={{ '& .MuiOutlinedInput-input': { py: 0.5, fontSize: '0.8rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    size="small"
                    fullWidth
                    label="P.Tax"
                    value={productForm.pTax}
                    onChange={(e) => updateProductForm('pTax', e.target.value)}
                    placeholder="0"
                    InputLabelProps={{ sx: { fontSize: '0.7rem' } }}
                    sx={{ '& .MuiOutlinedInput-input': { py: 0.5, fontSize: '0.8rem' } }}
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    size="small"
                    fullWidth
                    label="S.Tax V"
                    value={productForm.sTaxValue}
                    onChange={(e) => updateProductForm('sTaxValue', e.target.value)}
                    placeholder="0"
                    InputLabelProps={{ sx: { fontSize: '0.7rem' } }}
                    sx={{ '& .MuiOutlinedInput-input': { py: 0.5, fontSize: '0.8rem' } }}
                  />
                </Grid>
              </Grid>

              {/* P.O List field with button */}
              <Box>
                <TextField
                  size="small"
                  fullWidth
                  label="P.O List"
                  value={productForm.poList}
                  InputProps={{ readOnly: true }}
                  InputLabelProps={{ sx: { fontSize: '0.7rem' } }}
                  sx={{ 
                    bgcolor: 'grey.50',
                    '& .MuiOutlinedInput-input': { py: 0.5, fontSize: '0.8rem' }
                  }}
                />
                <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                  <Button 
                    size="small" 
                    variant="contained"
                    startIcon={<Refresh />}
                    sx={{ 
                      bgcolor: 'success.main',
                      textTransform: 'none',
                      fontSize: '0.7rem',
                      py: 0.25,
                      px: 0.75,
                      '&:hover': { bgcolor: 'success.dark' }
                    }}
                  >
                    Last Price
                  </Button>
                  <Tooltip title="Information">
                    <IconButton size="small" color="primary" sx={{ p: 0.25 }}>
                      <Info sx={{ fontSize: '0.9rem' }} />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Box>
            </Stack>
          </Box>
        </Paper>

        {/* Right Pane: Inventory Grid */}
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ p: 1.5, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 500, fontSize: '0.9rem' }}>
              Inventory Grid
            </Typography>
            <Button
              size="small"
              variant="contained"
              startIcon={<Add />}
              onClick={addInventoryFromInput}
              sx={{ textTransform: 'none', fontSize: '0.8rem' }}
            >
              Add Row
            </Button>
          </Box>

          <TableContainer sx={{ flexGrow: 1 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell align="center" sx={{ minWidth: 40, fontSize: '0.75rem' }}>#</TableCell>
                  <TableCell sx={{ minWidth: 50, fontSize: '0.75rem' }}>S.No</TableCell>
                  <TableCell sx={{ minWidth: 80, fontSize: '0.75rem' }}>Size</TableCell>
                  <TableCell sx={{ minWidth: 100, fontSize: '0.75rem' }}>Design No</TableCell>
                  <TableCell sx={{ minWidth: 60, fontSize: '0.75rem' }}>Qty</TableCell>
                  <TableCell sx={{ minWidth: 70, fontSize: '0.75rem' }}>Cost</TableCell>
                  <TableCell sx={{ minWidth: 90, fontSize: '0.75rem' }}>Margin %OP</TableCell>
                  <TableCell sx={{ minWidth: 70, fontSize: '0.75rem' }}>Sale</TableCell>
                  <TableCell sx={{ minWidth: 70, fontSize: '0.75rem' }}>MRP</TableCell>
                  <TableCell sx={{ minWidth: 70, fontSize: '0.75rem' }}>Dist%</TableCell>
                  <TableCell sx={{ minWidth: 70, fontSize: '0.75rem' }}>Final</TableCell>
                  <TableCell sx={{ minWidth: 80, fontSize: '0.75rem' }}>Amount</TableCell>
                  <TableCell sx={{ minWidth: 40 }}></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {/* Persistent Input Row */}
                <TableRow sx={{ bgcolor: 'primary.main', '& .MuiTableCell-root': { py: 0.5 } }}>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      onClick={addInventoryFromInput}
                      color="inherit"
                      sx={{ color: 'white', p: 0.25 }}
                    >
                      <Add sx={{ fontSize: '1rem' }} />
                    </IconButton>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'white', fontSize: '0.75rem' }}>
                      Input
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <FormControl size="small" fullWidth>
                      <Select
                        value={inventoryInput.size}
                        onChange={(e) => updateInventoryInput('size', e.target.value)}
                        displayEmpty
                        sx={{ 
                          bgcolor: 'white', 
                          '& .MuiSelect-select': { py: 0.25, fontSize: '0.75rem' }
                        }}
                      >
                        <MenuItem value=""><em>Size</em></MenuItem>
                        {sizeData.map((size) => (
                          <MenuItem key={size.value} value={size.value}>
                            {size.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      value={inventoryInput.designNo}
                      onChange={(e) => updateInventoryInput('designNo', e.target.value)}
                      placeholder="Design No"
                      sx={{ 
                        bgcolor: 'white',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={inventoryInput.qty}
                      onChange={(e) => updateInventoryInput('qty', e.target.value)}
                      placeholder="Qty"
                      sx={{ 
                        bgcolor: 'white',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={inventoryInput.cost}
                      onChange={(e) => updateInventoryInput('cost', e.target.value)}
                      placeholder="Cost"
                      sx={{ 
                        bgcolor: 'white',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={inventoryInput.costMargin}
                      onChange={(e) => updateInventoryInput('costMargin', e.target.value)}
                      placeholder="Margin"
                      sx={{ 
                        bgcolor: 'white',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={inventoryInput.price}
                      onChange={(e) => updateInventoryInput('price', e.target.value)}
                      placeholder="Sale"
                      sx={{ 
                        bgcolor: 'white',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={inventoryInput.mrp}
                      onChange={(e) => updateInventoryInput('mrp', e.target.value)}
                      placeholder="MRP"
                      sx={{ 
                        bgcolor: 'white',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={inventoryInput.dPrice}
                      onChange={(e) => updateInventoryInput('dPrice', e.target.value)}
                      placeholder="Dist%"
                      sx={{ 
                        bgcolor: 'white',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      placeholder="0"
                      InputProps={{ readOnly: true }}
                      sx={{ 
                        bgcolor: 'grey.100',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={inventoryInput.amount}
                      InputProps={{ readOnly: true }}
                      sx={{ 
                        bgcolor: 'grey.100',
                        '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.75rem' }
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: 'white', textAlign: 'center', fontSize: '0.75rem' }}>
                      ✓
                    </Typography>
                  </TableCell>
                </TableRow>

                {/* Data Rows */}
                {inventoryRows.map((row) => (
                  <TableRow key={row.id} hover>
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        onClick={() => removeInventoryRow(row.id)}
                        color="error"
                        sx={{ p: 0.25 }}
                      >
                        <Remove sx={{ fontSize: '1rem' }} />
                      </IconButton>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
                        {row.sNo}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.size}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.designNo}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.qty}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.cost}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.costMargin}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.price}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.mrp}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        {row.dPrice}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        0
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
                        {row.amount}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary" sx={{ p: 0.25 }}>
                        <MoreHoriz sx={{ fontSize: '1rem' }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}

                {/* Empty state when no data */}
                {inventoryRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={13} align="center" sx={{ py: 3 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                        No inventory items added yet. Fill in the input row above and click the + button to add items.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      {/* Footer/Summary Bar - Compact horizontal bar at bottom */}
      <Paper sx={{ borderRadius: 0, boxShadow: 1 }}>
        <Box sx={{ px: 2, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Stack direction="row" spacing={3}>
            {[
              { label: 'TOTAL', value: totals.summaryTotal, color: 'success.main' },
              { label: 'Taxable', value: totals.taxable, color: 'warning.main' },
              { label: 'Tax', value: totals.tax, color: 'warning.main' },
              { label: 'Discount', value: totals.discount, color: 'warning.main' },
              { label: 'Qty', value: totals.qty, color: 'text.primary' },
            ].map((item) => (
              <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>
                  {item.label}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: item.color, fontSize: '0.75rem' }}>
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Stack>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
              Status
            </Typography>
            <Chip 
              label="Active" 
              size="small" 
              color="success" 
              variant="outlined"
              sx={{ fontSize: '0.7rem', height: '20px' }}
            />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}