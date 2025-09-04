import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Card, Typography, TextField, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem,
  FormControl, InputLabel, IconButton, Chip, AppBar, Toolbar
} from '@mui/material';
import { Add, Delete, Clear, ArrowBack } from '@mui/icons-material';

export default function InventoryEntryPage() {
  const navigate = useNavigate();
  const [sno, setSno] = useState(1);
  const [rows, setRows] = useState([]);
  
  const [formData, setFormData] = useState({
    product: '', brand: '', color: '', hsn: '', sTax: '', pattern: '',
    style: '', fit: '', sleeve: '', type: '', material: '', pdPercent: '',
    pdValue: '', buyingPrice: '', sDiscount: '', pTax: '', poList: '', lastPrice: ''
  });
  
  const [topRow, setTopRow] = useState({
    size: '', design: '', hsn: '', qty: '', cost: '', mrp: '', price: '', dPrice: '', final: ''
  });

  const focusNextField = () => {
    setTimeout(() => {
      const allInputs = Array.from(document.querySelectorAll('input:not([disabled]):not([readonly]), .MuiSelect-select'));
      const focused = document.activeElement;
      const currentIndex = allInputs.indexOf(focused);
      if (currentIndex > -1 && currentIndex < allInputs.length - 1) {
        allInputs[currentIndex + 1].focus();
      }
    }, 100);
  };

  const options = {
    product: ['Shirt', 'T-Shirt', 'Jeans', 'Trouser', 'Kurta'],
    brand: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Levi\'s'],
    color: ['Red', 'Blue', 'Green', 'Black', 'White', 'Yellow'],
    hsn: ['6109', '6110', '6203', '6204', 'Other'],
    pattern: ['Solid', 'Striped', 'Checked', 'Printed', 'Plain'],
    style: ['Casual', 'Formal', 'Semi-Formal', 'Party', 'Sports'],
    fit: ['Slim', 'Regular', 'Loose', 'Tight', 'Relaxed'],
    sleeve: ['Full', 'Half', 'Sleeveless', '3/4', 'Short'],
    type: ['Cotton', 'Polyester', 'Blend', 'Silk', 'Linen'],
    material: ['Cotton', 'Polyester', 'Silk', 'Wool', 'Linen']
  };

  const calcTopFinal = () => {
    const q = Number(topRow.qty) || 0;
    const price = Number(topRow.price) || 0;
    const dprice = Number(topRow.dPrice) || 0;
    const final = (q * price) - dprice;
    setTopRow(prev => ({ ...prev, final: final.toFixed(2) }));
    return final;
  };

  useEffect(() => {
    calcTopFinal();
  }, [topRow.qty, topRow.price, topRow.dPrice]);

  const addTopRow = () => {
    if (!topRow.design && !topRow.size && !topRow.hsn) return;
    
    const newRow = {
      id: sno,
      size: topRow.size,
      design: topRow.design,
      hsn: topRow.hsn,
      qty: Number(topRow.qty) || 0,
      cost: Number(topRow.cost) || 0,
      mrp: Number(topRow.mrp) || 0,
      price: Number(topRow.price) || 0,
      dprice: Number(topRow.dPrice) || 0,
      final: Number(topRow.final) || 0
    };
    
    setRows(prev => [...prev, newRow]);
    setSno(prev => prev + 1);
    setTopRow({ size: '', design: '', hsn: '', qty: '', cost: '', mrp: '', price: '', dPrice: '', final: '' });
  };

  const deleteRow = (id) => {
    setRows(prev => prev.filter(row => row.id !== id));
  };

  const totals = rows.reduce((acc, row) => {
    const amount = row.qty * (row.dprice > 0 ? row.dprice : row.price);
    acc.total += amount;
    acc.taxable += row.qty * row.price;
    acc.discount += row.dprice;
    acc.qty += row.qty;
    return acc;
  }, { total: 0, taxable: 0, discount: 0, qty: 0 });

  const tax = totals.taxable * 0.10;
  const grandTotal = totals.total + tax;

  const fillMock = () => {
    setFormData(prev => ({
      ...prev,
      product: 'Mock Product',
      brand: 'BrandX',
      buyingPrice: '320',
      lastPrice: '300'
    }));
  };

  const addToListFromLeft = () => {
    const product = formData.product || '—';
    const cost = Number(formData.buyingPrice) || 0;
    const dprice = Number(formData.sDiscount) || 0;
    
    const newRow = {
      id: sno,
      size: '',
      design: product,
      hsn: formData.hsn,
      qty: 1,
      cost: cost,
      mrp: cost * 1.2,
      price: cost,
      dprice: dprice,
      final: 1 * (dprice > 0 ? dprice : cost)
    };
    
    setRows(prev => [...prev, newRow]);
    setSno(prev => prev + 1);
    setFormData({
      product: '', brand: '', color: '', hsn: '', sTax: '', pattern: '',
      style: '', fit: '', sleeve: '', type: '', material: '', pdPercent: '',
      pdValue: '', buyingPrice: '', sDiscount: '', pTax: '', poList: '', lastPrice: ''
    });
  };

  const DropdownField = ({ label, value, onChange, options }) => {
    const [open, setOpen] = React.useState(false);
    
    return (
      <Box>
        <Typography sx={{ fontSize: 12, color: '#6b7280', mb: 0.5 }}>{label}</Typography>
        <FormControl size="small" sx={{ width: '100%' }}>
          <Select
            value={value}
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            onChange={(e) => {
              onChange(e.target.value);
              setOpen(false);
              focusNextField();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !open) {
                e.preventDefault();
                setOpen(true);
              } else if (e.key === 'Escape') {
                setOpen(false);
                focusNextField();
              }
            }}
            sx={{
              height: 28,
              fontSize: 12,
              '& .MuiOutlinedInput-notchedOutline': { borderColor: '#dfe6ec' },
              backgroundColor: '#fff'
            }}
          >
            {options.map(option => (
              <MenuItem key={option} value={option} sx={{ fontSize: 12 }}>{option}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    );
  };

  const InputField = ({ label, value, onChange, ...props }) => (
    <Box>
      <Typography sx={{ fontSize: 12, color: '#6b7280', mb: 0.5 }}>{label}</Typography>
      <TextField
        size="small"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            focusNextField();
          }
        }}
        sx={{
          width: '100%',
          '& .MuiOutlinedInput-root': {
            height: 28,
            fontSize: 12,
            backgroundColor: props.readOnly ? '#f4f6f8' : '#fff',
            '& input': { color: props.readOnly ? '#9aa4b2' : 'inherit', fontSize: 12 }
          }
        }}
        {...props}
      />
    </Box>
  );

  return (
    <Box sx={{ height: '100vh', backgroundColor: '#f2f6f9', fontFamily: 'Inter, Arial, sans-serif', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <Box sx={{
        height: 48,
        background: 'linear-gradient(#fff, #f7fbff)',
        borderBottom: '3px solid #0b75b6',
        display: 'flex',
        alignItems: 'center',
        px: 2.25,
        boxShadow: '0 2px 6px rgba(2,6,23,0.06)'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton onClick={() => navigate('/warehouse')} sx={{ fontSize: 18 }}>
            ←
          </IconButton>
          <Typography sx={{ fontWeight: 700, ml: 1 }}>Warehouse / Inventory Entry</Typography>
          <Box sx={{ ml: 2, display: 'flex', gap: 1 }}>
            <Chip label="Last Saved" size="small" />
            <Chip label="Attributes" size="small" />
          </Box>
        </Box>
        <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
          <Button variant="outlined" size="small">New</Button>
          <Button variant="contained" size="small">Save</Button>
          <Button variant="outlined" size="small">Search</Button>
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{ maxWidth: 1400, mx: 'auto', p: 1, flex: 1, overflow: 'hidden', height: 'calc(100vh - 48px)' }}>
        <Box sx={{ display: 'flex', gap: 1.75, height: '100%' }}>
          {/* Left Panel - 25% */}
          <Box sx={{ width: '25%' }}>
            <Card sx={{ p: 1.75, borderRadius: 1.5, boxShadow: '0 6px 20px rgba(2,6,23,0.05)' }}>
              <Typography variant="h6" sx={{ mb: 1.25, fontSize: 15 }}>Product</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <DropdownField label="Product" value={formData.product} onChange={(v) => setFormData(prev => ({ ...prev, product: v }))} options={options.product} />
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Brand" value={formData.brand} onChange={(v) => setFormData(prev => ({ ...prev, brand: v }))} options={options.brand} />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Color" value={formData.color} onChange={(v) => setFormData(prev => ({ ...prev, color: v }))} options={options.color} />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="HSN Code" value={formData.hsn} onChange={(v) => setFormData(prev => ({ ...prev, hsn: v }))} options={options.hsn} />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <InputField label="S.Tax" value={formData.sTax} onChange={(v) => setFormData(prev => ({ ...prev, sTax: v }))} placeholder="Tax %" />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Pattern" value={formData.pattern} onChange={(v) => setFormData(prev => ({ ...prev, pattern: v }))} options={options.pattern} />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Style" value={formData.style} onChange={(v) => setFormData(prev => ({ ...prev, style: v }))} options={options.style} />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Fit" value={formData.fit} onChange={(v) => setFormData(prev => ({ ...prev, fit: v }))} options={options.fit} />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Sleeve" value={formData.sleeve} onChange={(v) => setFormData(prev => ({ ...prev, sleeve: v }))} options={options.sleeve} />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Type" value={formData.type} onChange={(v) => setFormData(prev => ({ ...prev, type: v }))} options={options.type} />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <DropdownField label="Material" value={formData.material} onChange={(v) => setFormData(prev => ({ ...prev, material: v }))} options={options.material} />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <InputField label="P.D %" value={formData.pdPercent} onChange={(v) => setFormData(prev => ({ ...prev, pdPercent: v }))} type="number" placeholder="discount %" />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <InputField label="P.D V" value={formData.pdValue} onChange={(v) => setFormData(prev => ({ ...prev, pdValue: v }))} type="number" placeholder="discount value" />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <InputField label="Buying Price" value={formData.buyingPrice} onChange={(v) => setFormData(prev => ({ ...prev, buyingPrice: v }))} type="number" placeholder="buying price" />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <InputField label="S.Discount" value={formData.sDiscount} onChange={(v) => setFormData(prev => ({ ...prev, sDiscount: v }))} type="number" placeholder="discount" />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ width: 120 }}>
                    <InputField label="P.Tax" value={formData.pTax} onChange={(v) => setFormData(prev => ({ ...prev, pTax: v }))} type="number" placeholder="Tax %" />
                  </Box>
                  <Box sx={{ width: 120 }}>
                    <InputField label="P.O List" value={formData.poList} onChange={(v) => setFormData(prev => ({ ...prev, poList: v }))} placeholder="P.O List" />
                  </Box>
                </Box>
                <InputField label="Last Price" value={formData.lastPrice} onChange={(v) => setFormData(prev => ({ ...prev, lastPrice: v }))} placeholder="Last Price" readOnly />
              </Box>
              <Box sx={{ display: 'flex', gap: 1, mt: 1.25 }}>
                <Button variant="outlined" onClick={fillMock}>Fill Mock</Button>
                <Button variant="contained" onClick={addToListFromLeft}>Add to List →</Button>
              </Box>
            </Card>
          </Box>

          {/* Right Panel - 75% */}
          <Box sx={{ width: '75%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                <Typography sx={{ flex: 1, fontWeight: 'bold' }}>
                  SUPPLIER <span style={{ color: '#6b7280', marginLeft: 12 }}>MARKET</span>
                </Typography>
                <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
                  Item Value: <span style={{ fontWeight: 800, color: '#16a085', fontSize: 16 }}>{totals.total.toFixed(2)}</span>
                </Typography>
                <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
                  Total: <span style={{ fontWeight: 800, color: '#16a085', fontSize: 16 }}>{grandTotal.toFixed(2)}</span>
                </Typography>
              </Box>

              <Paper sx={{ borderRadius: 1.5, boxShadow: '0 6px 20px rgba(2,6,23,0.04)', display: 'flex', flexDirection: 'column', height: 'calc(100% - 40px)' }}>
                {/* Top Input Row */}
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 1 }}>
                  <TextField size="small" disabled placeholder={sno.toString()} sx={{ width: 44 }} />
                  <TextField
                    size="small"
                    placeholder="Size"
                    sx={{ width: 84 }}
                    value={topRow.size}
                    onChange={(e) => setTopRow(prev => ({ ...prev, size: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextField(e.target);
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="Design No"
                    sx={{ width: 140 }}
                    value={topRow.design}
                    onChange={(e) => setTopRow(prev => ({ ...prev, design: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextField();
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="HSN"
                    sx={{ width: 84 }}
                    value={topRow.hsn}
                    onChange={(e) => setTopRow(prev => ({ ...prev, hsn: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextField();
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="Qty"
                    type="number"
                    sx={{ width: 70 }}
                    value={topRow.qty}
                    onChange={(e) => setTopRow(prev => ({ ...prev, qty: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextField();
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="Cost"
                    type="number"
                    sx={{ width: 84 }}
                    value={topRow.cost}
                    onChange={(e) => setTopRow(prev => ({ ...prev, cost: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextField();
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="MRP"
                    type="number"
                    sx={{ width: 84 }}
                    value={topRow.mrp}
                    onChange={(e) => setTopRow(prev => ({ ...prev, mrp: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextField();
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="Price"
                    type="number"
                    sx={{ width: 84 }}
                    value={topRow.price}
                    onChange={(e) => setTopRow(prev => ({ ...prev, price: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        focusNextField();
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="D.Price"
                    type="number"
                    sx={{ width: 84 }}
                    value={topRow.dPrice}
                    onChange={(e) => setTopRow(prev => ({ ...prev, dPrice: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTopRow();
                      }
                    }}
                  />
                  <TextField
                    size="small"
                    placeholder="Final"
                    disabled
                    sx={{ width: 84 }}
                    value={topRow.final}
                  />
                  <Button variant="contained" onClick={addTopRow}>+</Button>
                </Box>

                <TableContainer sx={{ flex: 1 }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ width: 40, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>S.No</TableCell>
                        <TableCell sx={{ width: 80, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>Design</TableCell>
                        <TableCell sx={{ width: 60, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>HSN</TableCell>
                        <TableCell sx={{ width: 50, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>Qty</TableCell>
                        <TableCell sx={{ width: 60, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>Cost</TableCell>
                        <TableCell sx={{ width: 60, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>MRP</TableCell>
                        <TableCell sx={{ width: 60, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>Price</TableCell>
                        <TableCell sx={{ width: 60, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>D.Price</TableCell>
                        <TableCell sx={{ width: 70, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>Amount</TableCell>
                        <TableCell sx={{ width: 50, backgroundColor: '#f7fafc', position: 'sticky', top: 0, zIndex: 1 }}>Action</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {rows.map((row) => {
                        const amount = row.qty * (row.dprice > 0 ? row.dprice : row.price);
                        return (
                          <TableRow key={row.id} sx={{ '&:hover': { backgroundColor: '#f3fbff' } }}>
                            <TableCell sx={{ width: 40 }}>{row.id}</TableCell>
                            <TableCell sx={{ width: 80 }}>{row.design}</TableCell>
                            <TableCell sx={{ width: 60 }}>{row.hsn}</TableCell>
                            <TableCell sx={{ width: 50 }}>{row.qty}</TableCell>
                            <TableCell sx={{ width: 60 }}>{row.cost.toFixed(2)}</TableCell>
                            <TableCell sx={{ width: 60 }}>{row.mrp.toFixed(2)}</TableCell>
                            <TableCell sx={{ width: 60 }}>{row.price.toFixed(2)}</TableCell>
                            <TableCell sx={{ width: 60 }}>{row.dprice.toFixed(2)}</TableCell>
                            <TableCell sx={{ width: 70, textAlign: 'right' }}>{amount.toFixed(2)}</TableCell>
                            <TableCell sx={{ width: 50 }}>
                              <Button
                                size="small"
                                onClick={() => deleteRow(row.id)}
                                sx={{ color: '#e03e3e', minWidth: 'auto', p: 0 }}
                              >
                                ×
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Footer */}
                <Box sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.75,
                  p: 1.5,
                  borderTop: '1px solid #dfe6ec',
                  background: '#fbfdff',
                  borderRadius: '0 0 12px 12px'
                }}>
                  <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
                    TOTAL: <span style={{ fontWeight: 800, color: '#16a34a' }}>{totals.total.toFixed(2)}</span>
                  </Typography>
                  <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
                    Taxable: <span style={{ fontWeight: 800, color: '#0b6b8a' }}>{totals.taxable.toFixed(2)}</span>
                  </Typography>
                  <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
                    Tax: <span style={{ fontWeight: 800, color: '#0b6b8a' }}>{tax.toFixed(2)}</span>
                  </Typography>
                  <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
                    Discount: <span style={{ fontWeight: 800, color: '#0b6b8a' }}>{totals.discount.toFixed(2)}</span>
                  </Typography>
                  <Typography sx={{ fontSize: 13, color: '#6b7280' }}>
                    Qty: <span style={{ fontWeight: 800, color: '#0b6b8a' }}>{totals.qty}</span>
                  </Typography>
                  <Box sx={{ ml: 'auto' }}>
                    <FormControl size="small">
                      <InputLabel>Status</InputLabel>
                      <Select defaultValue="Draft" label="Status">
                        <MenuItem value="Draft">Draft</MenuItem>
                        <MenuItem value="Confirmed">Confirmed</MenuItem>
                        <MenuItem value="In Transit">In Transit</MenuItem>
                        <MenuItem value="Received">Received</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Box>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}