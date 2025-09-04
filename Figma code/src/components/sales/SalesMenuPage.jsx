import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Button,
  Avatar,
  Chip,
  useTheme,
  alpha,
} from '@mui/material';
import {
  LocalShipping as DeliveryChallanIcon,
  PointOfSale as POSIcon,
  KeyboardReturn as ReturnIcon,
  Receipt as InvoiceIcon,
  Business as DealerIcon,
  AccountBalance as SettlementIcon,
  Inventory2 as DeliveryIcon,
  Search as LocatorIcon,
  AccountBalanceWallet as CashOpenIcon,
  MonetizationOn as CashCloseIcon,
  Badge as StickerIcon,
  Campaign as PromotionIcon,
  Email as InboxIcon,
  Assessment as ReportsIcon,
  TrendingUp as SalesIcon,
  ArrowForward as ArrowIcon,
} from '@mui/icons-material';

// Import the Figma asset
import exampleImage from 'figma:asset/75d4a813ef02e8940ba3c76bc61c98fe730c8ce1.png';

// Sales modules data matching the image exactly
const salesModules = [
  {
    id: 'delivery-challan',
    title: 'Delivery Challan',
    icon: DeliveryChallanIcon,
    color: '#1976d2', // Blue
    row: 1,
    col: 1,
  },
  {
    id: 'pos-sales',
    title: 'POS Sales',
    icon: POSIcon,
    color: '#f57c00', // Orange
    row: 1,
    col: 2,
  },
  {
    id: 'pos-sales-return',
    title: 'POS Sales Return',
    icon: ReturnIcon,
    color: '#388e3c', // Green
    row: 1,
    col: 3,
  },
  {
    id: 'dealer-sales-invoice',
    title: 'Dealer Sales Invoice',
    icon: InvoiceIcon,
    color: '#d32f2f', // Pink/Red
    row: 1,
    col: 4,
  },
  {
    id: 'dealer-invoice-return',
    title: 'Dealer Invoice Return',
    icon: ReturnIcon,
    color: '#00acc1', // Cyan
    row: 1,
    col: 5,
  },
  {
    id: 'settlement',
    title: 'Settlement',
    icon: SettlementIcon,
    color: '#1976d2', // Blue
    row: 2,
    col: 1,
  },
  {
    id: 'delivery',
    title: 'Delivery',
    icon: DeliveryIcon,
    color: '#00acc1', // Cyan
    row: 2,
    col: 2,
  },
  {
    id: 'stock-item-locator',
    title: 'Stock Item Locator',
    icon: LocatorIcon,
    color: '#00695c', // Teal
    row: 2,
    col: 3,
  },
  {
    id: 'cash-opening',
    title: 'Cash Opening',
    icon: CashOpenIcon,
    color: '#7b1fa2', // Purple
    row: 2,
    col: 4,
  },
  {
    id: 'cash-closing',
    title: 'Cash Closing',
    icon: CashCloseIcon,
    color: '#f57c00', // Orange
    row: 2,
    col: 5,
  },
  {
    id: 'employee-sticker',
    title: 'Employee Sticker',
    icon: StickerIcon,
    color: '#388e3c', // Green
    row: 3,
    col: 1,
  },
  {
    id: 'promotion-activator',
    title: 'Promotion Activator',
    icon: PromotionIcon,
    color: '#e91e63', // Pink
    row: 3,
    col: 2,
  },
  {
    id: 'b2b-sales-inbox',
    title: 'B2B Sales Inbox',
    icon: InboxIcon,
    color: '#7b1fa2', // Purple
    row: 3,
    col: 3,
  },
  {
    id: 'reports',
    title: 'Reports',
    icon: ReportsIcon,
    color: '#d32f2f', // Red
    row: 3,
    col: 4,
  },
];

export function SalesMenuPage({ onModuleSelect }) {
  const theme = useTheme();

  const handleModuleClick = (module) => {
    console.log('Opening sales module:', module.title);
    if (onModuleSelect) {
      onModuleSelect(module);
    }
    // For now, we'll handle navigation here
    // In the future, this could be passed from parent component
    window.dispatchEvent(new CustomEvent('salesModuleSelect', { detail: module }));
  };

  return (
    <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
      <Grid container spacing={3}>
        {/* Large Sales Header Tile */}
        <Grid item xs={12} md={6} lg={4}>
          <Card 
            sx={{ 
              height: 280,
              background: 'linear-gradient(135deg, #e91e63 0%, #ad1457 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: `0 12px 25px ${alpha('#e91e63', 0.25)}`,
              },
            }}
            onClick={() => console.log('Sales main tile clicked')}
          >
            <CardContent sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center', 
              alignItems: 'center',
              position: 'relative',
              zIndex: 2,
            }}>
              <SalesIcon sx={{ 
                fontSize: 80, 
                mb: 2,
                opacity: 0.9,
              }} />
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700,
                  fontSize: '2.5rem',
                  textAlign: 'center',
                  letterSpacing: '0.5px',
                }}
              >
                Sales
              </Typography>
            </CardContent>
            {/* Decorative background elements */}
            <Box sx={{ 
              position: 'absolute',
              top: -30,
              right: -30,
              width: 120,
              height: 120,
              borderRadius: '50%',
              backgroundColor: alpha('#ffffff', 0.1),
              zIndex: 1,
            }} />
            <Box sx={{ 
              position: 'absolute',
              bottom: -50,
              left: -50,
              width: 180,
              height: 180,
              borderRadius: '50%',
              backgroundColor: alpha('#ffffff', 0.05),
              zIndex: 1,
            }} />
          </Card>
        </Grid>

        {/* Sales Module Grid */}
        {salesModules.map((module) => {
          const IconComponent = module.icon;
          return (
            <Grid item xs={6} sm={4} md={3} lg={2.4} key={module.id}>
              <Card 
                sx={{ 
                  height: 120,
                  background: `linear-gradient(135deg, ${module.color} 0%, ${alpha(module.color, 0.8)} 100%)`,
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 8px 25px ${alpha(module.color, 0.3)}`,
                    '& .module-icon': {
                      transform: 'scale(1.1)',
                    },
                  },
                }}
                onClick={() => handleModuleClick(module)}
              >
                <CardContent sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 2,
                  position: 'relative',
                  zIndex: 2,
                }}>
                  <IconComponent 
                    className="module-icon"
                    sx={{ 
                      fontSize: 32, 
                      mb: 1,
                      transition: 'transform 0.3s ease',
                    }} 
                  />
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      lineHeight: 1.2,
                      textAlign: 'center',
                    }}
                  >
                    {module.title}
                  </Typography>
                </CardContent>
                
                {/* Subtle background pattern */}
                <Box sx={{ 
                  position: 'absolute',
                  top: -10,
                  right: -10,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: alpha('#ffffff', 0.1),
                  zIndex: 1,
                }} />
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Quick Stats Section */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Sales Operations Overview
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2', mb: 1 }}>
                {salesModules.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active Modules
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#388e3c', mb: 1 }}>
                24/7
              </Typography>
              <Typography variant="body2" color="text.secondary">
                System Availability
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#f57c00', mb: 1 }}>
                Real-time
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Data Processing
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#e91e63', mb: 1 }}>
                100%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Business Ready
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Quick Actions */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Quick Actions
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button 
            variant="contained" 
            startIcon={<POSIcon />}
            onClick={() => handleModuleClick({ id: 'pos-sales', title: 'POS Sales' })}
            sx={{ 
              backgroundColor: '#f57c00',
              '&:hover': { backgroundColor: '#ef6c00' }
            }}
          >
            New POS Sale
          </Button>
          <Button 
            variant="contained" 
            startIcon={<DeliveryChallanIcon />}
            onClick={() => handleModuleClick({ id: 'delivery-challan', title: 'Delivery Challan' })}
            sx={{ 
              backgroundColor: '#1976d2',
              '&:hover': { backgroundColor: '#1565c0' }
            }}
          >
            Create Challan
          </Button>
          <Button 
            variant="contained" 
            startIcon={<InvoiceIcon />}
            onClick={() => handleModuleClick({ id: 'dealer-sales-invoice', title: 'Dealer Sales Invoice' })}
            sx={{ 
              backgroundColor: '#d32f2f',
              '&:hover': { backgroundColor: '#c62828' }
            }}
          >
            New Invoice
          </Button>
          <Button 
            variant="outlined" 
            startIcon={<ReportsIcon />}
            onClick={() => handleModuleClick({ id: 'reports', title: 'Reports' })}
          >
            View Reports
          </Button>
        </Box>
      </Box>
    </Box>
  );
}