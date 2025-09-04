import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  TextField,
  Checkbox,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  FormControl,
  InputLabel,
  FormControlLabel,
  Divider,
  TableContainer,
} from "@mui/material";

// Left Panel Form Component
const LeftPanelForm = () => {
  const [taxFormData, setTaxFormData] = useState({
    taxType: '',
    value: '',
    discount: '',
    tax: ''
  });

  const [taxTableData, setTaxTableData] = useState([]);

  const handleTaxFormChange = (field, value) => {
    setTaxFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTaxToTable = () => {
    if (taxFormData.taxType && taxFormData.value) {
      setTaxTableData(prev => [...prev, { ...taxFormData }]);
      // Clear the form after adding
      setTaxFormData({
        taxType: '',
        value: '',
        discount: '',
        tax: ''
      });
      // Focus back to tax type field
      setTimeout(() => {
        const taxTypeField = document.querySelector('div[role="button"]');
        if (taxTypeField) taxTypeField.focus();
      }, 100);
    }
  };
  return (
    <Box
      sx={{
        width: "320px",
        borderRight: "1px solid #ccc",
        padding: "10px",
        height: "calc(100vh - 64px)", // Adjust for AppBar height
        overflowY: "auto",
        backgroundColor: "#fff",
      }}
    >
      {/* Top Dropdown */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        <Select 
          size="small" 
          defaultValue="Textile" 
          sx={{ flex: 1, mr: 1 }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('po-no-field').focus();
            }
          }}
        >
          <MenuItem value="Textile">Textile</MenuItem>
        </Select>
        <TextField
          id="po-no-field"
          size="small"
          placeholder="PO No"
          sx={{ flex: 1 }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('lr-no-field').focus();
            }
          }}
        />
        <Box
          sx={{
            width: "30px",
            height: "30px",
            backgroundColor: "#00bcd4",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            ml: 1,
          }}
        >
          <Typography sx={{ color: "#fff", fontWeight: "bold" }}>⚙</Typography>
        </Box>
      </Box>

      {/* Section: Invoice Details */}
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: "bold", mb: 1, fontSize: "14px" }}
      >
        Invoice Details
      </Typography>

      {/* LR No, LR Date, Bundles */}
      <Box sx={{ display: "flex", mb: 1 }}>
        <TextField
          id="lr-no-field"
          size="small"
          placeholder="LR No"
          sx={{ flex: 1, mr: 1 }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('lr-date-field').focus();
            }
          }}
        />
        <TextField
          id="lr-date-field"
          size="small"
          placeholder="LR Date"
          sx={{ flex: 1, mr: 1 }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('bundle-field').focus();
            }
          }}
        />
        <TextField
          id="bundle-field"
          size="small"
          placeholder="Bundle"
          sx={{ flex: 1 }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              // Focus to company select
              const companySelect = document.querySelector('div[aria-labelledby*="company"]');
              if (companySelect) companySelect.click();
            }
          }}
        />
      </Box>

      {/* Company */}
      <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Company</Typography>
      <Select 
        id="company-select"
        size="small" 
        fullWidth 
        sx={{ mb: 1 }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            // Focus to retail location select
            const retailSelect = document.getElementById('retail-location-select');
            if (retailSelect) retailSelect.click();
          }
        }}
      >
        <MenuItem>Company</MenuItem>
      </Select>

      {/* Retail Location & Transport */}
      <Box sx={{ display: "flex", mb: 1 }}>
        <Box sx={{ flex: 1, mr: 1 }}>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>
            Retail Location
          </Typography>
          <Select 
            id="retail-location-select"
            size="small" 
            fullWidth
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('transport-select').click();
              }
            }}
          >
            <MenuItem>Location</MenuItem>
          </Select>
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>
            Transport
          </Typography>
          <Select 
            id="transport-select"
            size="small" 
            fullWidth
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('invoice-no-field').focus();
              }
            }}
          >
            <MenuItem>Transport</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* Invoice No & Invoice Date */}
      <Box sx={{ display: "flex", mb: 1 }}>
        <TextField
          id="invoice-no-field"
          size="small"
          placeholder="Invoice No"
          sx={{ flex: 1, mr: 1 }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('invoice-date-field').focus();
            }
          }}
        />
        <TextField
          id="invoice-date-field"
          size="small"
          type="date"
          sx={{ flex: 1 }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('supplier-field').focus();
            }
          }}
        />
      </Box>

      {/* Supplier and Checkboxes in same row */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 1, gap: 1 }}>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Supplier</Typography>
          <TextField 
            id="supplier-field"
            size="small" 
            fullWidth 
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                // Focus to tax type select
                const taxTypeSelect = document.querySelector('div[role="button"]');
                if (taxTypeSelect) taxTypeSelect.click();
              }
            }}
          />
        </Box>
        
        {/* IGST & I.Dist side by side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Checkbox size="small" />
            <Typography sx={{ fontSize: "13px" }}>IGST</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Checkbox size="small" />
            <Typography sx={{ fontSize: "13px" }}>I.Dist</Typography>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ my: 1 }} />

      {/* Tax Type Section */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Tax Type</Typography>
        <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Value</Typography>
        <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Discount</Typography>
        <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Tax</Typography>
      </Box>
      
      {/* Display Data Above Input Fields */}
      <Box sx={{ display: "flex", gap: 1, mb: 0.5, minHeight: "20px" }}>
        <Box sx={{ flex: 1, textAlign: "center", fontSize: "12px", color: "#666" }}>
          {taxFormData.taxType || "-"}
        </Box>
        <Box sx={{ flex: 1, textAlign: "center", fontSize: "12px", color: "#666" }}>
          {taxFormData.value || "-"}
        </Box>
        <Box sx={{ flex: 1, textAlign: "center", fontSize: "12px", color: "#666" }}>
          {taxFormData.discount || "-"}
        </Box>
        <Box sx={{ flex: 1, textAlign: "center", fontSize: "12px", color: "#666" }}>
          {taxFormData.tax || "-"}
        </Box>
      </Box>
      
      <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
        <Select 
          size="small" 
          sx={{ flex: 1 }}
          value={taxFormData.taxType}
          onChange={(e) => handleTaxFormChange('taxType', e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('tax-value-field').focus();
            }
          }}
        >
          <MenuItem value="">Select Tax</MenuItem>
          <MenuItem value="GST">GST</MenuItem>
          <MenuItem value="VAT">VAT</MenuItem>
          <MenuItem value="SGST">SGST</MenuItem>
          <MenuItem value="CGST">CGST</MenuItem>
        </Select>
        <TextField 
          id="tax-value-field"
          size="small" 
          placeholder="taxable" 
          sx={{ flex: 1 }}
          value={taxFormData.value}
          onChange={(e) => handleTaxFormChange('value', e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('tax-discount-field').focus();
            }
          }}
        />
        <TextField 
          id="tax-discount-field"
          size="small" 
          placeholder="discnt" 
          sx={{ flex: 1 }}
          value={taxFormData.discount}
          onChange={(e) => handleTaxFormChange('discount', e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              document.getElementById('tax-tax-field').focus();
            }
          }}
        />
        <TextField 
          id="tax-tax-field"
          size="small" 
          placeholder="tax" 
          sx={{ flex: 1 }}
          value={taxFormData.tax}
          onChange={(e) => handleTaxFormChange('tax', e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              // Move to next section or add to table
              addTaxToTable();
            }
          }}
        />
      </Box>

      {/* Tax Table */}
      <Table size="small" sx={{ border: "1px solid #ccc", mb: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontSize: "13px", padding: "4px" }}>Tax %</TableCell>
            <TableCell sx={{ fontSize: "13px", padding: "4px" }}>Taxable</TableCell>
            <TableCell sx={{ fontSize: "13px", padding: "4px" }}>DiscountTax</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {taxTableData.map((row, index) => (
            <TableRow key={index}>
              <TableCell sx={{ fontSize: "12px", padding: "4px" }}>{row.tax}</TableCell>
              <TableCell sx={{ fontSize: "12px", padding: "4px" }}>{row.value}</TableCell>
              <TableCell sx={{ fontSize: "12px", padding: "4px" }}>{row.discount}</TableCell>
            </TableRow>
          ))}
          {taxTableData.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} sx={{ fontSize: "12px", padding: "8px", textAlign: "center", color: "#999" }}>
                No tax data added
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Bill Value Section */}
      <Box sx={{ mb: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Bill Value</Typography>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Charges</Typography>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Tax</Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
          <TextField 
            id="bill-value-field"
            size="small" 
            placeholder="value" 
            sx={{ flex: 1 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('bill-charges-field').focus();
              }
            }}
          />
          <TextField 
            id="bill-charges-field"
            size="small" 
            placeholder="0" 
            sx={{ flex: 1 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('bill-tax-field').focus();
              }
            }}
          />
          <TextField 
            id="bill-tax-field"
            size="small" 
            placeholder="tax" 
            sx={{ flex: 1 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('discount-percent-field').focus();
              }
            }}
          />
        </Box>
      </Box>

      {/* Discount Section */}
      <Box sx={{ mb: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Pur. Discnt %</Typography>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Pur. Discnt</Typography>
          <Typography sx={{ color: "#b71c1c", fontSize: "13px" }}>Total</Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
          <TextField 
            id="discount-percent-field"
            size="small" 
            placeholder="pd %" 
            sx={{ flex: 1 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('discount-amount-field').focus();
              }
            }}
          />
          <TextField 
            id="discount-amount-field"
            size="small" 
            placeholder="pd" 
            sx={{ flex: 1 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('discount-total-field').focus();
              }
            }}
          />
          <TextField 
            id="discount-total-field"
            size="small" 
            placeholder="0" 
            sx={{ flex: 1 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                // Focus back to the first field or next logical field
                document.querySelector('input[placeholder="LR No"]')?.focus();
              }
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

// Right Panel Table Component
const RightPanelTable = () => {
  return (
    <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: 2 }}>
      {/* Top Filters */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          mb: 1,
          alignItems: "center",
          flexWrap: "nowrap",
        }}
      >
        <TextField size="small" placeholder="S. No" sx={{ width: "50px" }} />
        <TextField size="small" placeholder="Product" sx={{ width: "120px" }} />
        <TextField size="small" placeholder="Brand" sx={{ width: "100px" }} />
        <TextField size="small" placeholder="Size" sx={{ width: "80px" }} />
        <TextField size="small" placeholder="Colour" sx={{ width: "100px" }} />
        <TextField size="small" placeholder="Design" sx={{ width: "100px" }} />
        <TextField size="small" placeholder="HSN" sx={{ width: "80px" }} />
        <TextField size="small" placeholder="Qty" sx={{ width: "80px" }} />
        <TextField size="small" placeholder="Cost" sx={{ width: "100px" }} />
        <TextField size="small" placeholder="Margin" sx={{ width: "100px" }} />
        <TextField size="small" placeholder="Rate" sx={{ width: "100px" }} />
      </Box>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{ flex: 1, overflow: "auto", maxHeight: "400px" }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell sx={{ minWidth: "30px", fontSize: "14px", fontWeight: "bold" }}>S.No</TableCell>
              <TableCell sx={{ minWidth: "120px", fontSize: "14px", fontWeight: "bold" }}>Product</TableCell>
              <TableCell sx={{ minWidth: "100px", fontSize: "14px", fontWeight: "bold" }}>Brand</TableCell>
              <TableCell sx={{ minWidth: "80px", fontSize: "14px", fontWeight: "bold" }}>Size</TableCell>
              <TableCell sx={{ minWidth: "100px", fontSize: "14px", fontWeight: "bold" }}>Design</TableCell>
              <TableCell sx={{ minWidth: "60px", fontSize: "14px", fontWeight: "bold" }}>Qty</TableCell>
              <TableCell sx={{ minWidth: "80px", fontSize: "14px", fontWeight: "bold" }}>Cost</TableCell>
              <TableCell sx={{ minWidth: "80px", fontSize: "14px", fontWeight: "bold" }}>Discount</TableCell>
              <TableCell sx={{ minWidth: "80px", fontSize: "14px", fontWeight: "bold" }}>Margin%</TableCell>
              <TableCell sx={{ minWidth: "80px", fontSize: "14px", fontWeight: "bold" }}>Price</TableCell>
              <TableCell sx={{ minWidth: "80px", fontSize: "14px", fontWeight: "bold" }}>Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell sx={{ textAlign: "center" }}>1</TableCell>
              <TableCell>
                <TextField size="small" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" type="number" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" type="number" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" type="number" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" type="number" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" type="number" fullWidth />
              </TableCell>
              <TableCell>
                <TextField size="small" type="number" fullWidth />
              </TableCell>
            </TableRow>
            {/* Add more rows as needed */}
            <TableRow>
              <TableCell sx={{ textAlign: "center" }}>2</TableCell>
              <TableCell><TextField size="small" fullWidth /></TableCell>
              <TableCell><TextField size="small" fullWidth /></TableCell>
              <TableCell><TextField size="small" fullWidth /></TableCell>
              <TableCell><TextField size="small" fullWidth /></TableCell>
              <TableCell><TextField size="small" type="number" fullWidth /></TableCell>
              <TableCell><TextField size="small" type="number" fullWidth /></TableCell>
              <TableCell><TextField size="small" type="number" fullWidth /></TableCell>
              <TableCell><TextField size="small" type="number" fullWidth /></TableCell>
              <TableCell><TextField size="small" type="number" fullWidth /></TableCell>
              <TableCell><TextField size="small" type="number" fullWidth /></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
          p: 1,
          backgroundColor: "#f9f9f9",
          borderTop: "1px solid #ccc",
          fontSize: "14px",
          fontWeight: "bold",
        }}
      >
        <Box sx={{ display: "flex", gap: 2 }}>
          <Typography>
            TOTAL <span style={{ color: "red" }}>Qty 0</span> |{" "}
            <span style={{ color: "orange" }}>Gross</span> | Discount | Tax{" "}
            <span style={{ color: "red" }}>0.00</span>
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Typography sx={{ color: "green" }}>Net 0</Typography>
          <Select size="small" defaultValue="Invoice Progress">
            <MenuItem value="Invoice Progress">Invoice Progress</MenuItem>
          </Select>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#1976d2",
              color: "#fff",
              textTransform: "none",
            }}
          >
            Save
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

const DirectPurchase = () => {
  const [formData, setFormData] = useState({
    poNo: '',
    lrNo: '',
    lrDate: '',
    bundles: '',
    company: '',
    retailLocation: '',
    transport: '',
    invoiceNo: '',
    invoiceDate: '',
    supplier: '',
    igst: false,
    iDist: false,
    taxType: '',
    taxable: '',
    discount: '',
    taxPercent: '',
    discountTax: ''
  });

  const [tableRows, setTableRows] = useState([
    { id: 1, sNo: 1, product: '', brand: '', size: '', colour: '', design: '', hsn: '', qty: 0, cost: 0, margin: 0, rate: 0 }
  ]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTableChange = (rowIndex, field, value) => {
    setTableRows(prev => 
      prev.map((row, index) => 
        index === rowIndex ? { ...row, [field]: value } : row
      )
    );
  };

  const addNewRow = () => {
    const newRow = {
      id: tableRows.length + 1,
      sNo: tableRows.length + 1,
      product: '',
      brand: '',
      size: '',
      colour: '',
      design: '',
      hsn: '',
      qty: 0,
      cost: 0,
      margin: 0,
      rate: 0
    };
    setTableRows(prev => [...prev, newRow]);
  };

  const calculateTotals = () => {
    const totals = tableRows.reduce((acc, row) => ({
      qty: acc.qty + (parseFloat(row.qty) || 0),
      gross: acc.gross + ((parseFloat(row.qty) || 0) * (parseFloat(row.rate) || 0)),
      discount: acc.discount + (parseFloat(row.discount) || 0),
      tax: acc.tax + (parseFloat(row.tax) || 0)
    }), { qty: 0, gross: 0, discount: 0, tax: 0 });
    
    totals.net = totals.gross - totals.discount + totals.tax;
    return totals;
  };

  const totals = calculateTotals();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh", bgcolor: "#f8f9fa" }}>
      {/* Header */}
      <AppBar position="static" sx={{ backgroundColor: "#1976d2", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
        <Toolbar sx={{ justifyContent: "space-between", minHeight: "56px" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              ← Warehouse / Direct Purchase
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: 2 }}>
              <Select 
                size="small" 
                value={formData.textile || "Textile"}
                onChange={(e) => handleInputChange('textile', e.target.value)}
                sx={{ 
                  color: "white", 
                  bgcolor: "rgba(255,255,255,0.1)",
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  '& .MuiSvgIcon-root': { color: 'white' },
                  minWidth: 80,
                  fontSize: '0.875rem'
                }}
              >
                <MenuItem value="Textile">Textile</MenuItem>
              </Select>
              <TextField
                size="small"
                placeholder="PO No"
                value={formData.poNo}
                onChange={(e) => handleInputChange('poNo', e.target.value)}
                sx={{
                  width: 100,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: "rgba(255,255,255,0.1)",
                    color: "white",
                    fontSize: '0.875rem',
                    '& fieldset': { border: 'none' },
                    '& input::placeholder': { color: 'rgba(255,255,255,0.7)' }
                  }
                }}
              />
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button sx={{ color: "white", fontSize: '0.875rem', textTransform: 'none' }}>📄 New</Button>
            <Button sx={{ color: "white", fontSize: '0.875rem', textTransform: 'none' }}>+ Attributes</Button>
            <Button sx={{ color: "white", fontSize: '0.875rem', textTransform: 'none' }}>💾 Save</Button>
            <Button sx={{ color: "white", fontSize: '0.875rem', textTransform: 'none' }}>🕐 Last Saved</Button>
            <Button sx={{ color: "white", fontSize: '0.875rem', textTransform: 'none' }}>🔍 Search</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: "flex", flex: 1 }}>
        {/* Left Sidebar - Invoice Details */}
        <LeftPanelForm />

        {/* Main Content - Product Table */}
        <RightPanelTable />
      </Box>
    </Box>
  );
};

export default DirectPurchase;
