import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, IconButton, Typography, Breadcrumbs, Link } from '@mui/material';
import { ArrowBack, Home } from '@mui/icons-material';

export default function InvoiceEntryPage() {
  const navigate = useNavigate();
  const [taxRows, setTaxRows] = useState([{}]);
  const [invoiceRows, setInvoiceRows] = useState([
    { company: 'SHREE FASHION', invoiceNo: '123', date: '02-12-2021', bundles: '0 / 0', base: '50000', tax: '5982', expense: '0% / 0₹', total: '55952' }
  ]);

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        :root{
          --bg:#f5f7fb;
          --card:#ffffff;
          --text:#273142;
          --muted:#6b7280;
          --primary:#2563eb;
          --accent:#f59e0b;
          --success:#16a34a;
          --danger:#ef4444;
          --warn:#e11d48;
          --line:#e5e7eb;
          --header:#0ea5e9;
        }
        .wrap{max-width:1200px; margin:18px auto 40px; padding:0 18px;}
        .titlebar{background:var(--card); border:1px solid var(--line); border-top:4px solid var(--header); border-radius:8px; padding:14px 16px; display:flex; align-items:center; justify-content:space-between; box-shadow:0 1px 2px rgba(0,0,0,.04);}
        .title{font-size:20px; font-weight:700;}
        .actions a{margin-left:16px; color:var(--primary); text-decoration:none; font-weight:600; cursor:pointer;}
        .card{background:var(--card); border:1px solid var(--line); border-radius:8px; box-shadow:0 1px 2px rgba(0,0,0,.04);}
        .grid{display:grid; grid-template-columns: 1.6fr 0.75fr; gap:16px; margin-top:16px;}
        .panel{padding:16px;}
        .frm-grid{display:grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap:12px 16px;}
        .field{display:flex; flex-direction:column;}
        .field label{font-size:12px; color:var(--muted); margin-bottom:4px;}
        .field input[type="text"], .field input[type="date"], .field input[type="number"], .field select{
          appearance:none; border:1px solid var(--line); border-radius:6px; padding:8px 10px; background:#fff; color:var(--text);
        }
        .inline{display:flex; align-items:center; gap:12px;}
        .chk{display:flex; align-items:center; gap:8px;}
        .table-wrap{border:1px solid var(--line); border-radius:8px; overflow:hidden;}
        table{width:100%; border-collapse:collapse; font-size:13px;}
        thead th{background:#f3f4f6; text-align:left; padding:10px; border-bottom:1px solid var(--line); white-space:nowrap;}
        tbody td{padding:8px 10px; border-bottom:1px solid var(--line);} 
        tbody tr:last-child td{border-bottom:none;}
        td.input-cell input, td.input-cell select{width:100%; box-sizing:border-box;}
        .summary .field{margin-bottom:10px;}
        .summary .field:last-child{margin-bottom:0}
        .bill-row{display:grid; grid-template-columns: repeat(6, minmax(0,1fr)); gap:10px; align-items:end;}
        .btn{display:inline-block; border:none; border-radius:8px; padding:9px 14px; font-weight:700; cursor:pointer;}
        .btn-blue{background:var(--primary); color:#fff}
        .btn-green{background:var(--success); color:#fff}
        .btn-orange{background:var(--accent); color:#fff}
        .btn-red{background:var(--warn); color:#fff}
        .btn-danger{background:var(--danger); color:#fff}
        .list-actions .btn{padding:6px 10px; font-weight:600;}
        .footer{display:flex; gap:8px; justify-content:flex-end; margin-top:12px;}
        .inverse{display:flex; gap:8px; align-items:center; margin-top:14px;}
        .inverse .field{min-width:160px}
        .badge{display:inline-block; background:#eef2ff; border:1px solid var(--line); border-radius:12px; padding:2px 8px; font-size:12px; color:#475569}
        @media (max-width: 980px){
          .grid{grid-template-columns: 1fr;}
          .frm-grid{grid-template-columns: 1fr 1fr;}
          .bill-row{grid-template-columns: 1fr 1fr 1fr;}
        }
      `}</style>

      <Box sx={{
        backgroundColor: '#f5f7fa',
        borderBottom: '2px solid #009933',
        p: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}>
        <IconButton 
          onClick={() => navigate('/warehouse')}
          sx={{ color: '#2b5ca7' }}
        >
          <ArrowBack />
        </IconButton>
        <Box>
          <Breadcrumbs sx={{ fontSize: '12px', mb: 0.5 }}>
            <Link 
              underline="hover" 
              color="inherit" 
              onClick={() => navigate('/warehouse')}
              sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 0.5 }}
            >
              <Home sx={{ fontSize: 16 }} />
              Warehouse
            </Link>
            <Typography color="text.primary" sx={{ fontSize: '12px' }}>Invoice Entry</Typography>
          </Breadcrumbs>
          <Typography sx={{ fontWeight: 500, fontSize: '16px', color: '#2b5ca7' }}>
            Warehouse / Invoice Entry
          </Typography>
        </Box>
      </Box>

      <div style={{ flex: 1, overflow: 'auto', backgroundColor: '#f5f7fb' }}>
        <div className="wrap">
          <div className="titlebar">
            <div className="title">Warehouse / Invoice</div>
            <div className="actions">
              <a>New</a>
              <a>Save</a>
              <a>Search</a>
              <a>Print</a>
            </div>
          </div>

          <div className="grid">
            <div className="card panel">
              <div className="frm-grid">
                <div className="field">
                  <label>Company</label>
                  <select>
                    <option>Buying Company</option>
                  </select>
                </div>
                <div className="field">
                  <label>Entry Date</label>
                  <input type="date" defaultValue="2021-12-15" />
                </div>
                <div className="field">
                  <label>Invoice Date</label>
                  <input type="date" defaultValue="2021-12-02" />
                </div>

                <div className="field">
                  <label>Supplier</label>
                  <select>
                    <option>Supplier Company</option>
                  </select>
                </div>
                <div className="field">
                  <label>Invoice No</label>
                  <input type="text" placeholder="" />
                </div>
                <div className="field">
                  <label>&nbsp;</label>
                  <div className="chk"><input type="checkbox" id="interstate" /><label htmlFor="interstate">Interstate</label></div>
                </div>
              </div>

              <div className="table-wrap" style={{ marginTop: '12px' }}>
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: '130px' }}>Type</th>
                      <th>Amount On</th>
                      <th style={{ width: '80px' }}>Dis%</th>
                      <th>Discount</th>
                      <th>Tax</th>
                      <th>T.Value</th>
                      <th>Nett Amount</th>
                      <th style={{ width: '90px', textAlign: 'center' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {taxRows.map((row, index) => (
                      <tr key={index}>
                        <td className="input-cell">
                          <select>
                            <option>None</option>
                          </select>
                        </td>
                        <td className="input-cell"><input type="number" placeholder="" /></td>
                        <td className="input-cell"><input type="number" placeholder="" /></td>
                        <td className="input-cell"><input type="number" placeholder="" /></td>
                        <td className="input-cell"><input type="number" placeholder="" /></td>
                        <td className="input-cell"><input type="number" placeholder="" /></td>
                        <td className="input-cell"><input type="number" placeholder="" /></td>
                        <td style={{ textAlign: 'center' }}><button className="btn btn-red">Add</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="panel" style={{ padding: '12px 0 0' }}>
                <div className="bill-row">
                  <div className="field">
                    <label>Bill Value</label>
                    <input type="number" defaultValue="0" />
                  </div>
                  <div className="field">
                    <label>Expense %</label>
                    <input type="number" defaultValue="0" />
                  </div>
                  <div className="field">
                    <label>Expense ₹</label>
                    <input type="number" defaultValue="0" />
                  </div>
                  <div className="field">
                    <label>Pieces</label>
                    <input type="number" defaultValue="0" />
                  </div>
                  <div className="field">
                    <label>Bundles</label>
                    <input type="number" defaultValue="0" />
                  </div>
                  <div className="field" style={{ alignSelf: 'center' }}>
                    <div className="inline" style={{ flexWrap: 'wrap', gap: '14px' }}>
                      <label className="chk"><input type="checkbox" /> <span>Tax Included On Price</span></label>
                      <label className="chk"><input type="checkbox" /> <span>Discount on Total Value</span></label>
                      <label className="chk"><input type="checkbox" /> <span>Internal Vendor</span></label>
                      <label className="chk"><input type="checkbox" /> <span>Agent Commission</span></label>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-blue">Add Invoice</button>
                </div>
              </div>

              <div className="table-wrap" style={{ marginTop: '8px' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Invoice No</th>
                      <th>Date</th>
                      <th>Bundles/Piece</th>
                      <th>Base</th>
                      <th>Tax</th>
                      <th>Expense %/₹</th>
                      <th>Total</th>
                      <th style={{ width: '120px' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceRows.map((row, index) => (
                      <tr key={index}>
                        <td>{row.company}</td>
                        <td>{row.invoiceNo}</td>
                        <td>{row.date}</td>
                        <td>{row.bundles}</td>
                        <td>{row.base}</td>
                        <td>{row.tax}</td>
                        <td>{row.expense}</td>
                        <td>{row.total}</td>
                        <td className="list-actions">
                          <button className="btn btn-blue">Edit</button>
                          <button className="btn btn-danger">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="inverse">
                <span className="badge">Inverse Calculation</span>
                <div className="field">
                  <label>Amount On</label>
                  <select disabled>
                    <option>Amount On</option>
                  </select>
                </div>
                <div className="field">
                  <label>tax value</label>
                  <select disabled>
                    <option>tax value</option>
                  </select>
                </div>
                <div className="field">
                  <label>bill value</label>
                  <select disabled>
                    <option>bill value</option>
                  </select>
                </div>
                <div className="field">
                  <label>discount %</label>
                  <select disabled>
                    <option>discount %</option>
                  </select>
                </div>
                <button className="btn btn-orange">Add</button>
              </div>

              <div className="footer">
                <button className="btn btn-blue">Save &amp; Next</button>
                <button className="btn btn-green">Save</button>
                <button className="btn btn-orange">Clear</button>
              </div>
            </div>

            <div className="card panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="field">
                <label>LR No</label>
                <input type="text" placeholder="" />
              </div>
              <div className="field">
                <label>LR Expense</label>
                <input type="number" placeholder="" />
              </div>
              <div className="summary" style={{ marginTop: '6px' }}>
                <div className="field">
                  <label>Base Amount</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="field">
                  <label>Discount</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="field">
                  <label>Pcs Discount</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="field">
                  <label>Tax Charges</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="field">
                  <label>Gross Amount</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="field">
                  <label>Rounding</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="field">
                  <label>Net Amount</label>
                  <input type="number" defaultValue="0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Box>
  );
}