import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, IconButton, Typography, Breadcrumbs, Link } from '@mui/material';
import { ArrowBack, Home } from '@mui/icons-material';

const masters = {
  companies: ['Alpha Textiles', 'Beta Fabrics', 'Crown Mills'],
  users: ['Arun', 'Priya', 'Rahul', 'Jaya'],
  suppliers: ['Mohan Suppliers', 'Kavin Impex', 'Delta Traders'],
  agents: ['Self', 'Blue Dart', 'DTDC', 'Professional'],
  couriers: ['Blue Dart', 'DTDC', 'Delhivery', 'Professional']
};

export default function CourierPage() {
  const navigate = useNavigate();
  const [bills, setBills] = useState([]);
  const [gridRows, setGridRows] = useState([]);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    document.getElementById('receivedOn').value = today;
    document.getElementById('podDate').value = today;
    initMasters();
    addGridRow();
  }, []);

  const initMasters = () => {
    fillSelect('companySelect', masters.companies);
    fillSelect('receivedBy', masters.users);
    fillSelect('supplierSel', masters.suppliers);
    fillSelect('agentSel', masters.agents);
    fillSelect('courierCompany', masters.couriers);
  };

  const fillSelect = (id, arr, start = 'Select') => {
    const s = document.getElementById(id);
    s.innerHTML = `<option>${start}</option>` + arr.map(x => `<option>${x}</option>`).join('');
  };

  const addGridRow = (data = {}) => {
    const newRow = Object.assign({
      entryNo: '', type: '', mode: '', date: '', company: '', courier: '', name: '',
      pod: '', ewb: '', desc: '', weight: '', rate: '', amount: '', bundles: ''
    }, data);
    setGridRows(prev => [...prev, newRow]);
  };

  const handleFileUpload = (e) => {
    const type = document.getElementById('attachType').value || 'Communication';
    const newBills = [];
    for (const f of e.target.files) {
      newBills.push({ no: f.name.replace(/\.[^/.]+$/, ""), amount: 0, type });
    }
    setBills(prev => [...prev, ...newBills]);
    e.target.value = '';
  };

  const deleteBill = (index) => {
    setBills(prev => prev.filter((_, i) => i !== index));
  };

  const clearGrid = () => {
    if (confirm('Clear grid?')) {
      setGridRows([]);
    }
  };

  return (
    <Box sx={{ fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      <style>{`
        :root{
          --topbar-bg: #eef6fb;
          --topbar-accent:#1fa972;
          --brand-blue:#2b5ca7;
          --panel:#ffffff;
          --page:#f4f7fb;
          --muted:#6b7280;
          --line:#dfe6ea;
          --input-h:32px;
          --filter-bg:#cfeeff;
          --filter-border:#9fd9ff;
          --ok:#1aa05a;
          --cam:#089f8a;
          --radius:6px;
        }
        .wrap{max-width:1380px;margin:10px auto;padding:6px}
        .topbar{
          background:var(--topbar-bg);
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:6px 10px;
          border-radius:4px 4px 0 0;
          position:relative;
        }
        .topbar:after{
          content:"";
          position:absolute;left:0;right:0;bottom:-2px;height:3px;background:var(--topbar-accent);
        }
        .tb-left{display:flex;align-items:center;gap:10px}
        .back{color:var(--brand-blue);font-size:20px;font-weight:600;padding:2px 8px;border-radius:4px;cursor:pointer}
        .title{font-size:16px;font-weight:600}
        .tb-right{color:#444;font-size:13px; display:flex;align-items:center; gap:8px}
        .tb-action{display:inline-flex;align-items:center;gap:6px;padding:2px 6px;border-radius:3px;cursor:pointer}
        .tb-sep{opacity:.6;margin:0 4px}
        .card{
          margin-top:6px;
          background:var(--panel);
          border:1px solid var(--line);
          border-radius:6px;
          overflow:hidden;
        }
        .card-body{padding:12px}
        .top-grid{
          display:grid;
          grid-template-columns: 1fr 1fr 360px;
          gap:12px;
          align-items:start;
        }
        @media (max-width:1180px){ .top-grid{ grid-template-columns: 1fr 1fr; } }
        @media (max-width:860px){ .top-grid{ grid-template-columns: 1fr; } }
        .field-row{display:grid; grid-template-columns: 160px 1fr; align-items:center; gap:8px; margin-bottom:8px}
        .field-row.small-label{grid-template-columns:140px 1fr}
        label{font-size:13px;color:#2a3a46}
        .req::after{content:" *"; color:#d23c3c; margin-left:4px}
        input[type="text"], input[type="number"], input[type="date"], select, textarea{
          height:var(--input-h);
          padding:6px 8px;
          border:1px solid var(--line);
          border-radius:4px;
          background:white;
          font-size:13px;
          box-sizing:border-box;
        }
        .combo{display:flex; gap:8px}
        .combo input[type="text"]{flex:1}
        .combo select{width:160px}
        .check{display:flex; align-items:center; gap:8px}
        .right-panel{padding:6px;border-left:1px dashed var(--line); min-height:160px}
        .attachment-row{display:flex; gap:8px; align-items:center; margin-bottom:8px}
        .attachment-row select{width:190px}
        .btn-upload{background:var(--ok); color:#fff;border:none;padding:8px 10px;border-radius:4px;cursor:pointer;font-weight:600}
        .btn-cam{background:var(--cam); color:#fff;border:none;padding:8px;border-radius:6px;cursor:pointer}
        .bill-box{border:1px solid var(--line); border-radius:6px; overflow:auto; min-height:140px}
        .bill-box table{width:100%; border-collapse:collapse}
        .bill-box thead th{background:#fafcff;padding:8px;border-bottom:1px solid var(--line);text-align:left;font-weight:700}
        .bill-box td{padding:8px;border-bottom:1px solid var(--line);font-size:13px}
        .data-grid{margin-top:12px; border:1px solid var(--line); border-radius:6px; overflow:hidden}
        .grid-top{overflow:auto; max-height:420px}
        table.grid-table{width:100%; border-collapse:separate; border-spacing:0; min-width:1200px}
        table.grid-table thead th{position:sticky; top:0; background:#f8fbff; padding:8px; font-weight:700; border-bottom:1px solid var(--line); text-align:left}
        .filter-row input{ width:100%; height:28px; padding:4px 6px; border:1px solid var(--filter-border); background:var(--filter-bg); border-radius:4px; box-sizing:border-box; }
        .grid-body td{padding:6px 8px; border-bottom:1px solid var(--line); vertical-align:top}
        .filter-strip { background: linear-gradient(#dff6ff, #dff6ff); padding:6px; box-sizing:border-box }
        .filter-strip td{ padding:6px; }
        .grid-footer{display:flex; align-items:center; justify-content:space-between; padding:8px 10px; background:#fbfdff; border-top:1px solid var(--line); color:var(--muted); font-size:13px}
        .pager .pg-btn{display:inline-flex; width:28px; height:24px; border-radius:4px; align-items:center; justify-content:center; border:1px solid var(--line); background:white; cursor:pointer; margin-right:6px}
        .btn-small{padding:6px 8px;border-radius:4px;border:1px solid var(--line);background:white;cursor:pointer}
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
            <Typography color="text.primary" sx={{ fontSize: '12px' }}>Courier</Typography>
          </Breadcrumbs>
          <Typography sx={{ fontWeight: 500, fontSize: '16px', color: '#2b5ca7' }}>
            Warehouse / Courier
          </Typography>
        </Box>
      </Box>

      <div className="wrap">
        <div className="topbar">
          <div className="tb-left">
            <div className="back" onClick={() => navigate('/warehouse')}>◀</div>
            <div className="title">Warehouse / Courier</div>
          </div>
          <div className="tb-right">
            <div className="tb-action">📄 New</div><div className="tb-sep">/</div>
            <div className="tb-action">💾 Save</div><div className="tb-sep">/</div>
            <div className="tb-action">🔎 Search</div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="top-grid">
              <div>
                <div className="field-row"><label className="req">Entry No</label><input id="entryNo" type="text" placeholder="Auto" /></div>
                <div className="field-row"><label className="req">Type of Courier</label>
                  <div className="combo">
                    <input id="courierTypeText" type="text" defaultValue="- Supplier Inward -" />
                    <select id="courierType"><option>Supplier Inward</option><option>Supplier Outward</option></select>
                  </div>
                </div>
                <div className="field-row"><label className="req">Company</label>
                  <div className="combo">
                    <select id="companySelect"><option>Choose</option></select>
                    <select id="company2" style={{width:'110px'}}><option>Company</option></select>
                  </div>
                </div>
                <div className="field-row"><label className="req">Received On</label><input id="receivedOn" type="date" /></div>
                <div className="field-row"><label className="req">Received By</label>
                  <select id="receivedBy"><option>Select</option></select>
                </div>
                <div className="field-row"><label className="req">Supplier</label>
                  <div className="combo"><select id="supplierSel"><option>Select Supplier</option></select><select id="agentSel"><option>Agent</option></select></div>
                </div>
              </div>

              <div>
                <div className="field-row small-label"><label>No Of Bundle</label><input id="noBundles" type="number" min="0" /></div>
                <div className="field-row small-label"><label>No Of LR's</label><input id="noLr" type="number" min="0" /></div>
                <div className="field-row small-label"><label>No Of Invoice</label><input id="noInv" type="number" min="0" /></div>
                <div className="field-row"><label className="req">Courier Company</label>
                  <div className="combo">
                    <select id="courierCompany"><option>Select</option></select>
                    <input id="courierCompanyText" type="text" placeholder="Company" />
                  </div>
                </div>
                <div className="field-row small-label"><label>Copy Bills</label><input id="copyBills" type="text" /></div>
                <div className="field-row small-label"><label>Is Bill Copy</label><div className="check"><input id="isBillCopy" type="checkbox"/></div></div>
                <div className="field-row small-label"><label>Detail</label><input id="detail" type="text" /></div>
                <div className="field-row small-label"><label>Paid By</label><div className="combo"><input id="paidBy" type="text" /><select id="paidBySel"><option>—</option></select></div></div>
                <div className="field-row small-label"><label>Is Hold</label><div className="check"><input id="isHold" type="checkbox"/></div></div>
              </div>

              <div className="right-panel">
                <div className="field-row small-label"><label>POD Date</label><input id="podDate" type="date" /></div>
                <div className="field-row small-label"><label>POD No</label><input id="podNo" type="text" /></div>
                <div className="attachment-row">
                  <select id="attachType">
                    <option>Communication</option>
                    <option>Invoice</option>
                    <option>POD</option>
                  </select>
                  <button className="btn-upload" onClick={() => document.getElementById('fileInput').click()}>⬆ Upload File</button>
                  <button className="btn-cam">📷</button>
                </div>
                <div className="bill-box">
                  <table>
                    <thead><tr><th style={{width:'40%'}}>Bill No</th><th style={{width:'30%'}}>Amount</th><th style={{width:'20%'}}>Image Type</th><th style={{width:'10%'}}>Action</th></tr></thead>
                    <tbody>
                      {bills.map((bill, index) => (
                        <tr key={index}>
                          <td>{bill.no}</td>
                          <td>{Number(bill.amount || 0).toFixed(2)}</td>
                          <td>{bill.type}</td>
                          <td><button onClick={() => deleteBill(index)}>Delete</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="data-grid">
              <div className="grid-top">
                <table className="grid-table">
                  <thead>
                    <tr>
                      <th>Entry No</th><th>Type</th><th>Mode</th><th>Date</th><th>Company</th><th>Courier</th><th>Name</th>
                      <th>POD Number</th><th>EWB No</th><th>Description</th><th>Weight</th><th>Rate</th><th>Amount</th><th>Bundles</th>
                    </tr>
                    <tr className="filter-row filter-strip">
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                      <th><input className="filter-input" /></th>
                    </tr>
                  </thead>
                  <tbody className="grid-body">
                    {gridRows.map((row, index) => (
                      <tr key={index}>
                        <td><input defaultValue={row.entryNo} /></td>
                        <td><input defaultValue={row.type} /></td>
                        <td><input defaultValue={row.mode} /></td>
                        <td><input type="date" defaultValue={row.date} /></td>
                        <td><input defaultValue={row.company} /></td>
                        <td><input defaultValue={row.courier} /></td>
                        <td><input defaultValue={row.name} /></td>
                        <td><input defaultValue={row.pod} /></td>
                        <td><input defaultValue={row.ewb} /></td>
                        <td><input defaultValue={row.desc} /></td>
                        <td><input type="number" step="0.01" defaultValue={row.weight} /></td>
                        <td><input type="number" step="0.01" defaultValue={row.rate} /></td>
                        <td><input type="number" step="0.01" defaultValue={row.amount} /></td>
                        <td><input type="number" step="1" defaultValue={row.bundles} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid-footer">
                <div className="muted">Showing all {gridRows.length} rows • {bills.length} bill(s)</div>
                <div className="pager">
                  <button className="pg-btn">⏮</button>
                  <button className="pg-btn">◀</button>
                  <button className="pg-btn">▶</button>
                  <button className="pg-btn">⏭</button>
                  <button className="btn-small" onClick={() => addGridRow()}>＋ Add Row</button>
                  <button className="btn-small" onClick={clearGrid}>Clear</button>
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