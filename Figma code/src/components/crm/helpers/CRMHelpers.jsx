import { Chip } from '@mui/material';
import { statusColors } from '../constants/CRMConstants.jsx';

// Status chip helper functions
export const getStatusChip = (status, type = 'customer') => {
  const colors = statusColors[type] || statusColors.customer;
  const colorConfig = colors[status] || colors['Active'];
  
  return (
    <Chip
      label={status}
      size="small"
      variant="outlined"
      sx={{ 
        fontSize: '0.75rem',
        fontWeight: 500,
        minWidth: 70,
        bgcolor: colorConfig.bg,
        color: colorConfig.color,
        borderColor: colorConfig.border,
        '& .MuiChip-label': {
          px: 1
        }
      }}
    />
  );
};

export const getPriorityChip = (priority) => {
  const colors = statusColors.priority;
  const colorConfig = colors[priority] || colors['Medium'];
  
  return (
    <Chip
      label={priority}
      size="small"
      variant="outlined"
      sx={{ 
        fontSize: '0.75rem',
        fontWeight: 500,
        minWidth: 60,
        bgcolor: colorConfig.bg,
        color: colorConfig.color,
        borderColor: colorConfig.border,
        '& .MuiChip-label': {
          px: 1
        }
      }}
    />
  );
};

// Export functionality
export const exportToCSV = (data, columns, filename) => {
  const headers = columns.map(col => col.label).join(',');
  const rows = data.map(item => 
    columns.map(col => item[col.id] || '').join(',')
  ).join('\n');
  
  const csvContent = `data:text/csv;charset=utf-8,${headers}\n${rows}`;
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Filter helper functions
export const applyFilters = (data, searchTerm, filterConditions, searchFields = []) => {
  return data.filter(item => {
    // Apply search filter
    const matchesSearch = searchFields.some(field => 
      String(item[field] || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Apply advanced filters
    const matchesFilters = filterConditions.every(condition => {
      if (!condition.column || !condition.value) return true;
      
      const itemValue = String(item[condition.column] || '').toLowerCase();
      const filterValue = condition.value.toLowerCase();
      
      switch (condition.operator) {
        case 'contains':
          return itemValue.includes(filterValue);
        case 'equals':
          return itemValue === filterValue;
        case 'startsWith':
          return itemValue.startsWith(filterValue);
        case 'endsWith':
          return itemValue.endsWith(filterValue);
        case 'isEmpty':
          return itemValue === '';
        case 'isNotEmpty':
          return itemValue !== '';
        default:
          return itemValue.includes(filterValue);
      }
    });
    
    return matchesSearch && matchesFilters;
  });
};

// Sort helper function
export const applySorting = (data, sortField, sortDirection) => {
  if (!sortField) return data;
  
  return [...data].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    } else {
      return sortDirection === 'asc' 
        ? aValue - bValue
        : bValue - aValue;
    }
  });
};