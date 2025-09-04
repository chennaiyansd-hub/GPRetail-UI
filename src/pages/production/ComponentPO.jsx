import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, IconButton, Typography, Breadcrumbs, Link } from '@mui/material';
import { ArrowBack, Home } from '@mui/icons-material';

const masters = {
  companies: [{ id: 1, name: 'Alpha Textiles' }, { id: 2, name: 'Beta Fabrics' }],
  locations: [{ id: 1, name: 'Main Warehouse' }, { id: 2, name: 'Unit-2 Store' }],
  suppliers: [{ id: 11, name: 'Mohan Suppliers' }, { id: 12, name: 'Kavin Impex' }],
  users: [{ id: 101, name: 'Arun' }, { id: 102, name: 'Priya' }, { id: 103, name: 'Rahul' }],
  categories: [{ id: 1, name: 'Fabric' }, { id: 2, name: 'Accessories' }],
  components: {
    1: [{ id: 201, name: 'Cotton Poplin' }, { id: 202, name: 'Poly Viscose' }],
    2: [{ id: 301, name: 'Buttons' }, { id: 302, name: 'Zipper' }]
  },
  brands: [{ id: 1, name: 'Brand A' }, { id: 2, name: 'Brand B' }],
  colours: ['Red', 'Blue', 'Black', 'White', 'Beige', 'Navy']
};

export default function ComponentPO() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    document.getElementById('poDate').value = today;
    document.getElementById('dueDate').value = today;
    initMasters();
  }, []);

  const fillSelect = (sel, arr, { text = 'name', value = 'id' } = {}) => {
    sel.innerHTML = '<option value="">Select</option>' + arr.map(x => `<option value="${x[value] ?? x}">${x[text] ?? x}</option>`).join('');
  };

  const initMasters = () => {
    fillSelect(document.getElementById('company'), masters.companies);
    fillSelect(document.getElementById('deliveryLocation'), masters.locations);
    fillSelect(document.getElementById('supplier'), masters.suppliers);
    fillSelect(document.getElementById('preparedBy'), masters.users);
    fillSelect(document.getElementById('approvedBy'), masters.users);
    fillSelect(document.getElementById('componentCategory'), masters.categories);
    fillSelect(document.getElementById('supplierBrand'), masters.brands);
    fillSelect(document.getElementById('colour'), masters.colours);
    fillSelect(document.getElementById('deliveryTo'), masters.locations);
  };

  const fmt = n => (Number(n) || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const recalcTotals = (itemsList) => {
    const qty = itemsList.reduce((s, i) => s + (Number(i.qty) || 0), 0);
    const val = itemsList.reduce((s, i) => s + (Number(i.amount) || 0), 0);
    document.getElementById('totalQty').textContent = fmt(qty);
    document.getElementById('totalValue').textContent = fmt(val);
  };

  const renderTable = (itemsList) => {
    const tbody = document.querySelector('#itemsTable tbody');
    tbody.innerHTML = '';
    itemsList.forEach((row, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="col-sno">${idx + 1}</td>
        <td class="col-img"><span class="badge">No Img</span></td>
        <td>${row.categoryName || ''}</td>
        <td>${row.componentName || ''}</td>
        <td>${row.colour || ''}</td>
        <td>${row.width || ''}</td>
        <td>${row.design || ''}</td>
        <td class="col-qty">${fmt(row.qty)}</td>
        <td class="col-rate">${fmt(row.rate)}</td>
        <td class="col-amt"><strong>${fmt(row.amount)}</strong></td>
        <td><button class="btn btn-danger" data-del="${idx}">Delete</button></td>
      `;
      tbody.appendChild(tr);
    });
    recalcTotals(itemsList);
  };

  const addItem = () => {
    const categoryId = document.getElementById('componentCategory').value;
    const componentId = document.getElementById('component').value;
    const qty = Number(document.getElementById('qty').value || 0);
    const rate = Number(document.getElementById('rate').value || 0);
    
    if (!categoryId) return alert('Select Component Category');
    if (!componentId) return alert('Select Component');
    if (!(rate > 0)) return alert('Enter a valid Rate');

    const categoryName = (masters.categories.find(x => x.id == categoryId) || {}).name;
    const componentName = ((masters.components[categoryId] || []).find(x => x.id == componentId) || {}).name;

    const row = {
      categoryId, componentId, categoryName, componentName,
      colour: document.getElementById('colour').value,
      width: document.getElementById('width').value,
      design: document.getElementById('design').value,
      shade: document.getElementById('shade').value,
      qty, rate, amount: qty * rate
    };
    
    const newItems = [...items, row];
    setItems(newItems);
    ['qty', 'rate', 'width', 'design', 'shade'].forEach(id => document.getElementById(id).value = '');
    renderTable(newItems);
  };

  const deleteItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    renderTable(newItems);
  };

  useEffect(() => {
    const handleTableClick = (e) => {
      const i = e.target.getAttribute('data-del');
      if (i !== null) deleteItem(Number(i));
    };

    const handleCategoryChange = (e) => {
      const categoryItems = masters.components[e.target.value] || [];
      fillSelect(document.getElementById('component'), categoryItems);
    };

    const table = document.querySelector('#itemsTable');
    const categorySelect = document.getElementById('componentCategory');
    
    if (table) table.addEventListener('click', handleTableClick);
    if (categorySelect) categorySelect.addEventListener('change', handleCategoryChange);

    return () => {
      if (table) table.removeEventListener('click', handleTableClick);
      if (categorySelect) categorySelect.removeEventListener('change', handleCategoryChange);
    };
  }, [items]);

  return (
    <Box sx={{ fontFamily: 'Roboto, sans-serif' }}>
      <style>{`
        :root{
          --brand:#0074A6;
          --brand-2:#7b1f1f;
          --ink:#24313f;
          --muted:#6b7280;
          --panel:#ffffff;
          --page:#f5f7fb;
          --line:#e5e7eb;
          --focus:#1e88e5;
          --ok:#00bcd4;
          --danger:#ef4444;
          --radius:10px;
        }
        .app{max-width:1400px;margin:0 auto;padding:10px 12px 28px;}
        .app-header{display:flex;align-items:center;gap:10px;border-left:6px solid var(--brand);background:#e9f3f9; padding:10px 12px;border-radius:8px;position:sticky;top:0;z-index:5}
        .app-header h1{font-size:18px;margin:0;flex:1;}
        .toolbar{display:flex;gap:12px;flex-wrap:wrap}
        .tool{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:#fff;cursor:pointer}
        .tool:hover{box-shadow:0 1px 0 rgba(0,0,0,.06)}
        .card{background:var(--panel);border-radius:var(--radius); box-shadow:0 1px 2px rgba(0,0,0,.06);}
        .po-wrapper{display:grid;grid-template-columns:360px 1fr;gap:14px; padding:14px;border:1px solid var(--line); border-top:4px solid #1c9d6f; border-radius:var(--radius);}
        @media (max-width: 980px){.po-wrapper{grid-template-columns:1fr}}
        .left-col{border-right:1px dashed var(--line); padding-right:12px}
        @media (max-width:980px){.left-col{border-right:0;padding-right:0}}
        .field{display:grid; grid-template-columns: 1fr 1fr; gap:8px; margin-bottom:8px}
        .field.single{grid-template-columns: 1fr}
        .label{font-size:12px;color:#374151;margin-bottom:2px}
        .req::after{content:" *"; color:#e11d48; font-weight:600}
        input[type="text"], input[type="number"], input[type="date"], select, textarea{
          width:100%; box-sizing:border-box; padding:8px 10px; border:1px solid var(--line); border-radius:6px; background:#fff; outline:none; min-height:34px;
        }
        textarea{min-height:84px; resize:vertical}
        input:focus, select:focus, textarea:focus{border-color:var(--focus); box-shadow:0 0 0 3px rgba(30,136,229,.15)}
        .inline-2{display:grid; grid-template-columns: 1fr 1fr; gap:8px}
        .add-row{display:grid; grid-template-columns: 1fr 1fr 1fr 90px; gap:8px; align-items:end}
        .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;border-radius:8px;border:0;cursor:pointer;background:#fff}
        .btn-primary{background:var(--ok); color:#fff}
        .btn-danger{background:var(--danger); color:#fff}
        .btn-ghost{background:#fff;border:1px solid var(--line)}
        .right-col{padding-left:6px}
        .right-head{display:flex;align-items:center;gap:14px;border-bottom:1px solid var(--line);padding:4px 2px 8px;margin-bottom:10px}
        .delivery-title{font-size:22px;color:#8a1d1d;font-weight:600}
        .totals{margin-left:auto; display:flex; gap:24px; align-items:center; color:#8a1d1d; font-size:18px}
        .totals .v{font-weight:700; color:#000}
        table{width:100%; border-collapse:separate; border-spacing:0}
        thead th{position:sticky; top:0; background:#f8fafc; z-index:3;}
        th, td{border-bottom:1px solid var(--line); padding:8px 10px; text-align:left; font-size:13px}
        tbody tr:hover{background:#fbfdff}
        .col-sno{width:56px}
        .col-img{width:80px}
        .col-qty{width:90px}
        .col-rate{width:100px}
        .col-amt{width:120px}
        .badge{display:inline-block; padding:2px 6px; border-radius:999px; background:#eef2ff; font-size:12px}
        .is-disabled{background:#f3f4f6;color:#6b7280}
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
          onClick={() => navigate('/production')}
          sx={{ color: '#2b5ca7' }}
        >
          <ArrowBack />
        </IconButton>
        <Box>
          <Breadcrumbs sx={{ fontSize: '12px', mb: 0.5 }}>
            <Link 
              underline="hover" 
              color="inherit" 
              onClick={() => navigate('/production')}
              sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 0.5 }}
            >
              <Home sx={{ fontSize: 16 }} />
              Production
            </Link>
            <Typography color="text.primary" sx={{ fontSize: '12px' }}>Component Purchase Order</Typography>
          </Breadcrumbs>
          <Typography sx={{ fontWeight: 500, fontSize: '16px', color: '#2b5ca7' }}>
            Component Purchase Order
          </Typography>
        </Box>
      </Box>
      
      <div className="app">
        <div className="app-header card">
          <h1>Component Purchase Order</h1>
          <div className="toolbar">
            <button className="tool">New</button>
            <button className="tool">New Component</button>
            <button className="tool">Save</button>
            <button className="tool">Search</button>
          </div>
        </div>

        <section className="po-wrapper card">
          <div className="left-col">
            <div className="field">
              <div>
                <div className="label req">PO Number</div>
                <input id="poNumber" type="text" className="is-disabled" disabled placeholder="Auto" />
              </div>
              <div>
                <div className="label req">PO Date</div>
                <input id="poDate" type="date" />
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label">Booking No</div>
                <input id="bookingNo" type="text" />
              </div>
              <div>
                <div className="label">Booking Date</div>
                <input id="bookingDate" type="date" />
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label req">Company</div>
                <select id="company"></select>
              </div>
              <div>
                <div className="label req">Delivery Location</div>
                <select id="deliveryLocation"></select>
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label req">Supplier</div>
                <select id="supplier"></select>
              </div>
              <div>
                <div className="label">Due Date</div>
                <input id="dueDate" type="date" />
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label">Tolerance %</div>
                <input id="tolerance" type="number" defaultValue="5" min="0" step="0.01" />
              </div>
              <div>
                <div className="label">Freight</div>
                <input id="freight" type="text" placeholder="e.g., To Pay" />
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label">Mode</div>
                <select id="mode">
                  <option value="">Select</option>
                  <option>Road</option>
                  <option>Air</option>
                  <option>Rail</option>
                  <option>Sea</option>
                </select>
              </div>
              <div></div>
            </div>

            <div className="field">
              <div>
                <div className="label">Prepared By</div>
                <select id="preparedBy"></select>
              </div>
              <div>
                <div className="label">Approved By</div>
                <select id="approvedBy"></select>
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label req">Component Category</div>
                <select id="componentCategory"></select>
              </div>
              <div>
                <div className="label">Component</div>
                <select id="component"></select>
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label req">Supplier Brand</div>
                <select id="supplierBrand"></select>
              </div>
              <div className="inline-2">
                <div>
                  <div className="label">Design</div>
                  <input id="design" type="text" />
                </div>
                <div>
                  <div className="label">Shade</div>
                  <input id="shade" type="text" />
                </div>
              </div>
            </div>

            <div className="field">
              <div>
                <div className="label">Our Shade</div>
                <input id="ourShade" type="text" />
              </div>
              <div>
                <div className="label">Colour</div>
                <select id="colour"></select>
              </div>
            </div>

            <div className="add-row">
              <div>
                <div className="label">Width</div>
                <input id="width" type="text" placeholder="e.g., 54 in" />
              </div>
              <div>
                <div className="label">Qty</div>
                <input id="qty" type="number" min="0" step="0.01" />
              </div>
              <div>
                <div className="label req">Rate</div>
                <input id="rate" type="number" min="0" step="0.01" />
              </div>
              <button className="btn btn-primary" onClick={addItem}>Add</button>
            </div>

            <div className="field single">
              <div>
                <div className="label">Remarks</div>
                <textarea id="remarks"></textarea>
              </div>
            </div>
          </div>

          <div className="right-col">
            <div className="right-head">
              <div className="delivery-title">Delivery to</div>
              <select id="deliveryTo" style={{ minWidth: '260px' }}></select>
              <div className="totals">
                <div>Order Value <span className="v" id="totalValue">0.00</span></div>
                <div>Order Qty <span className="v" id="totalQty">0.00</span></div>
              </div>
            </div>

            <div className="card" style={{ padding: '8px' }}>
              <div style={{ overflow: 'auto', maxHeight: '480px' }}>
                <table id="itemsTable">
                  <thead>
                    <tr>
                      <th className="col-sno">S.No</th>
                      <th className="col-img">Image</th>
                      <th>Category</th>
                      <th>Name</th>
                      <th>Color</th>
                      <th>Width</th>
                      <th>Design</th>
                      <th className="col-qty">Qty</th>
                      <th className="col-rate">Rate</th>
                      <th className="col-amt">Amount</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody></tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Box>
  );
}