import { useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
  IconButton,
  Button,
  Stack,
  Tooltip,
  FormControl,
  Select,
  MenuItem
} from '@mui/material';
import {
  FilterAlt,
  ArrowUpward,
  ArrowDownward,
  Tune,
  Visibility,
  Edit,
  Print,
  Delete,
  FirstPage,
  LastPage,
  KeyboardArrowLeft,
  KeyboardArrowRight
} from '@mui/icons-material';
import { getStatusChip, getPriorityChip } from '../helpers/CRMHelpers.jsx';
import { tableConfig } from '../constants/CRMConstants.jsx';

export function LeadOrderTable({
  visibleColumns,
  filteredData,
  page,
  rowsPerPage,
  sortField,
  sortDirection,
  filterConditions,
  hoveredColumn,
  onColumnHover,
  onColumnLeave,
  onView,
  onEdit,
  onPrint,
  onDelete,
  onPageChange,
  onRowsPerPageChange,
  onFilterClick
}) {
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, filteredData.length);

  return (
    <Paper elevation={1} sx={{ 
      flex: 1, 
      display: 'flex', 
      flexDirection: 'column', 
      border: '1px solid #e0e0e0', 
      borderRadius: 2, 
      overflow: 'hidden' 
    }}>
      <TableContainer sx={{ flex: 1, overflow: 'auto', position: 'relative' }}>
        <Table stickyHeader size="small" sx={{ minWidth: '100%' }}>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell 
                  key={column.id} 
                  onMouseEnter={() => onColumnHover(column.id)}
                  onMouseLeave={() => onColumnLeave(null)}
                  sx={{ 
                    fontWeight: 600, 
                    fontSize: '0.75rem', 
                    bgcolor: '#f8f9fa', 
                    borderBottom: '1px solid #dee2e6', 
                    position: 'sticky', 
                    top: 0, 
                    py: 0.75, 
                    px: 1.5, 
                    width: column.width, 
                    minWidth: column.minWidth, 
                    maxWidth: column.width, 
                    zIndex: 10,
                    '&:hover': {
                      bgcolor: '#e9ecef'
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {column.label}
                    
                    {/* Show icons based on hover state and column properties */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {/* Sort indicator - always visible when active */}
                      {column.sortable && sortField === column.id && (
                        <Box sx={{ ml: 0.5 }}>
                          {sortDirection === 'asc' ? 
                            <ArrowUpward sx={{ fontSize: 12 }} /> : 
                            <ArrowDownward sx={{ fontSize: 12 }} />
                          }
                        </Box>
                      )}
                      
                      {/* Filter indicator - always visible when active */}
                      {filterConditions.some(f => f.column === column.id) && (
                        <FilterAlt sx={{ fontSize: 10, color: '#42a5f5' }} />
                      )}
                      
                      {/* Filter icon - show on hover if column is filterable */}
                      {column.filterable && hoveredColumn === column.id && !filterConditions.some(f => f.column === column.id) && (
                        <Tooltip title="Filter Column">
                          <IconButton
                            size="small"
                            sx={{ 
                              p: 0.25,
                              opacity: 0.7,
                              '&:hover': { opacity: 1 }
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onFilterClick(column.id);
                            }}
                          >
                            <Tune sx={{ fontSize: 12, color: '#666' }} />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData.slice(startIndex, endIndex).map((leadOrder) => (
              <TableRow key={leadOrder.id} hover sx={{ '&:hover': { bgcolor: 'rgba(66, 165, 245, 0.04)' }, height: 48 }}>
                {visibleColumns.map((column) => {
                  const value = leadOrder[column.id];
                  
                  if (column.id === 'leadStatus') {
                    return <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>{getStatusChip(value, 'lead')}</TableCell>;
                  } else if (column.id === 'priority') {
                    return <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>{getPriorityChip(value)}</TableCell>;
                  } else if (column.id === 'estimatedValue') {
                    return (
                      <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                        <Typography sx={{ fontWeight: 500, color: '#2e7d32', fontSize: '0.8125rem' }}>
                          ₹{Number(value).toLocaleString()}
                        </Typography>
                      </TableCell>
                    );
                  } else if (column.id === 'actions') {
                    return (
                      <TableCell key={column.id} sx={{ width: column.width, py: 1, px: 1.5 }}>
                        <Stack direction="row" spacing={0.5}>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Visibility />}
                            onClick={() => onView(leadOrder)}
                            sx={{
                              minWidth: 'auto',
                              px: 1,
                              py: 0.25,
                              fontSize: '0.6875rem',
                              borderColor: '#42a5f5',
                              color: '#42a5f5',
                              '&:hover': {
                                borderColor: '#2196f3',
                                bgcolor: 'rgba(66, 165, 245, 0.04)'
                              },
                              '& .MuiButton-startIcon': {
                                fontSize: 12,
                                marginRight: 0.5
                              }
                            }}
                          >
                            View
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Edit />}
                            onClick={() => onEdit(leadOrder)}
                            sx={{
                              minWidth: 'auto',
                              px: 1,
                              py: 0.25,
                              fontSize: '0.6875rem',
                              borderColor: '#ff9800',
                              color: '#ff9800',
                              '&:hover': {
                                borderColor: '#f57c00',
                                bgcolor: 'rgba(255, 152, 0, 0.04)'
                              },
                              '& .MuiButton-startIcon': {
                                fontSize: 12,
                                marginRight: 0.5
                              }
                            }}
                          >
                            Edit
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Print />}
                            onClick={() => onPrint(leadOrder)}
                            sx={{
                              minWidth: 'auto',
                              px: 1,
                              py: 0.25,
                              fontSize: '0.6875rem',
                              borderColor: '#4caf50',
                              color: '#4caf50',
                              '&:hover': {
                                borderColor: '#388e3c',
                                bgcolor: 'rgba(76, 175, 80, 0.04)'
                              },
                              '& .MuiButton-startIcon': {
                                fontSize: 12,
                                marginRight: 0.5
                              }
                            }}
                          >
                            Print
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Delete />}
                            onClick={() => onDelete(leadOrder)}
                            sx={{
                              minWidth: 'auto',
                              px: 1,
                              py: 0.25,
                              fontSize: '0.6875rem',
                              borderColor: '#f44336',
                              color: '#f44336',
                              '&:hover': {
                                borderColor: '#d32f2f',
                                bgcolor: 'rgba(244, 67, 54, 0.04)'
                              },
                              '& .MuiButton-startIcon': {
                                fontSize: 12,
                                marginRight: 0.5
                              }
                            }}
                          >
                            Delete
                          </Button>
                        </Stack>
                      </TableCell>
                    );
                  } else {
                    return (
                      <TableCell key={column.id} sx={{ fontSize: '0.8125rem', py: 1, px: 1.5, width: column.width, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {value}
                      </TableCell>
                    );
                  }
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer Pagination */}
      <Box sx={{ borderTop: '1px solid #e0e0e0', bgcolor: '#f8f9fa', p: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton onClick={() => onPageChange(1)} disabled={page === 1} size="small" sx={{ border: '1px solid #e0e0e0', bgcolor: 'white', width: 28, height: 28 }}>
            <FirstPage sx={{ fontSize: 14 }} />
          </IconButton>
          <IconButton onClick={() => onPageChange(Math.max(page - 1, 1))} disabled={page === 1} size="small" sx={{ border: '1px solid #e0e0e0', bgcolor: 'white', width: 28, height: 28 }}>
            <KeyboardArrowLeft sx={{ fontSize: 14 }} />
          </IconButton>
          <Box sx={{ mx: 1, px: 1.5, py: 0.5, border: '1px solid #e0e0e0', borderRadius: 1, bgcolor: 'white', minWidth: 140, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
              {startIndex + 1}-{endIndex} of {filteredData.length.toLocaleString()}
            </Typography>
          </Box>
          <IconButton onClick={() => onPageChange(Math.min(page + 1, totalPages))} disabled={page === totalPages} size="small" sx={{ border: '1px solid #e0e0e0', bgcolor: 'white', width: 28, height: 28 }}>
            <KeyboardArrowRight sx={{ fontSize: 14 }} />
          </IconButton>
          <IconButton onClick={() => onPageChange(totalPages)} disabled={page === totalPages} size="small" sx={{ border: '1px solid #e0e0e0', bgcolor: 'white', width: 28, height: 28 }}>
            <LastPage sx={{ fontSize: 14 }} />
          </IconButton>
        </Box>

        {/* Page Size Selector */}
        <Box sx={{ position: 'absolute', right: 16, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ fontSize: '0.75rem', color: '#666666', fontWeight: 500 }}>Page Size:</Typography>
          <FormControl size="small" sx={{ minWidth: 60 }}>
            <Select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(parseInt(e.target.value, 10))}
              sx={{ fontSize: '0.75rem', height: 24, backgroundColor: 'white', border: '1px solid #e0e0e0', borderRadius: 1, '& .MuiOutlinedInput-notchedOutline': { border: 'none' } }}
            >
              {tableConfig.defaultPageSizes.map(size => (
                <MenuItem key={size} value={size} sx={{ fontSize: '0.75rem', minHeight: 24, py: 0.5 }}>{size}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
    </Paper>
  );
}