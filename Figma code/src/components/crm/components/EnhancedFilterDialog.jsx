import { useState } from 'react';
import {
  Paper,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Box,
  Stack,
  IconButton
} from '@mui/material';
import { Add, Close } from '@mui/icons-material';

export function EnhancedFilterDialog({ 
  open, 
  onClose, 
  filterConditions, 
  onFilterConditionsChange,
  filterableColumns,
  filterOperators,
  initialTableColumns,
  title = "Filter Data"
}) {
  const [newFilterColumn, setNewFilterColumn] = useState('');
  const [newFilterOperator, setNewFilterOperator] = useState('contains');
  const [newFilterValue, setNewFilterValue] = useState('');

  const handleAddFilter = () => {
    if (newFilterColumn && newFilterValue) {
      const newCondition = {
        id: Date.now(),
        column: newFilterColumn,
        operator: newFilterOperator,
        value: newFilterValue
      };
      onFilterConditionsChange([...filterConditions, newCondition]);
      setNewFilterColumn('');
      setNewFilterOperator('contains');
      setNewFilterValue('');
    }
  };

  const handleRemoveFilter = (filterId) => {
    onFilterConditionsChange(filterConditions.filter(f => f.id !== filterId));
  };

  const handleClearAllFilters = () => {
    onFilterConditionsChange([]);
    setNewFilterColumn('');
    setNewFilterOperator('contains');
    setNewFilterValue('');
  };

  if (!open) return null;

  return (
    <Paper 
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1300,
        bgcolor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      onClick={onClose}
    >
      <Paper
        sx={{
          width: '90%',
          maxWidth: 800,
          maxHeight: '80vh',
          overflow: 'auto',
          borderRadius: 3,
          p: 3
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Typography variant="h6" sx={{ 
          fontSize: '1.25rem',
          fontWeight: 600,
          color: '#1a1a1a',
          pb: 1,
          borderBottom: '1px solid #e0e0e0',
          mb: 3
        }}>
          {title}
        </Typography>
        
        {/* Active Filters */}
        {filterConditions.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
              Active Filters
            </Typography>
            <Stack spacing={1}>
              {filterConditions.map((condition) => (
                <Box key={condition.id} sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  p: 2,
                  bgcolor: '#f8f9fa',
                  borderRadius: 2,
                  border: '1px solid #e0e0e0'
                }}>
                  <Typography variant="body2" sx={{ minWidth: 120 }}>
                    {initialTableColumns.find(col => col.id === condition.column)?.label}
                  </Typography>
                  <Typography variant="body2" sx={{ minWidth: 80, color: '#666' }}>
                    {filterOperators.find(op => op.value === condition.operator)?.label}
                  </Typography>
                  <Typography variant="body2" sx={{ flex: 1 }}>
                    "{condition.value}"
                  </Typography>
                  <IconButton 
                    size="small" 
                    onClick={() => handleRemoveFilter(condition.id)}
                    sx={{ color: '#f44336' }}
                  >
                    <Close sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        {/* Add New Filter */}
        <Box sx={{ 
          p: 3,
          border: '2px solid #e0e0e0',
          borderRadius: 3,
          bgcolor: '#fafafa'
        }}>
          <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
            Add New Filter
          </Typography>
          
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="small">
                <InputLabel>Columns</InputLabel>
                <Select
                  value={newFilterColumn}
                  label="Columns"
                  onChange={(e) => setNewFilterColumn(e.target.value)}
                  sx={{ 
                    bgcolor: 'white',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#42a5f5',
                      borderWidth: 2
                    }
                  }}
                >
                  {filterableColumns.map((column) => (
                    <MenuItem key={column.id} value={column.id}>
                      {column.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Operator</InputLabel>
                <Select
                  value={newFilterOperator}
                  label="Operator"
                  onChange={(e) => setNewFilterOperator(e.target.value)}
                  sx={{ 
                    bgcolor: 'white',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#42a5f5',
                      borderWidth: 2
                    }
                  }}
                >
                  {filterOperators.map((operator) => (
                    <MenuItem key={operator.value} value={operator.value}>
                      {operator.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                size="small"
                label="Value"
                value={newFilterValue}
                onChange={(e) => setNewFilterValue(e.target.value)}
                placeholder="Enter filter value..."
                sx={{ 
                  bgcolor: 'white',
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: '#42a5f5',
                      borderWidth: 2
                    }
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} md={1}>
              <Button
                variant="contained"
                onClick={handleAddFilter}
                disabled={!newFilterColumn || !newFilterValue}
                sx={{ 
                  bgcolor: '#42a5f5',
                  height: 40,
                  minWidth: 40,
                  p: 0
                }}
              >
                <Add />
              </Button>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mt: 3, display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
          <Button 
            onClick={onClose}
            variant="text"
            sx={{ 
              color: '#42a5f5',
              textTransform: 'none',
              fontSize: '0.875rem'
            }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleClearAllFilters}
            variant="text"
            sx={{ 
              color: '#f44336',
              textTransform: 'none',
              fontSize: '0.875rem'
            }}
          >
            Clear All
          </Button>
          <Button 
            onClick={onClose}
            variant="contained"
            sx={{ 
              bgcolor: '#42a5f5',
              textTransform: 'none',
              fontSize: '0.875rem',
              px: 3,
              borderRadius: 2
            }}
          >
            Apply Filters
          </Button>
        </Box>
      </Paper>
    </Paper>
  );
}