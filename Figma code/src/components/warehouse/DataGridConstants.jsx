// Constants for warehouse DataGrid implementations
export const PAGINATION_OPTIONS = [25, 50, 100];
export const DEFAULT_PAGE_SIZE = 25;

// Common column widths
export const COLUMN_WIDTHS = {
  id: 100,
  code: 120,
  name: 180,
  date: 120,
  status: 130,
  actions: 150,
  price: 120,
  quantity: 100,
  location: 150,
  weight: 100,
};

// Status color mappings
export const STATUS_COLORS = {
  // Courier/Shipping statuses
  'Booked': 'info',
  'In Transit': 'primary',
  'Out for Delivery': 'warning',
  'Delivered': 'success',
  'Failed Delivery': 'error',
  'Returned': 'error',
  
  // Transfer statuses
  'Draft': 'default',
  'Pending Approval': 'warning',
  'Approved': 'info',
  'Received': 'success',
  'Cancelled': 'error',
  
  // Audit statuses
  'Pending': 'default',
  'In Progress': 'warning',
  'Completed': 'success',
  'Variance Found': 'error',
  
  // Priority levels
  'High': 'error',
  'Medium': 'warning',
  'Low': 'success',
};

// Common export options
export const EXPORT_OPTIONS = {
  csv: {
    delimiter: ',',
    utf8WithBom: true,
  },
  excel: {
    includeHeaders: true,
    sheetName: 'Data Export',
  },
};

// Standard column configurations
export const BASE_COLUMNS = {
  id: {
    field: 'id',
    headerName: 'ID',
    width: COLUMN_WIDTHS.id,
    pinned: 'left',
  },
  code: {
    field: 'code',
    headerName: 'Code',
    width: COLUMN_WIDTHS.code,
    pinned: 'left',
  },
  date: {
    field: 'date',
    headerName: 'Date',
    width: COLUMN_WIDTHS.date,
    type: 'date',
  },
  status: {
    field: 'status',
    headerName: 'Status',
    width: COLUMN_WIDTHS.status,
  },
  price: {
    field: 'price',
    headerName: 'Price',
    width: COLUMN_WIDTHS.price,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
  },
  quantity: {
    field: 'quantity',
    headerName: 'Quantity',
    width: COLUMN_WIDTHS.quantity,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
  },
};

// Standard action handler templates
export const ACTION_HANDLERS = {
  view: (row, setSelectedItem, setShowDialog) => {
    setSelectedItem(row);
    setShowDialog(true);
  },
  edit: (row, setEditingItem, setShowEditDialog) => {
    setEditingItem(row);
    setShowEditDialog(true);
  },
  delete: (row) => {
    if (window.confirm(`Are you sure you want to delete ${row.id}?`)) {
      console.log('Deleting:', row);
      alert('Item deleted successfully!');
    }
  },
  print: (row) => {
    console.log('Printing:', row);
    alert(`Sending ${row.id} to printer...`);
  },
};