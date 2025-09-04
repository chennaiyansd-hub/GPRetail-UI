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
  Chip,
  Avatar,
  Divider
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  LocalShipping as TransportIcon,
  TrendingUp as TrendingUpIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { TransportEntryPage } from './TransportEntryPage.jsx';

export function TransportDashboard({ themeSettings, onNavigationChange, onBack }) {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntryForm, setShowEntryForm] = useState(false);

  // Mock data for transport records
  const [transportRecords] = useState([
    {
      issueId: 'TI001',
      transportMode: 'Road',
      vehicleVessel: 'TN-01-AB-1234',
      destination: 'Chennai',
      issueDate: '2024-01-15',
      status: 'pending',
      value: '₹45,000'
    },
    {
      issueId: 'TI002',
      transportMode: 'Rail',
      vehicleVessel: 'Train-12345',
      destination: 'Mumbai',
      issueDate: '2024-01-14',
      status: 'completed',
      value: '₹85,000'
    },
    {
      issueId: 'TI003',
      transportMode: 'Road',
      vehicleVessel: 'KA-05-XY-9876',
      destination: 'Bangalore',
      issueDate: '2024-01-13',
      status: 'completed',
      value: '₹32,000'
    },
    {
      issueId: 'TI004',
      transportMode: 'Air',
      vehicleVessel: 'AI-447',
      destination: 'Delhi',
      issueDate: '2024-01-12',
      status: 'pending',
      value: '₹125,000'
    }
  ]);

  // Statistics data
  const stats = [
    {
      title: '45',
      subtitle: 'Pending Issues',
      icon: AssignmentIcon,
      color: '#ff9800',
      bgColor: 'rgba(255, 152, 0, 0.1)'
    },
    {
      title: '123',
      subtitle: 'Completed Today',
      icon: CheckCircleIcon,
      color: '#4caf50',
      bgColor: 'rgba(76, 175, 80, 0.1)'
    },
    {
      title: '₹2.8L',
      subtitle: 'Total Value',
      icon: TrendingUpIcon,
      color: '#2196f3',
      bgColor: 'rgba(33, 150, 243, 0.1)'
    },
    {
      title: '98%',
      subtitle: 'Processing Rate',
      icon: TransportIcon,
      color: '#9c27b0',
      bgColor: 'rgba(156, 39, 176, 0.1)'
    }
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleNewEntry = () => {
    console.log('New Entry button clicked!'); // Debug logging
    setShowEntryForm(true);
    console.log('showEntryForm set to true'); // Debug logging
    
    // Update navigation to show we're in Transport Entry form
    if (onNavigationChange) {
      console.log('Updating navigation for New Entry'); // Debug logging
      onNavigationChange({
        breadcrumbs: ['Warehouse Menus', 'Transport', 'New Entry'],
        canGoBack: true,
        onBack: () => {
          console.log('Back button pressed from Transport Entry'); // Debug logging
          setShowEntryForm(false);
          // Reset back to Transport Dashboard
          if (onNavigationChange) {
            onNavigationChange({
              breadcrumbs: ['Warehouse Menus', 'Transport'],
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
    // Reset navigation back to Transport Dashboard
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: ['Warehouse Menus', 'Transport'],
        canGoBack: true,
        onBack: onBack
      });
    }
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      pending: { color: '#ff9800', bg: 'rgba(255, 152, 0, 0.1)', label: 'pending' },
      completed: { color: '#4caf50', bg: 'rgba(76, 175, 80, 0.1)', label: 'completed' }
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

  const filteredRecords = transportRecords.filter(record =>
    record.issueId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.transportMode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // If showing entry form, render the TransportEntryPage component
  if (showEntryForm) {
    console.log('Rendering TransportEntryPage because showEntryForm is:', showEntryForm); // Debug logging
    return (
      <TransportEntryPage 
        themeSettings={themeSettings}
        onNavigationChange={onNavigationChange}
        onBack={handleBackToDashboard}
      />
    );
  }
  
  console.log('Rendering TransportDashboard because showEntryForm is:', showEntryForm); // Debug logging

  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f8f9fa'
    }}>
      {/* Debug indicator */}
      <Box sx={{ 
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#ff5722',
        color: '#ffffff',
        px: 1,
        py: 0.5,
        fontSize: '0.75rem',
        zIndex: 9999
      }}>
        TRANSPORT DASHBOARD
      </Box>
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
              Transport Issue & Receipt Entry
            </Typography>
            <Typography variant="body2" sx={{ 
              color: '#666666',
              fontSize: '0.875rem'
            }}>
              Manage transport documentation and receipt processing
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
              <Tab label="Transport Issues" />
              <Tab label="Receipt Entry" />
              <Tab label="Documents" />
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
                  <AssignmentIcon sx={{ fontSize: 20, color: '#666666' }} />
                  <Typography variant="h6" sx={{ 
                    fontWeight: 600,
                    color: '#2c2c2c',
                    fontSize: '1rem'
                  }}>
                    Transport Issue Records
                  </Typography>
                </Box>
              </Box>

              {/* Search Bar */}
              <TextField
                placeholder="Search transport issues..."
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
                        Issue ID
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Transport Mode
                      </TableCell>
                      <TableCell sx={{ 
                        fontWeight: 600,
                        backgroundColor: '#f8f9fa',
                        color: '#2c2c2c',
                        fontSize: '0.875rem'
                      }}>
                        Vehicle/Vessel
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
                        Issue Date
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
                        key={record.issueId}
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
                            {record.issueId}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#2c2c2c' }}>
                            {record.transportMode}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#2c2c2c' }}>
                            {record.vehicleVessel}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#2c2c2c' }}>
                            {record.destination}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: '0.875rem', color: '#666666' }}>
                            {record.issueDate}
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
                  </tbody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}