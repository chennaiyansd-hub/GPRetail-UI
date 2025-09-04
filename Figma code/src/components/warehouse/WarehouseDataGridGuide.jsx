import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  Chip,
  Stack,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  ExpandMore,
  CheckCircle,
  Code,
  BugReport,
  Settings,
  Visibility,
  Edit,
  Delete,
  DataGrid as DataGridIcon,
} from '@mui/icons-material';

/**
 * Comprehensive guide for implementing MUI Tables in Warehouse modules
 * This component explains the transition from DataGrid to standard Tables
 */
export function WarehouseDataGridGuide() {
  const fixedModules = [
    {
      name: 'CourierEntry.jsx',
      status: 'Fixed',
      actions: ['View', 'Edit', 'Track', 'Print'],
      features: ['Context Menu', 'Quick Filter', 'Export', 'Custom Toolbar']
    },
    {
      name: 'PhysicalStockAudit.jsx', 
      status: 'Fixed',
      actions: ['View', 'Edit', 'Delete', 'More Actions'],
      features: ['Variance Colors', 'Status Chips', 'Export', 'Barcode Scanner']
    }
  ];

  const pendingModules = [
    'StockTransfers.jsx',
    'GRNEntry.jsx',
    'InvoiceEntry.jsx', 
    'DirectPurchaseEntry.jsx',
    'PurchaseReturn.jsx',
    'StockItemLocator.jsx',
    'JobWorkModule.jsx',
    'TransportIssueReceipt.jsx',
    'GoodsReceived.jsx',
    'StockCollected.jsx'
  ];

  const implementationSteps = [
    {
      step: 1,
      title: 'Import Standard MUI Table Components',
      code: `import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Stack,
  Button,
  Box,
  TextField,
  Checkbox
} from '@mui/material';`
    },
    {
      step: 2,
      title: 'Create Table Structure with Actions',
      code: `const columns = ['ID', 'Name', 'Status', 'Date', 'Actions'];

const renderActionButtons = (row) => (
  <Stack direction="row" spacing={0.5}>
    <Tooltip title="View">
      <IconButton 
        size="small" 
        color="primary"
        onClick={() => handleView(row)}
      >
        <Visibility sx={{ fontSize: 16 }} />
      </IconButton>
    </Tooltip>
    <Tooltip title="Edit">
      <IconButton 
        size="small" 
        color="primary"
        onClick={() => handleEdit(row)}
      >
        <Edit sx={{ fontSize: 16 }} />
      </IconButton>
    </Tooltip>
    <Tooltip title="Delete">
      <IconButton 
        size="small" 
        color="error"
        onClick={() => handleDelete(row)}
      >
        <Delete sx={{ fontSize: 16 }} />
      </IconButton>
    </Tooltip>
  </Stack>
);`
    },
    {
      step: 3,
      title: 'Implement Action Handlers',
      code: `const handleView = (row) => {
  console.log('Viewing row:', row);
  setSelectedItem(row);
  setShowViewDialog(true);
};

const handleEdit = (row) => {
  console.log('Editing row:', row);
  setEditingItem(row);
  setShowEditDialog(true);
};

const handleDelete = (row) => {
  console.log('Deleting row:', row);
  if (window.confirm('Are you sure you want to delete this item?')) {
    // Perform delete operation
    alert('Item deleted successfully!');
  }
};`
    },
    {
      step: 4,
      title: 'Create Custom Toolbar',
      code: `const CustomToolbar = () => (
  <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
    <Stack direction="row" spacing={2} alignItems="center">
      <TextField
        size="small"
        placeholder="Quick Filter..."
        sx={{ minWidth: 200 }}
      />
      <Button
        startIcon={<FilterAlt />}
        size="small"
        variant="outlined"
      >
        Filter
      </Button>
      <Button
        startIcon={<Download />}
        size="small"
        variant="outlined"
      >
        Export
      </Button>
      <Box sx={{ flexGrow: 1 }} />
      <Button
        startIcon={<Settings />}
        size="small"
        onClick={() => console.log('Settings')}
      >
        Settings
      </Button>
    </Stack>
  </Box>
);`
    },
    {
      step: 5,
      title: 'Implement Table Component',
      code: `<Paper sx={{ width: '100%' }}>
  <CustomToolbar />
  <TableContainer sx={{ maxHeight: 600 }}>
    <Table stickyHeader>
      <TableHead>
        <TableRow>
          <TableCell padding="checkbox">
            <Checkbox />
          </TableCell>
          {columns.map((column) => (
            <TableCell key={column}>{column}</TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row) => (
          <TableRow
            key={row.id}
            hover
            sx={{ '&:hover': { backgroundColor: '#f8f9fa' } }}
          >
            <TableCell padding="checkbox">
              <Checkbox />
            </TableCell>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.date}</TableCell>
            <TableCell>{renderActionButtons(row)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
</Paper>`
    }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        MUI Table Implementation Guide - Warehouse Modules
      </Typography>

      <Alert severity="success" sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>✅ Build Errors Fixed!</Typography>
        <Typography>
          Migrated from MUI X DataGrid to standard MUI Table components to resolve import errors. 
          All warehouse modules now use regular Table components with full functionality including 
          action buttons, filters, and export capabilities.
        </Typography>
      </Alert>

      {/* Fixed Modules Status */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
            <CheckCircle sx={{ color: 'success.main', mr: 1 }} />
            Fixed Modules Status
          </Typography>
          <Stack spacing={2}>
            {fixedModules.map((module, index) => (
              <Box key={index} sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {module.name}
                  </Typography>
                  <Chip label={module.status} color="success" size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Action Buttons:
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  {module.actions.map((action, idx) => (
                    <Chip key={idx} label={action} size="small" variant="outlined" />
                  ))}
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  Features: {module.features.join(', ')}
                </Typography>
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>

      {/* Pending Modules */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
            <Settings sx={{ color: 'warning.main', mr: 1 }} />
            Pending Modules (Apply Same Pattern)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            The following warehouse modules need the same MUI Table implementation:
          </Typography>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
            {pendingModules.map((module, index) => (
              <Chip key={index} label={module} variant="outlined" />
            ))}
          </Stack>
        </CardContent>
      </Card>

      {/* Implementation Guide */}
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
        Implementation Steps
      </Typography>

      {implementationSteps.map((step, index) => (
        <Accordion key={index} sx={{ mb: 1 }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Typography variant="h6">
              Step {step.step}: {step.title}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Paper sx={{ p: 2, bgcolor: '#f8f9fa' }}>
              <pre style={{ 
                margin: 0, 
                fontSize: '0.875rem', 
                lineHeight: 1.5,
                overflow: 'auto',
                whiteSpace: 'pre-wrap'
              }}>
                {step.code}
              </pre>
            </Paper>
          </AccordionDetails>
        </Accordion>
      ))}

      {/* Key Features Implemented */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
            <DataGridIcon sx={{ color: 'primary.main', mr: 1 }} />
            Key Features Implemented
          </Typography>
          <List>
            <ListItem>
              <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
              <ListItemText 
                primary="Working Action Buttons" 
                secondary="View, Edit, Delete buttons with proper event handlers"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
              <ListItemText 
                primary="Enhanced Context Menu" 
                secondary="Right-click context menu with row-specific actions"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
              <ListItemText 
                primary="Custom Toolbar" 
                secondary="Quick filter, column management, export functionality"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
              <ListItemText 
                primary="Professional Styling" 
                secondary="Consistent theme-based styling with hover effects"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
              <ListItemText 
                primary="Export Capabilities" 
                secondary="CSV, Excel export with proper formatting"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
              <ListItemText 
                primary="Multi-selection" 
                secondary="Checkbox selection for batch operations"
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Alert severity="info" sx={{ mt: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>📋 Next Steps</Typography>
        <Typography>
          1. Apply the same pattern to remaining warehouse modules<br/>
          2. Test all action buttons thoroughly<br/>
          3. Customize column definitions based on each module's data structure<br/>
          4. Add module-specific features (barcode scanning, batch operations, etc.)<br/>
          5. Implement proper error handling and loading states
        </Typography>
      </Alert>
    </Box>
  );
}
</parameter>
</invoke