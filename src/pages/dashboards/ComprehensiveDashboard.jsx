import React, { useState, useEffect } from 'react';
import {
  Card as MuiCard,
  CardContent as MuiCardContent,
  IconButton,
  Avatar,
  Box,
  Typography,
  Button,
  Collapse,
} from '@mui/material';
import {
  AttachMoney,
  Warehouse,
  ShoppingCart,
  Handshake,
  Inventory2,
  Person,
  Group,
  Assignment,
  ExpandMore,
  ExpandLess,
  CalendarToday,
} from '@mui/icons-material';

// Mock Data
const todaySaleData = [
  { company: 'GPRetail Chennai', location: 'T.Nagar', count: 145, qty: '2,450', value: '₹3,45,000' },
  { company: 'GPRetail Madurai', location: 'Main Branch', count: 98, qty: '1,680', value: '₹2,15,000' },
  { company: 'GPRetail Coimbatore', location: 'RS Puram', count: 76, qty: '1,290', value: '₹1,85,000' },
  { company: 'GPRetail Salem', location: 'Junction', count: 54, qty: '890', value: '₹1,25,000' },
];

const warehouseStatusData = [
  { status: 'Invoice_Preparation', today: 45, total: 120 },
  { status: 'Barcode_Generating', today: 32, total: 85 },
  { status: 'Completed', today: 173, total: 250 },
];

const stockValueData = [
  { location: 'Chennai', stockValue: '₹1,25,45,000', saleValue: '₹98,76,000' },
  { location: 'Madurai', stockValue: '₹89,32,000', saleValue: '₹67,45,000' },
  { location: 'Coimbatore', stockValue: '₹76,89,000', saleValue: '₹54,32,000' },
];

const settlementData = [
  { location: 'Chennai', cash: '₹1,25,000', card: '₹1,85,000', upi: '₹96,000', credit: '₹45,000', return: '-₹8,000', discount: '-₹12,000' },
  { location: 'Madurai', cash: '₹98,000', card: '₹1,42,000', upi: '₹78,000', credit: '₹32,000', return: '-₹5,000', discount: '-₹8,000' },
];

const fastMovingData = [
  { name: 'Cotton Shirts', saleQty: 245, value: '₹4,85,000' },
  { name: 'Silk Sarees', saleQty: 189, value: '₹7,56,000' },
  { name: 'Denim Jeans', saleQty: 156, value: '₹3,12,000' },
];

const salesPersonData = [
  { name: 'Rajesh Kumar', saleQty: 89, value: '₹2,45,000' },
  { name: 'Priya Sharma', saleQty: 76, value: '₹1,98,000' },
  { name: 'Amit Singh', saleQty: 65, value: '₹1,76,000' },
];

const sectionEmployeesData = [
  { name: 'Sales Department', total: 25, leave: 3, expanded: false },
  { name: 'Warehouse', total: 18, leave: 2, expanded: false },
  { name: 'Accounts', total: 8, leave: 1, expanded: false },
  { name: 'HR', total: 5, leave: 0, expanded: false },
];

const employeesSummaryData = [
  { description: 'Birthday Today', count: 3 },
  { description: 'Marriage Anniversary', count: 2 },
  { description: 'New Joinings', count: 5 },
  { description: 'Resignations', count: 1 },
  { description: 'On Leave', count: 6 },
];

// Section Card Component
const SectionCard = ({ icon: Icon, title, amount, date, children, iconColor = '#1976d2' }) => (
  <MuiCard sx={{ height: '100%', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
    <MuiCardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Avatar sx={{ bgcolor: iconColor, width: 40, height: 40 }}>
          <Icon />
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            {title}
          </Typography>
          {amount && (
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
              {amount}
            </Typography>
          )}
          {date && (
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CalendarToday sx={{ fontSize: 12 }} />
              {date}
            </Typography>
          )}
        </Box>
      </Box>
      {children}
    </MuiCardContent>
  </MuiCard>
);

// Data Table Component
const DataTable = ({ columns, rows, expandable = false, onToggleExpand }) => (
  <Box sx={{ overflowX: 'auto' }}>
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
          {expandable && <th style={{ width: '40px', padding: '8px' }}></th>}
          {columns.map((col, idx) => (
            <th key={idx} style={{ 
              textAlign: col.align || 'left', 
              padding: '12px 8px', 
              fontWeight: 600,
              color: '#424242',
              fontSize: '14px'
            }}>
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
            {expandable && (
              <td style={{ padding: '8px', textAlign: 'center' }}>
                <IconButton size="small" onClick={() => onToggleExpand(idx)}>
                  {row.expanded ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </td>
            )}
            {columns.map((col, colIdx) => {
              const value = row[col.key];
              const isNegative = typeof value === 'string' && value.includes('-');
              
              return (
                <td key={colIdx} style={{ 
                  textAlign: col.align || 'left', 
                  padding: '12px 8px',
                  color: isNegative ? '#f44336' : '#424242',
                  fontSize: '14px'
                }}>
                  {value}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </Box>
);

export default function ComprehensiveDashboard() {
  const [sectionEmployees, setSectionEmployees] = useState(sectionEmployeesData);
  const currentDate = new Date().toLocaleDateString('en-GB');

  const handleToggleExpand = (index) => {
    setSectionEmployees(prev => 
      prev.map((item, idx) => 
        idx === index ? { ...item, expanded: !item.expanded } : item
      )
    );
  };

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', p: 3 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
          Business Dashboard
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Today Sale, Warehouse Status, Stock Value - {currentDate}
        </Typography>
      </Box>

      {/* Main Dashboard Grid */}
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' } }}>
        
        {/* Today Sale */}
        <SectionCard
          icon={AttachMoney}
          title="Today Sale"
          amount="₹5,76,176 (532)"
          date="Oct 25, 2021"
          iconColor="#4caf50"
        >
          <DataTable
            columns={[
              { key: 'company', label: 'Company' },
              { key: 'location', label: 'Location' },
              { key: 'count', label: 'Count', align: 'right' },
              { key: 'qty', label: 'Qty', align: 'right' },
              { key: 'value', label: 'Value', align: 'right' }
            ]}
            rows={todaySaleData}
          />
        </SectionCard>

        {/* Warehouse Status */}
        <SectionCard
          icon={Warehouse}
          title="Warehouse Status"
          amount="250"
          date={currentDate}
          iconColor="#ff9800"
        >
          <DataTable
            columns={[
              { key: 'status', label: 'Status' },
              { key: 'today', label: 'Today', align: 'right' },
              { key: 'total', label: 'Total', align: 'right' }
            ]}
            rows={warehouseStatusData}
          />
        </SectionCard>

        {/* Stock Value */}
        <SectionCard
          icon={ShoppingCart}
          title="Stock Value"
          amount="₹3,39,97,088.72"
          iconColor="#2196f3"
        >
          <DataTable
            columns={[
              { key: 'location', label: 'Location' },
              { key: 'stockValue', label: 'Stock Value', align: 'right' },
              { key: 'saleValue', label: 'Sale Value', align: 'right' }
            ]}
            rows={stockValueData}
          />
        </SectionCard>

        {/* Settlement Details */}
        <SectionCard
          icon={Handshake}
          title="Settlement"
          amount="₹5,75,976.00"
          date={currentDate}
          iconColor="#9c27b0"
        >
          <DataTable
            columns={[
              { key: 'location', label: 'Location' },
              { key: 'cash', label: 'Cash', align: 'right' },
              { key: 'card', label: 'Card', align: 'right' },
              { key: 'upi', label: 'UPI', align: 'right' },
              { key: 'credit', label: 'Credit', align: 'right' },
              { key: 'return', label: 'Return', align: 'right' },
              { key: 'discount', label: 'Discount', align: 'right' }
            ]}
            rows={settlementData}
          />
        </SectionCard>

        {/* Fast Moving Section */}
        <SectionCard
          icon={Inventory2}
          title="Fast Moving Section"
          iconColor="#795548"
        >
          <DataTable
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'saleQty', label: 'Sale Qty', align: 'right' },
              { key: 'value', label: 'Value', align: 'right' }
            ]}
            rows={fastMovingData}
          />
        </SectionCard>

        {/* Sales Person of the Day */}
        <SectionCard
          icon={Person}
          title="Sales Person of the Day"
          iconColor="#607d8b"
        >
          <DataTable
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'saleQty', label: 'Sale Qty', align: 'right' },
              { key: 'value', label: 'Value', align: 'right' }
            ]}
            rows={salesPersonData}
          />
        </SectionCard>

        {/* Section-wise Employees */}
        <SectionCard
          icon={Group}
          title="Section Wise Employees"
          iconColor="#3f51b5"
        >
          <DataTable
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'total', label: 'Total', align: 'right' },
              { key: 'leave', label: 'Leave', align: 'right' }
            ]}
            rows={sectionEmployees}
            expandable={true}
            onToggleExpand={handleToggleExpand}
          />
        </SectionCard>

        {/* Employees Summary */}
        <SectionCard
          icon={Assignment}
          title="Employees Summary"
          iconColor="#e91e63"
        >
          <DataTable
            columns={[
              { key: 'description', label: 'Description' },
              { key: 'count', label: 'Count', align: 'right' }
            ]}
            rows={employeesSummaryData}
          />
        </SectionCard>

      </Box>
    </Box>
  );
}