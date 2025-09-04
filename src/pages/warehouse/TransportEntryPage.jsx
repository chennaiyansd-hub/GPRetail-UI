import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, IconButton, Typography, Breadcrumbs, Link } from '@mui/material';
import { ArrowBack, Home } from '@mui/icons-material';

const masters = {
  companies: ['Alpha Textiles', 'Beta Fabrics', 'Crown Mills'],
  suppliers: ['Mohan Suppliers', 'Kavin Impex', 'Delta Traders'],
  transport: ['Truck', 'Rail', 'Courier'],
  cities: ['Chennai', 'Madurai', 'Bengaluru', 'Coimbatore'],
  users: ['Arun', 'Priya', 'Rahul'],
  payModes: ['Cash', 'Credit', 'Bank Transfer'],
  racks: ['RACK-A', 'RACK-B', 'RACK-C'],
  sections: ['S1', 'S2', 'S3'],
  attachTypes: ['Communication', 'Invoice', 'POD', 'Other']
};

export default function TransportEntryPage() {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [gridRows, setGridRows] = useState([]);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    document.getElementById('lrDate').value = today;
    document.getElementById('receivedDate').value = today;
    document.getElementById('lrEntryDate').value = today;
    document.getElementById('invDate').value = today;
    initMasters();
    addGridRow();
  }, []);

  const fillSelect = (id, arr, placeholder = 'Select') => {
    const s = document.getElementById(id);
    s.innerHTML = `<option value="">${placeholder}</option>` + arr.map(x => `<option>${x}</option>`).join('');
  };

  const initMasters = () => {
    fillSelect('company', masters.companies);
    fillSelect('supplier', masters.suppliers);
    fillSelect('transport', masters.transport);
    fillSelect('fromCity', masters.cities);
    fillSelect('receivingCity', masters.cities);
    fillSelect('autoTransfer', ['NONE', ...masters.companies]);
    fillSelect('purchaseManager', masters.users);
    fillSelect('commissionType', ['Fixed', 'Percentage']);
    fillSelect('payMode', masters.payModes);
    fillSelect('bundleRack', masters.racks);
    fillSelect('sectionSelect', masters.sections);
    fillSelect('attachType', masters.attachTypes);
  };

  const handleFileUpload = (e) => {
    const type = document.getElementById('attachType').value || 'Other';
    const newFiles = [];
    for (const f of e.target.files) {
      newFiles.push({ name: f.name, type, size: f.size });
    }
    setFiles(prev => [...prev, ...newFiles]);
    e.target.value = '';
  };

  const deleteFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const addGridRow = (data = {}) => {
    const newRow = { item: '', desc: '', qty: 0, weight: 0, rate: 0, amount: 0, ...data };
    setGridRows(prev => [...prev, newRow]);
  };

  return (
    <Box sx={{ fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      <style>{`
        :root{
          --topbar-bg:#eef6fb;
          --accent:#1fa972;
          --brand:#2b5ca7;
          --panel:#ffffff;
          --page:#f6f9fb;
          --line:#dfe6ea;
          --muted:#6b7280;
          --input-h:34px;
          --radius:6px;
        }
        .container{max-width:1420px;margin:12px auto;padding:6px}
        .topbar{display:flex;align-items:center;justify-content:space-between;background:var(--topbar-bg);padding:6px 10px;border-radius:4px 4px 0 0;position:relative}
        .topbar:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:3px;background:var(--accent)}
        .tb-left{display:flex;align-items:center;gap:10px}
        .back{color:var(--brand);font-size:20px;font-weight:600;padding:2px 8px;border-radius:4px;cursor:pointer}
        .title{font-size:16px;font-weight:600}
        .tb-right{display:flex;gap:10px;align-items:center;color:#444}
        .tb-action{display:inline-flex;gap:6px;padding:4px 8px;border-radius:4px;cursor:pointer}
        .card{background:var(--panel);border:1px solid var(--line);border-radius:6px;overflow:hidden;margin-top:8px}
        .card-body{padding:12px}
        .top-grid{display:grid;grid-template-columns: 1fr 1fr;gap:18px}
        @media (max-width:1100px){.top-grid{grid-template-columns:1fr}}
        .side-by-side{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:10px}
        .side-by-side .row{margin-bottom:0}
        .row{display:grid;grid-template-columns:220px 1fr;align-items:center;gap:12px;margin-bottom:10px}
        .row.small-label{grid-template-columns:140px 1fr}
        label{font-size:13px;color:#23303a}
        .req::after{content:" *";color:#d23c3c;margin-left:4px}
        input[type=text], input[type=number], input[type=date], select, textarea{
          height:var(--input-h);padding:6px 8px;border:1px solid var(--line);border-radius:4px;background:#fff;box-sizing:border-box;font-size:13px
        }
        .combo{display:flex;gap:8px}
        .combo > *{flex:1}
        .combo select{width:180px}
        .inline-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
        .checkbox{display:flex;align-items:center;gap:8px}
        .right-panel{border-left:1px dashed var(--line);padding-left:12px}
        .attachment-row{display:flex;gap:8px;align-items:center;margin-bottom:10px}
        .btn-upload{background:#17a64a;color:#fff;border:0;padding:8px 12px;border-radius:4px;cursor:pointer}
        .btn-cam{background:#0b9a7f;color:#fff;border:0;padding:8px;border-radius:6px;cursor:pointer}
        .btn-add{background:#2b7bd6;color:#fff;border:0;padding:6px 10px;border-radius:4px;cursor:pointer}
        .file-table{border:1px solid var(--line);border-radius:4px;overflow:auto;min-height:180px}
        table.file-table{width:100%;border-collapse:collapse}
        table.file-table thead th{background:#fafcff;padding:8px;border-bottom:1px solid var(--line);text-align:left}
        table.file-table td{padding:8px;border-bottom:1px solid var(--line)}
        .data-grid{margin-top:14px;border:1px solid var(--line);border-radius:6px;overflow:hidden}
        .grid-head{background:#f8fbff;padding:6px 10px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center}
        .grid-table{width:100%;border-collapse:separate;border-spacing:0;min-width:800px}
        .grid-table thead th{padding:8px;background:#f8fafc;border-bottom:1px solid var(--line);font-weight:700;text-align:left}
        .filter-row input{width:100%;height:30px;padding:4px;border:1px solid #9fd9ff;background:#dff6ff;border-radius:4px}
        .grid-body td{padding:6px 8px;border-bottom:1px solid var(--line)}
        .grid-scroll{overflow:auto;max-height:300px}
        .grid-footer{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#fbfdff;border-top:1px solid var(--line);color:var(--muted)}
        .pager .pg-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:26px;border-radius:4px;border:1px solid var(--line);background:#fff;margin-right:6px;cursor:pointer}
      `}</style>

      <Box sx={{
        backgroundColor: '#f5f7fa',
        borderBottom: '2px solid #009933',
        p: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        mb: 2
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
            <Typography color="text.primary" sx={{ fontSize: '12px' }}>Transport Entry</Typography>
          </Breadcrumbs>
          <Typography sx={{ fontWeight: 500, fontSize: '16px', color: '#2b5ca7' }}>
            Warehouse / Transport Entry
          </Typography>
        </Box>
      </Box>

      <div className="container">
        <div className="topbar">
          <div className="tb-left">
            <div className="back" onClick={() => navigate('/warehouse')}>◀</div>
            <div className="title">Warehouse / Transport Entry</div>
          </div>
          <div className="tb-right">
            <div className="tb-action">📄 New</div>
            <div className="tb-action">💾 Save</div>
            <div className="tb-action">💾 Save&Next</div>
            <div className="tb-action">🔎 Search</div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="top-grid">
              <div>
                <div className="row"><label className="req">Company</label><select id="company"></select></div>
                <div className="row"><label className="req">LR Mode / No</label>
                  <div className="combo">
                    <select id="lrMode"><option>Hand Delivery</option><option>Courier</option></select>
                    <input id="lrNo" type="text" placeholder="LR No" />
                  </div>
                </div>
                <div className="row"><label className="req">LR Date</label>
                  <div className="inline-2">
                    <input id="lrDate" type="date" />
                    <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                      <label style={{minWidth:'90px'}}>Received Date</label>
                      <input id="receivedDate" type="date" />
                    </div>
                  </div>
                </div>
                <div className="row"><label className="req">Supplier</label><select id="supplier"></select></div>
                <div className="row"><label className="req">Agent/Commission</label>
                  <div className="combo">
                    <input id="agent" type="text" />
                    <select id="commissionType"><option>Type</option></select>
                  </div>
                </div>
                <div className="row"><label>Transport</label><select id="transport"></select></div>
                <div className="row"><label>From City</label><select id="fromCity"></select></div>
                <div className="row"><label>Receiving City</label><select id="receivingCity"></select></div>
                <div className="row"><label>Auto transfer Location</label><select id="autoTransfer"><option>NONE</option></select></div>
                <div className="row"><label>Purchase Manager</label><select id="purchaseManager"></select></div>
                <div className="side-by-side">
                  <div className="row small-label"><label>Stock Holding Period (days)</label><input id="stockHolding" type="number" /></div>
                  <div className="row small-label"><label>Additional Margin</label><input id="additionalMargin" type="number" /></div>
                </div>
                <div className="side-by-side">
                  <div className="row small-label"><label className="req">No Of Bundles</label><input id="noBundles" type="number" /></div>
                  <div className="row small-label"><label className="req">No Of Boxes</label><input id="noBoxes" type="number" /></div>
                </div>
                <div className="side-by-side">
                  <div className="row small-label"><label className="req">No Of Pieces</label><input id="noPieces" type="number" /></div>
                  <div className="row small-label"><label>Actual Wgt</label><input id="actualWgt" type="number" /></div>
                </div>
                <div className="side-by-side">
                  <div className="row small-label"><label>Charged Weight</label><input id="chargedWgt" type="number" /></div>
                  <div className="row small-label"><label>Goods Value</label><input id="goodsValue" type="number" /></div>
                </div>
              </div>

              <div className="right-panel">
                <div className="side-by-side">
                  <div className="row small-label"><label className="req">LR Entry Date</label><input id="lrEntryDate" type="date" /></div>
                  <div className="row small-label"><label>LR Entry No</label><input id="lrEntryNo" type="text" /></div>
                </div>
                <div className="side-by-side">
                  <div className="row small-label"><label>Due Date</label><input id="dueDate" type="date" /></div>
                  <div className="row small-label"><label>Pay Mode</label><select id="payMode"></select></div>
                </div>
                <div className="side-by-side">
                  <div className="row small-label"><label>Invoice No</label><input id="invoiceNo" type="text" /></div>
                  <div className="row small-label"><label>Inv Date</label><input id="invDate" type="date" /></div>
                </div>
                <div className="side-by-side">
                  <div className="row small-label"><label>PackageSlip No</label><input id="packageSlipNo" type="text" /></div>
                  <div className="row small-label"><label>Slip Date</label><input id="slipDate" type="date" /></div>
                </div>
                <div className="side-by-side">
                  <div className="row small-label"><label>Fright Charge</label><div className="checkbox"><input id="freightCharge" type="checkbox" /></div></div>
                  <div className="row small-label"><label>Loading Charge</label><div className="checkbox"><input id="loadingCharge" type="checkbox" /></div></div>
                </div>
                <div className="row small-label"><label>Bundle Rack</label><select id="bundleRack"></select></div>
                <div className="row small-label"><label>Section</label><select id="sectionSelect"></select></div>
                <div className="row"><label>Remark</label><input id="remark" type="text" /></div>

                <h3 style={{margin:'14px 0 8px'}}>File Attachments</h3>
                <div className="row small-label"><label>Type</label><select id="attachType"></select></div>
                <div className="attachment-row">
                  <button className="btn-cam">📷</button>
                  <button className="btn-upload" onClick={() => document.getElementById('fileInput').click()}>⬆ Upload Files</button>
                  <button className="btn-add">ADD</button>
                </div>
                <div className="file-table">
                  <table className="file-table">
                    <thead><tr><th style={{width:'70%'}}>Image Type</th><th style={{width:'30%'}}>Action</th></tr></thead>
                    <tbody>
                      {files.map((file, index) => (
                        <tr key={index}>
                          <td>{file.type} - {file.name}</td>
                          <td><button onClick={() => deleteFile(index)}>Delete</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <input 
        id="fileInput" 
        type="file" 
        multiple 
        accept="image/*,application/pdf" 
        style={{display:'none'}}
        onChange={handleFileUpload}
      />
    </Box>
  );
}