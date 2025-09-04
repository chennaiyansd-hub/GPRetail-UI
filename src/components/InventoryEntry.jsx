import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, TextField, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem,
  FormControl, InputLabel, IconButton, Chip, AppBar, Toolbar
} from '@mui/material';
import { Add, Delete, Clear, ArrowBack } from '@mui/icons-material';

const InventoryEntry = () => {
  const [formData, setFormData] = useState({
    product: '', brand: '', color: '', hsnCode: '', sTax: '', pattern: '',
    style: '', fit: '', sleeve: '', type: '', material: '', pdPercent: '',
    pdValue: '', buyingPrice: '', sDiscount: '', pTax: '', poList: '', lastPrice: ''
  });
  
  const [topRow, setTopRow] = useState({
    size: '', design: '', hsn: '', qty: '', cost: '', mrp: '', price: '', dPrice: ''
  });
  
  const [rows, setRows] = useState([]);
  const [sno, setSno] = useState(1);

  // Dropdown options
  const options = {
    product: ['Shirt', 'T-Shirt', 'Jeans', 'Trouser', 'Kurta'],
    brand: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Levi\'s'],
    color: ['Red', 'Blue', 'Green', 'Black', 'White', 'Yellow'],
    hsnCode: ['6109', '6110', '6203', '6204', 'Other'],
    pattern: ['Solid', 'Striped', 'Checked', 'Printed', 'Plain'],
    style: ['Casual', 'Formal', 'Semi-Formal', 'Party', 'Sports'],
    fit: ['Slim', 'Regular', 'Loose', 'Tight', 'Relaxed'],
    sleeve: ['Full', 'Half', 'Sleeveless', '3/4', 'Short'],
    type: ['Cotton', 'Polyester', 'Blend', 'Silk', 'Linen'],
    material: ['Cotton', 'Polyester', 'Silk', 'Wool', 'Linen']
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTopRowChange = (field, value) => {
    setTopRow(prev => ({ ...prev, [field]: value }));
  };

  const addTopRow = () => {
    if (!topRow.design && !topRow.size) return;
    
    const newRow = {
      id: sno,
      ...topRow,
      qty: Number(topRow.qty) || 0,
      cost: Number(topRow.cost) || 0,
      mrp: Number(topRow.mrp) || 0,
      price: Number(topRow.price) || 0,
      dPrice: Number(topRow.dPrice) || 0
    };
    
    setRows(prev => [...prev, newRow]);
    setSno(prev => prev + 1);
    setTopRow({ size: '', design: '', hsn: '', qty: '', cost: '', mrp: '', price: '', dPrice: '' });
  };

  const deleteRow = (id) => {
    setRows(prev => prev.filter(row => row.id !== id));
  };

  const calculateAmount = (row) => {
    return (row.qty * (row.dPrice > 0 ? row.dPrice : row.price)).toFixed(2);
  };

  const totals = rows.reduce((acc, row) => {
    const amount = row.qty * (row.dPrice > 0 ? row.dPrice : row.price);
    acc.total += amount;
    acc.taxable += row.qty * row.price;
    acc.discount += row.dPrice;
    acc.qty += row.qty;
    return acc;
  }, { total: 0, taxable: 0, discount: 0, qty: 0 });

  const DropdownField = ({ label, value, onChange, options, ...props }) => (
    <FormControl fullWidth size="small">
      <InputLabel>{label}</InputLabel>
      <Select value={value} onChange={(e) => onChange(e.target.value)} label={label} {...props}>
        {options.map(option => (
          <MenuItem key={option} value={option}>{option}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ bgcolor: 'white', color: 'black', boxShadow: 1 }}>
        <Toolbar>
          <IconButton edge="start"><ArrowBack /></IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, ml: 1 }}>
            Warehouse / Inventory Entry
          </Typography>
          <Chip label="Last Saved" size="small" sx={{ mr: 1 }} />
          <Chip label="Attributes" size="small" sx={{ mr: 2 }} />
          <Button variant="outlined" sx={{ mr: 1 }}>New</Button>
          <Button variant="contained" sx={{ mr: 1 }}>Save</Button>
          <Button variant="outlined">Search</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 2, maxWidth: 1400, mx: 'auto' }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Product</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <DropdownField label="Product" value={formData.product} 
                      onChange={(v) => handleFormChange('product', v)} options={options.product} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Brand" value={formData.brand}
                      onChange={(v) => handleFormChange('brand', v)} options={options.brand} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Color" value={formData.color}
                      onChange={(v) => handleFormChange('color', v)} options={options.color} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="HSN Code" value={formData.hsnCode}
                      onChange={(v) => handleFormChange('hsnCode', v)} options={options.hsnCode} />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField label="S.Tax" size="small" fullWidth value={formData.sTax}
                      onChange={(e) => handleFormChange('sTax', e.target.value)} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Pattern" value={formData.pattern}
                      onChange={(v) => handleFormChange('pattern', v)} options={options.pattern} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Style" value={formData.style}
                      onChange={(v) => handleFormChange('style', v)} options={options.style} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Fit" value={formData.fit}
                      onChange={(v) => handleFormChange('fit', v)} options={options.fit} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Sleeve" value={formData.sleeve}
                      onChange={(v) => handleFormChange('sleeve', v)} options={options.sleeve} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Type" value={formData.type}
                      onChange={(v) => handleFormChange('type', v)} options={options.type} />
                  </Grid>
                  <Grid item xs={6}>
                    <DropdownField label="Material" value={formData.material}
                      onChange={(v) => handleFormChange('material', v)} options={options.material} />
                  </Grid>
                </Grid>
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                  <Button variant="outlined">Fill Mock</Button>
                  <Button variant="contained">Add to List →</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">SUPPLIER MARKET</Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Typography>Item Value: {totals.total.toFixed(2)}</Typography>
                <Typography>Total: {(totals.total + totals.taxable * 0.1).toFixed(2)}</Typography>
              </Box>
            </Box>

            <Paper sx={{ mb: 2 }}>
              <Box sx={{ p: 1, display: 'flex', gap: 1, alignItems: 'center' }}>
                <TextField size="small" placeholder="Size" sx={{ width: 80 }}
                  value={topRow.size} onChange={(e) => handleTopRowChange('size', e.target.value)} />
                <TextField size="small" placeholder="Design No" sx={{ width: 120 }}
                  value={topRow.design} onChange={(e) => handleTopRowChange('design', e.target.value)} />
                <TextField size="small" placeholder="HSN" sx={{ width: 80 }}
                  value={topRow.hsn} onChange={(e) => handleTopRowChange('hsn', e.target.value)} />
                <TextField size="small" placeholder="Qty" type="number" sx={{ width: 70 }}
                  value={topRow.qty} onChange={(e) => handleTopRowChange('qty', e.target.value)} />
                <TextField size="small" placeholder="Cost" type="number" sx={{ width: 80 }}
                  value={topRow.cost} onChange={(e) => handleTopRowChange('cost', e.target.value)} />
                <TextField size="small" placeholder="MRP" type="number" sx={{ width: 80 }}
                  value={topRow.mrp} onChange={(e) => handleTopRowChange('mrp', e.target.value)} />
                <TextField size="small" placeholder="Price" type="number" sx={{ width: 80 }}
                  value={topRow.price} onChange={(e) => handleTopRowChange('price', e.target.value)} />
                <TextField size="small" placeholder="D.Price" type="number" sx={{ width: 80 }}
                  value={topRow.dPrice} onChange={(e) => handleTopRowChange('dPrice', e.target.value)} />
                <Button variant="contained" onClick={addTopRow}><Add /></Button>
              </Box>

              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>S.No</TableCell>
                      <TableCell>Design</TableCell>
                      <TableCell>HSN</TableCell>
                      <TableCell>Qty</TableCell>
                      <TableCell>Cost</TableCell>
                      <TableCell>MRP</TableCell>
                      <TableCell>Price</TableCell>
                      <TableCell>D.Price</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>{row.id}</TableCell>
                        <TableCell>{row.design}</TableCell>
                        <TableCell>{row.hsn}</TableCell>
                        <TableCell>{row.qty}</TableCell>
                        <TableCell>{row.cost.toFixed(2)}</TableCell>
                        <TableCell>{row.mrp.toFixed(2)}</TableCell>
                        <TableCell>{row.price.toFixed(2)}</TableCell>
                        <TableCell>{row.dPrice.toFixed(2)}</TableCell>
                        <TableCell>{calculateAmount(row)}</TableCell>
                        <TableCell>
                          <IconButton size="small" onClick={() => deleteRow(row.id)}>
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box sx={{ p: 2, display: 'flex', gap: 3, alignItems: 'center', borderTop: 1, borderColor: 'divider' }}>
                <Typography>TOTAL: {totals.total.toFixed(2)}</Typography>
                <Typography>Taxable: {totals.taxable.toFixed(2)}</Typography>
                <Typography>Tax: {(totals.taxable * 0.1).toFixed(2)}</Typography>
                <Typography>Discount: {totals.discount.toFixed(2)}</Typography>
                <Typography>Qty: {totals.qty}</Typography>
                <FormControl size="small" sx={{ ml: 'auto', minWidth: 120 }}>
                  <InputLabel>Status</InputLabel>
                  <Select defaultValue="Draft" label="Status">
                    <MenuItem value="Draft">Draft</MenuItem>
                    <MenuItem value="Confirmed">Confirmed</MenuItem>
                    <MenuItem value="In Transit">In Transit</MenuItem>
                    <MenuItem value="Received">Received</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default InventoryEntry;