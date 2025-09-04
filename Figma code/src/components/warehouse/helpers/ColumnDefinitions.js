import { Box, Chip, Typography, IconButton, Stack, Tooltip } from '@mui/material';
import { 
  Visibility, Edit, Delete, Print, LocationOn, Email, 
  LocalShipping, Receipt, ShoppingCart, CheckCircle, Cancel,
  Warning, Star, Archive, ContentCopy
} from '@mui/icons-material';
import { getStatusColor } from './StatusHelpers.js';

// Action Buttons Component for DataGrid
const ActionButtons = ({ 
  row, 
  onView, 
  onEdit, 
  onDelete, 
  onPrint, 
  onTrack, 
  onEmail,
  customActions = []
}) => (
  <Stack direction="row" spacing={0.5}>
    {onView && (
      <Tooltip title="View">
        <IconButton 
          size="small" 
          color="primary"
          onClick={(e) => {
            e.stopPropagation();
            onView(row);
          }}
        >
          <Visibility sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {onEdit && (
      <Tooltip title="Edit">
        <IconButton 
          size="small" 
          color="warning"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(row);
          }}
        >
          <Edit sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {onPrint && (
      <Tooltip title="Print">
        <IconButton 
          size="small" 
          color="secondary"
          onClick={(e) => {
            e.stopPropagation();
            onPrint(row);
          }}
        >
          <Print sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {onTrack && (
      <Tooltip title="Track">
        <IconButton 
          size="small" 
          color="info"
          onClick={(e) => {
            e.stopPropagation();
            onTrack(row);
          }}
        >
          <LocationOn sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {onEmail && (
      <Tooltip title="Email">
        <IconButton 
          size="small" 
          color="info"
          onClick={(e) => {
            e.stopPropagation();
            onEmail(row);
          }}
        >
          <Email sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {customActions.map((action, index) => (
      <Tooltip key={index} title={action.tooltip}>
        <IconButton 
          size="small" 
          color={action.color || 'default'}
          onClick={(e) => {
            e.stopPropagation();
            action.onClick(row);
          }}
        >
          {action.icon}
        </IconButton>
      </Tooltip>
    ))}
    {onDelete && (
      <Tooltip title="Delete">
        <IconButton 
          size="small" 
          color="error"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(row);
          }}
        >
          <Delete sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
  </Stack>
);

// Courier Entry Columns
export const getCourierColumns = (actionHandlers = {}) => [
  {
    field: 'entryNo',
    headerName: 'Entry No',
    width: 130,
    pinnable: true,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'bookingDate',
    headerName: 'Date',
    width: 120,
    type: 'date',
    valueGetter: (params) => new Date(params.value),
    renderCell: (params) => (
      <Typography variant="body2">
        {new Date(params.value).toLocaleDateString()}
      </Typography>
    ),
  },
  {
    field: 'courierService',
    headerName: 'Courier Service',
    width: 150,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <LocalShipping sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'trackingNumber',
    headerName: 'Tracking No',
    width: 150,
    renderCell: (params) => (
      <Typography variant="body2" color="primary.main" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'customerName',
    headerName: 'Customer',
    width: 180,
    renderCell: (params) => (
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {params.row.recipientName}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'destination',
    headerName: 'Destination',
    width: 120,
  },
  {
    field: 'weight',
    headerName: 'Weight',
    width: 100,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        {params.value} kg
      </Typography>
    ),
  },
  {
    field: 'courierCharges',
    headerName: 'Charges',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={getStatusColor(params.value, 'courier')}
        size="small"
      />
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 200,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <ActionButtons
        row={params.row}
        onView={actionHandlers.onView}
        onEdit={actionHandlers.onEdit}
        onPrint={actionHandlers.onPrint}
        onTrack={actionHandlers.onTrack}
        onDelete={actionHandlers.onDelete}
      />
    ),
  },
];

// Invoice Entry Columns
export const getInvoiceColumns = (actionHandlers = {}) => [
  {
    field: 'invoiceNo',
    headerName: 'Invoice No',
    width: 140,
    pinnable: true,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'date',
    headerName: 'Date',
    width: 120,
    type: 'date',
  },
  {
    field: 'customerName',
    headerName: 'Customer',
    width: 180,
    renderCell: (params) => (
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {params.row.customerEmail}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'dueDate',
    headerName: 'Due Date',
    width: 120,
    type: 'date',
  },
  {
    field: 'totalAmount',
    headerName: 'Amount',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'paidAmount',
    headerName: 'Paid',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'balanceAmount',
    headerName: 'Balance',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography
        variant="body2"
        color={parseFloat(params.value) > 0 ? 'error.main' : 'success.main'}
        sx={{ fontWeight: 500 }}
      >
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={getStatusColor(params.value, 'invoice')}
        size="small"
      />
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 200,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <ActionButtons
        row={params.row}
        onView={actionHandlers.onView}
        onEdit={actionHandlers.onEdit}
        onPrint={actionHandlers.onPrint}
        onEmail={actionHandlers.onEmail}
        onDelete={actionHandlers.onDelete}
      />
    ),
  },
];

// Direct Purchase Entry Columns
export const getPurchaseColumns = (actionHandlers = {}) => [
  {
    field: 'purchaseNo',
    headerName: 'Purchase No',
    width: 140,
    pinnable: true,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'date',
    headerName: 'Date',
    width: 120,
    type: 'date',
  },
  {
    field: 'supplierName',
    headerName: 'Supplier',
    width: 180,
    renderCell: (params) => (
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {params.row.supplierContact}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'expectedDate',
    headerName: 'Expected Date',
    width: 130,
    type: 'date',
  },
  {
    field: 'totalAmount',
    headerName: 'Amount',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'paidAmount',
    headerName: 'Paid',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'balanceAmount',
    headerName: 'Balance',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography
        variant="body2"
        color={parseFloat(params.value) > 0 ? 'error.main' : 'success.main'}
        sx={{ fontWeight: 500 }}
      >
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={getStatusColor(params.value, 'purchase')}
        size="small"
      />
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 200,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <ActionButtons
        row={params.row}
        onView={actionHandlers.onView}
        onEdit={actionHandlers.onEdit}
        onPrint={actionHandlers.onPrint}
        onEmail={actionHandlers.onEmail}
        onDelete={actionHandlers.onDelete}
      />
    ),
  },
];

// Transport Entry Columns
export const getTransportColumns = (actionHandlers = {}) => [
  {
    field: 'lrNumber',
    headerName: 'LR No',
    width: 130,
    pinnable: true,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'bookingDate',
    headerName: 'Date',
    width: 120,
    type: 'date',
    renderCell: (params) => (
      <Typography variant="body2">
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'transportName',
    headerName: 'Transport',
    width: 150,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <LocalShipping sx={{ color: 'primary.main', mr: 1, fontSize: 16 }} />
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'vehicleNumber',
    headerName: 'Vehicle No',
    width: 120,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'monospace' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'consignor',
    headerName: 'Consignor',
    width: 140,
    renderCell: (params) => (
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {params.row.consignorPhone}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'consignee',
    headerName: 'Consignee',
    width: 140,
    renderCell: (params) => (
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {params.value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {params.row.consigneePhone}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'from',
    headerName: 'From',
    width: 100,
  },
  {
    field: 'to',
    headerName: 'To',
    width: 100,
  },
  {
    field: 'packages',
    headerName: 'Packages',
    width: 90,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
  },
  {
    field: 'weight',
    headerName: 'Weight',
    width: 100,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        {params.value} kg
      </Typography>
    ),
  },
  {
    field: 'freight',
    headerName: 'Freight',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={getStatusColor(params.value, 'transport')}
        size="small"
      />
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 200,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <ActionButtons
        row={params.row}
        onView={actionHandlers.onView}
        onEdit={actionHandlers.onEdit}
        onPrint={actionHandlers.onPrint}
        onTrack={actionHandlers.onTrack}
        onDelete={actionHandlers.onDelete}
      />
    ),
  },
];

// Inventory Entry (GRN) Columns
export const getInventoryColumns = (actionHandlers = {}) => [
  {
    field: 'grnNo',
    headerName: 'GRN No',
    width: 130,
    pinnable: true,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'date',
    headerName: 'Date',
    width: 120,
    type: 'date',
  },
  {
    field: 'supplierName',
    headerName: 'Supplier',
    width: 180,
  },
  {
    field: 'poNo',
    headerName: 'PO No',
    width: 130,
  },
  {
    field: 'items',
    headerName: 'Items',
    width: 80,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
  },
  {
    field: 'totalQty',
    headerName: 'Total Qty',
    width: 100,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
  },
  {
    field: 'totalValue',
    headerName: 'Value',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>
        ₹{parseFloat(params.value).toLocaleString()}
      </Typography>
    ),
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={getStatusColor(params.value, 'general')}
        size="small"
      />
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 180,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <ActionButtons
        row={params.row}
        onView={actionHandlers.onView}
        onEdit={actionHandlers.onEdit}
        onPrint={actionHandlers.onPrint}
        onDelete={actionHandlers.onDelete}
      />
    ),
  },
];

// Stock Audit Columns
export const getStockAuditColumns = (actionHandlers = {}) => [
  {
    field: 'auditNo',
    headerName: 'Audit No',
    width: 130,
    pinnable: true,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'auditDate',
    headerName: 'Date',
    width: 120,
    type: 'date',
  },
  {
    field: 'location',
    headerName: 'Location',
    width: 150,
  },
  {
    field: 'category',
    headerName: 'Category',
    width: 120,
  },
  {
    field: 'itemsAudited',
    headerName: 'Items',
    width: 100,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
  },
  {
    field: 'discrepancies',
    headerName: 'Discrepancies',
    width: 120,
    type: 'number',
    align: 'right',
    headerAlign: 'right',
    renderCell: (params) => (
      <Typography 
        variant="body2" 
        sx={{ 
          fontWeight: 500,
          color: params.value > 0 ? 'error.main' : 'success.main'
        }}
      >
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={getStatusColor(params.value, 'general')}
        size="small"
      />
    ),
  },
  {
    field: 'auditedBy',
    headerName: 'Audited By',
    width: 150,
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 180,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <ActionButtons
        row={params.row}
        onView={actionHandlers.onView}
        onEdit={actionHandlers.onEdit}
        onPrint={actionHandlers.onPrint}
        onDelete={actionHandlers.onDelete}
      />
    ),
  },
];

// Generic columns creator
export const createGenericColumns = (fields, actionHandlers = {}) => {
  const columns = fields.map(field => ({
    field: field.key,
    headerName: field.label,
    width: field.width || 120,
    type: field.type || 'string',
    align: field.align || 'left',
    headerAlign: field.headerAlign || field.align || 'left',
    sortable: field.sortable !== false,
    filterable: field.filterable !== false,
    renderCell: field.renderCell,
    valueGetter: field.valueGetter,
  }));

  // Add actions column if handlers provided
  if (Object.keys(actionHandlers).length > 0) {
    columns.push({
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <ActionButtons
          row={params.row}
          {...actionHandlers}
        />
      ),
    });
  }

  return columns;
};