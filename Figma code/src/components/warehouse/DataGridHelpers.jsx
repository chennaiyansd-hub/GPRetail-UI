// Common DataGrid utilities and helpers for warehouse modules
import { 
  IconButton, 
  Tooltip, 
  Stack, 
  Typography, 
  Box, 
  Button, 
  Chip 
} from '@mui/material';
import {
  Visibility,
  Edit,
  Delete,
  Print,
  LocationOn,
  MoreVert,
  Settings,
  Analytics,
  FilterAlt,
  Refresh
} from '@mui/icons-material';

// Removed MUI X DataGrid imports to fix build errors
// Using regular MUI components instead

// Standard action buttons for DataGrid rows
export const createActionButtons = (handlers) => (params) => (
  <Stack direction="row" spacing={0.5}>
    {handlers.onView && (
      <Tooltip title="View">
        <IconButton 
          size="small" 
          color="primary"
          onClick={() => handlers.onView(params.row)}
        >
          <Visibility sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {handlers.onEdit && (
      <Tooltip title="Edit">
        <IconButton 
          size="small" 
          color="primary"
          onClick={() => handlers.onEdit(params.row)}
        >
          <Edit sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {handlers.onDelete && (
      <Tooltip title="Delete">
        <IconButton 
          size="small" 
          color="error"
          onClick={() => handlers.onDelete(params.row)}
        >
          <Delete sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {handlers.onPrint && (
      <Tooltip title="Print">
        <IconButton 
          size="small" 
          color="primary"
          onClick={() => handlers.onPrint(params.row)}
        >
          <Print sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    {handlers.onTrack && (
      <Tooltip title="Track">
        <IconButton 
          size="small" 
          color="info"
          onClick={() => handlers.onTrack(params.row)}
        >
          <LocationOn sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    )}
    <Tooltip title="More Actions">
      <IconButton 
        size="small"
        onClick={() => handlers.onMore?.(params.row)}
      >
        <MoreVert sx={{ fontSize: 16 }} />
      </IconButton>
    </Tooltip>
  </Stack>
);

// Standard action column configuration
export const createActionColumn = (handlers, width = 150) => ({
  field: 'actions',
  headerName: 'Actions',
  width,
  sortable: false,
  filterable: false,
  pinned: 'right',
  renderCell: createActionButtons(handlers),
});

// Custom toolbar for warehouse tables (using regular MUI components)
export const createCustomToolbar = (additionalButtons = []) => () => (
  <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
    <Stack direction="row" spacing={2} alignItems="center">
      <Button
        startIcon={<FilterAlt />}
        size="small"
        variant="outlined"
      >
        Filter
      </Button>
      <Button
        startIcon={<Settings />}
        size="small"
        variant="outlined"
      >
        Columns
      </Button>
      <Button
        startIcon={<Analytics />}
        size="small"
        variant="outlined"
      >
        Export
      </Button>
      <Box sx={{ flexGrow: 1 }} />
      {additionalButtons.map((button, index) => (
        <Button
          key={index}
          startIcon={button.icon}
          size="small"
          onClick={button.onClick}
          variant={button.variant || 'text'}
        >
          {button.label}
        </Button>
      ))}
    </Stack>
  </Box>
);

// Enhanced toolbar with common warehouse actions
export const WarehouseToolbar = ({ onRefresh, onFilter, onSettings, totalCount }) => (
  <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
    <Stack direction="row" spacing={2} alignItems="center">
      <Button
        startIcon={<FilterAlt />}
        onClick={onFilter}
        size="small"
        variant="outlined"
      >
        Advanced Filters
      </Button>
      <Button
        startIcon={<Refresh />}
        onClick={onRefresh}
        size="small"
        variant="outlined"
      >
        Refresh Data
      </Button>
      <Button
        startIcon={<Settings />}
        onClick={onSettings}
        size="small"
        variant="outlined"
      >
        Settings
      </Button>
      <Box sx={{ flexGrow: 1 }} />
      <Typography variant="body2" color="text.secondary">
        {totalCount} total entries
      </Typography>
    </Stack>
  </Box>
);

// Standard Table configuration (replaced DataGrid with regular Table)
export const getStandardTableConfig = () => ({
  paginationModel: { page: 0, pageSize: 25 },
  pageSizeOptions: [25, 50, 100],
  checkboxSelection: true,
  sx: {
    height: 600,
    '& .MuiTableCell-head': {
      backgroundColor: '#f5f5f5',
      fontSize: '0.875rem',
      fontWeight: 600,
    },
    '& .MuiTableCell-body': {
      fontSize: '0.875rem',
    },
    '& .MuiTableRow-root:hover': {
      backgroundColor: '#f8f9fa',
    },
  },
});

// Status chip renderer helper
export const renderStatusChip = (status, getStatusColor) => (
  <Chip
    label={status}
    color={getStatusColor(status)}
    size="small"
  />
);

// Standard formatted cell renderers
export const formatCurrency = (value) => `₹${parseFloat(value).toLocaleString()}`;
export const formatDate = (value) => new Date(value).toLocaleDateString();
export const formatWeight = (value) => `${value} kg`;

// Helper for creating text cells with formatting
export const createFormattedCell = (formatter) => (params) => (
  <Typography variant="body2" sx={{ fontWeight: 500 }}>
    {formatter(params.value)}
  </Typography>
);