import { useState, useCallback } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  IconButton,
  Chip
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  LocalShipping as CourierIcon,
  TrendingUp as TrendingUpIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Speed as SpeedIcon
} from '@mui/icons-material';
import { CourierEntry } from './CourierEntry.jsx';

export function CourierDashboard({ themeSettings, onNavigationChange, onBack }) {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntryForm, setShowEntryForm] = useState(false);

  // Mock data for courier records
  const [courierRecords] = useState([
    {
      courierID: 'CR001',
      courierService: 'Blue Dart',
      trackingNo: 'BD12345678',
      destination: 'Mumbai',
      dispatchDate: '2024-01-15',
      status: 'in-transit',
      weight: '2.5kg'
    },
    {
      courierID: 'CR002',
      courierService: 'DTDC',
      trackingNo: 'DT87654321',
      destination: 'Delhi',
      dispatchDate: '2024-01-14',
      status: 'delivered',
      weight: '1.8kg'
    },
    {
      courierID: 'CR003',
      courierService: 'FedEx',
      trackingNo: 'FX11223344',
      destination: 'Bangalore',
      dispatchDate: '2024-01-13',
      status: 'pending',
      weight: '3.2kg'
    }
  ]);

  // Statistics data
  const stats = [
    {
      title: '28',
      subtitle: 'Pending Dispatch',
      icon: AssignmentIcon,
      color: '#ff9800',
      bgColor: 'rgba(255, 152, 0, 0.1)'
    },
    {
      title: '156',
      subtitle: 'Dispatched Today',
      icon: SpeedIcon,
      color: '#4caf50',
      bgColor: 'rgba(76, 175, 80, 0.1)'
    },
    {
      title: '₹1.2L',
      subtitle: 'Shipping Value',
      icon: TrendingUpIcon,
      color: '#2196f3',
      bgColor: 'rgba(33, 150, 243, 0.1)'
    },
    {
      title: '94%',
      subtitle: 'Delivery Rate',
      icon: CheckCircleIcon,
      color: '#9c27b0',
      bgColor: 'rgba(156, 39, 176, 0.1)'
    }
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleNewEntry = () => {
    setShowEntryForm(true);
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: ['Warehouse Menus', 'Courier', 'New Entry'],
        canGoBack: true,
        onBack: () => {
          setShowEntryForm(false);
          if (onNavigationChange) {
            onNavigationChange({
              breadcrumbs: ['Warehouse Menus', 'Courier'],
              canGoBack: true,
              onBack: onBack
            });
          }
        }
      });
    }
  };

  const handleBackToDashboard = () => {
    setShowEntryForm(false);
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: ['Warehouse Menus', 'Courier'],
        canGoBack: true,
        onBack: onBack
      });
    }
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      pending: { color: '#ff9800', bg: 'rgba(255, 152, 0, 0.1)', label: 'Pending' },
      'in-transit': { color: '#2196f3', bg: 'rgba(33, 150, 243, 0.1)', label: 'In Transit' },
      delivered: { color: '#4caf50', bg: 'rgba(76, 175, 80, 0.1)', label: 'Delivered' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <Chip
        label={config.label}
        size="small"
        sx={{
          backgroundColor: config.bg,
          color: config.color,
          fontWeight: 500,
          fontSize: '0.75rem',
          height: 24
        }}
      />
    );
  };

  const filteredRecords = courierRecords.filter(record =>
    record.courierID.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.courierService.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // If showing entry form, render the CourierEntry component
  if (showEntryForm) {
    return (
      <CourierEntry 
        themeSettings={themeSettings}
        onNavigationChange={onNavigationChange}
        onBack={handleBackToDashboard}
      />
    );
  }

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f8f9fa'
    }}>
      {/* Header Section */}
      <Paper elevation={0} sx={{ 
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        px: 3,
        py: 2
      }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 600, 
              color: '#2c2c2c',
              fontSize: '1.5rem',
              mb: 0.5
            }}>
              Courier Management System
            </Typography>
            <Typography variant="body2" sx={{ 
              color: '#666666',
              fontSize: '0.875rem'
            }}>
              Manage courier dispatch and tracking operations
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleNewEntry}
            sx={{
              backgroundColor: '#2c2c2c',
              color: '#ffffff',
              fontWeight: 500,
              px: 3,
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#1a1a1a'
              }
            }}
          >
            New Entry
          </Button>
        </Box>
      </Paper>

      {/* Statistics Cards */}
      <Box sx={{ p: 3, pb: 2 }}>
        <Grid container spacing={3}>
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ 
                  height: '100%',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #f0f0f0',
                  borderRadius: 2
                }}>
                  <CardContent sx={{ p: 2.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: stat.bgColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <IconComponent sx={{ fontSize: 24, color: stat.color }} />
                      </Box>
                      <Box>
                        <Typography variant="h4" sx={{ 
                          fontWeight: 700,
                          color: '#2c2c2c',
                          fontSize: '2rem',
                          lineHeight: 1,
                          mb: 0.5
                        }}>
                          {stat.title}
                        </Typography>
                        <Typography variant="body2" sx={{ 
                          color: '#666666',
                          fontSize: '0.875rem',
                          fontWeight: 500
                        }}>
                          {stat.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Main Content */}
      <Box sx={{ flex: 1, px: 3, pb: 3 }}>
        <Paper sx={{ 
          height: '100%',
          backgroundColor: '#ffffff',
          borderRadius: 2,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          border: '1px solid #f0f0f0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Tabs */}
          <Box sx={{ borderBottom: '1px solid #e0e0e0' }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              sx={{
                px: 2,
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  color: '#666666',
                  '&.Mui-selected': {
                    color: '#2c2c2c',
                    fontWeight: 600
                  }
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: '#42a5f5'
                }
              }}
            >
              <Tab label="Courier Dispatch" />
              <Tab label="Tracking" />
              <Tab label="Reports" />
            </Tabs>
          </Box>

          {/* Content Area */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Records Section Header */}
            <Box sx={{ p: 2, pb: 1 }}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                mb: 2
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CourierIcon sx={{ fontSize: 20, color: '#666666' }} />
                  <Typography variant="h6" sx={{ 
                    fontWeight: 600,
                    color: '#2c2c2c',
                    fontSize: '1rem'
                  }}>
                    Courier Records
                  </Typography>
                </Box>
              </Box>

              {/* Search Bar */}
              <TextField
                placeholder="Search courier records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size="small"
                sx={{ 
                  width: 300,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#f8f9fa'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ fontSize: 20, color: '#666666' }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchTerm && (
                    <InputAdornment position="end">
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          minWidth: 60,
                          height: 28,
                          fontSize: '0.75rem',
                          backgroundColor: '#42a5f5',
                          '&:hover': {
                            backgroundColor: '#2196f3'
                          }
                        }}
                      >
                        Search
                      </Button>
                    </InputAdornment>
                  )
                }}
              />
            </Box>

            {/* Records Table */}
            <Box sx={{ flex: 1, overflow: 'auto' }}>
              <TableContainer>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Courier ID
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Service Provider
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Tracking Number
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Destination
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Dispatch Date
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Status
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredRecords.map((record, index) => (
                      <TableRow 
                        key={record.courierID}
                        sx={{
                          '&:hover': {
                            backgroundColor: 'rgba(66, 165, 245, 0.04)'
                          }
                        }}
                      >
                        <TableCell>
                          <Typography sx={{ 
                            fontWeight: 600,
                            color: '#42a5f5',
                            fontSize: '0.875rem'
                          }}>
                            {record.courierID}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#2c2c2c' }}>
                            {record.courierService}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#2c2c2c' }}>
                            {record.trackingNo}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#2c2c2c' }}>
                            {record.destination}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#666666' }}>
                            {record.dispatchDate}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {getStatusChip(record.status)}
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <IconButton 
                              size="small"
                              sx={{ 
                                color: '#42a5f5',
                                '&:hover': { backgroundColor: 'rgba(66, 165, 245, 0.08)' }
                              }}
                            >
                              <VisibilityIcon fontSize="small" />
                            </IconButton>
                            <IconButton 
                              size="small"
                              sx={{ 
                                color: '#ff9800',
                                '&:hover': { backgroundColor: 'rgba(255, 152, 0, 0.08)' }
                              }}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}