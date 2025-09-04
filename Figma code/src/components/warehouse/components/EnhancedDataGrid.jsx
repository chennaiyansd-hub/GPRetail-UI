// DEPRECATED EnhancedDataGrid Component - Stub to prevent MUI X build errors
import { Box, Paper, Typography } from '@mui/material';

// DEPRECATED: EnhancedDataGrid Component - Minimal stub implementation
// This component was causing MUI X DataGrid build errors and has been replaced
export function EnhancedDataGrid({
  rows = [],
  columns = [],
  loading = false,
  error = null,
  ...otherProps
}) {
  console.log('⚠️ EnhancedDataGrid is deprecated. Use individual table implementations instead.');
  
  return (
    <Box sx={{ width: '100%', p: 4 }}>
      <Paper sx={{ 
        p: 4, 
        textAlign: 'center',
        borderRadius: 2,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
      }}>
        <Typography variant="h6" sx={{ mb: 2, color: 'warning.main' }}>
          DataGrid Component Deprecated
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          This component has been replaced to avoid MUI X DataGrid build errors.
          Individual warehouse components now use their own table implementations.
        </Typography>
        <Typography variant="caption">
          Data: {rows.length} rows, {columns.length} columns
        </Typography>
      </Paper>
    </Box>
  );
}

// Export the component as default as well for backwards compatibility
export default EnhancedDataGrid;