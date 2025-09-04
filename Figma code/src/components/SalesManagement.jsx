import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  IconButton,
  Paper,
  Fade,
  Breadcrumbs,
  Link
} from '@mui/material';
import {
  ShoppingCart,
  Dashboard as DashboardIcon,
  Receipt,
  RequestQuote,
  LocalShipping,
  TrendingUp,
  People,
  AccountBalance,
  MonetizationOn,
  PointOfSale,
  Assignment,
  LocationOn,
  Assessment,
  Settings,
  Tune,
  ArrowBack,
  AttachMoney,
  Inventory2,
  Schedule,
  CalendarToday,
  PieChart,
  Undo,
  LocalOffer,
  CardGiftcard,
  StickyNote2,
  BuildCircle,
  Mail,
  Analytics
} from '@mui/icons-material';

// Import Sales submodule components
import { SalesDashboard } from './sales/SalesDashboard.jsx';
import { SalesOrderEntry } from './sales/SalesOrderEntry.jsx';
import { QuotationManagement } from './sales/QuotationManagement.jsx';
import { InvoiceManagement } from './sales/InvoiceManagement.jsx';
import { DeliveryManagement } from './sales/DeliveryManagement.jsx';
import { SalesReports } from './sales/SalesReports.jsx';
import { SalesSettings } from './sales/SalesSettings.jsx';
import { SalesPersonalization } from './sales/SalesPersonalization.jsx';
import { SalesTeamManagement } from './sales/SalesTeamManagement.jsx';
import { SalesTargets } from './sales/SalesTargets.jsx';
import { SalesCommissionManagement } from './sales/SalesCommissionManagement.jsx';
import { SalesCoreModules } from './sales/SalesCoreModules.jsx';
import { DeliveryChallanModule } from './sales/DeliveryChallanModule.jsx';
import { POSSalesModule } from './sales/POSSalesModule.jsx';
import { CashOpeningModule } from './sales/CashOpeningModule.jsx';
import { CashClosingModule } from './sales/CashClosingModule.jsx';
import { SettlementModule } from './sales/SettlementModule.jsx';
import { StockItemLocatorModule } from './sales/StockItemLocatorModule.jsx';

// Compact Sales Sub-Modules Array - organized like the reference image
const salesSubModules = [
  // Row 1
  {
    id: 'pos-sales',
    title: 'POS Sales',
    icon: PointOfSale,
    color: '#f39c12', // Orange
    bgColor: 'rgba(243, 156, 18, 0.1)',
    component: POSSalesModule
  },
  {
    id: 'pos-sales-return',
    title: 'POS Sales Return',
    icon: Undo,
    color: '#27ae60', // Green
    bgColor: 'rgba(39, 174, 96, 0.1)',
    component: SalesOrderEntry
  },
  {
    id: 'dealer-sales-invoice',
    title: 'Dealer Sales Invoice',
    icon: Receipt,
    color: '#e91e63', // Pink
    bgColor: 'rgba(233, 30, 99, 0.1)',
    component: InvoiceManagement
  },
  {
    id: 'dealer-invoice-return',
    title: 'Dealer Invoice Return',
    icon: Assignment,
    color: '#03a9f4', // Blue
    bgColor: 'rgba(3, 169, 244, 0.1)',
    component: DeliveryChallanModule
  },
  {
    id: 'touch-sales',
    title: 'Touch Sales',
    icon: Schedule,
    color: '#ff9800', // Orange
    bgColor: 'rgba(255, 152, 0, 0.1)',
    component: SalesOrderEntry
  },
  
  // Row 2
  {
    id: 'settlement',
    title: 'Settlement',
    icon: AccountBalance,
    color: '#3f51b5', // Indigo
    bgColor: 'rgba(63, 81, 181, 0.1)',
    component: SettlementModule
  },
  {
    id: 'delivery',
    title: 'Delivery',
    icon: LocalShipping,
    color: '#9c27b0', // Purple
    bgColor: 'rgba(156, 39, 176, 0.1)',
    component: DeliveryManagement
  },
  {
    id: 'gift-delivery',
    title: 'Gift Delivery',
    icon: CardGiftcard,
    color: '#e57373', // Light Red
    bgColor: 'rgba(229, 115, 115, 0.1)',
    component: DeliveryManagement
  },
  {
    id: 'gift-delivery-issue',
    title: 'Gift Delivery Issue',
    icon: LocalOffer,
    color: '#2196f3', // Blue
    bgColor: 'rgba(33, 150, 243, 0.1)',
    component: DeliveryManagement
  },
  {
    id: 'gift-coupon-issue',
    title: 'Gift Coupon Issue',
    icon: LocalOffer,
    color: '#4caf50', // Green
    bgColor: 'rgba(76, 175, 80, 0.1)',
    component: DeliveryManagement
  },
  
  // Row 3
  {
    id: 'alteration',
    title: 'Alteration',
    icon: BuildCircle,
    color: '#9c27b0', // Purple
    bgColor: 'rgba(156, 39, 176, 0.1)',
    component: SalesOrderEntry
  },
  {
    id: 'sales-on-approval',
    title: 'Sales on Approval',
    icon: RequestQuote,
    color: '#4caf50', // Green
    bgColor: 'rgba(76, 175, 80, 0.1)',
    component: QuotationManagement
  },
  {
    id: 'stock-item-locator',
    title: 'Stock Item Locator',
    icon: LocationOn,
    color: '#607d8b', // Blue Grey
    bgColor: 'rgba(96, 125, 139, 0.1)',
    component: StockItemLocatorModule
  },
  {
    id: 'cash-opening',
    title: 'Cash Opening',
    icon: AttachMoney,
    color: '#ff9800', // Orange
    bgColor: 'rgba(255, 152, 0, 0.1)',
    component: CashOpeningModule
  },
  {
    id: 'cash-closing',
    title: 'Cash Closing',
    icon: MonetizationOn,
    color: '#ff9800', // Orange
    bgColor: 'rgba(255, 152, 0, 0.1)',
    component: CashClosingModule
  },
  
  // Row 4
  {
    id: 'employee-sticker',
    title: 'Employee Sticker',
    icon: StickyNote2,
    color: '#81c784', // Light Green
    bgColor: 'rgba(129, 199, 132, 0.1)',
    component: SalesTeamManagement
  },
  {
    id: 'promotion-activator',
    title: 'Promotion Activator',
    icon: TrendingUp,
    color: '#ff7043', // Deep Orange
    bgColor: 'rgba(255, 112, 67, 0.1)',
    component: SalesTargets
  },
  {
    id: 'b2b-sales-inbox',
    title: 'B2B Sales Inbox',
    icon: Mail,
    color: '#7e57c2', // Deep Purple
    bgColor: 'rgba(126, 87, 194, 0.1)',
    component: SalesOrderEntry
  },
  {
    id: 'reports',
    title: 'Reports',
    icon: Analytics,
    color: '#e91e63', // Pink
    bgColor: 'rgba(233, 30, 99, 0.1)',
    component: SalesReports
  }
];

export function SalesManagement() {
  const [activeModule, setActiveModule] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  // If a module is selected, render its component with breadcrumb navigation
  if (activeModule) {
    const selectedModule = salesSubModules.find(module => module.id === activeModule);
    const Component = selectedModule?.component || SalesDashboard;
    
    return (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Breadcrumb Navigation */}
        <Paper sx={{ 
          backgroundColor: '#ffffff',
          borderRadius: 0,
          boxShadow: 'none',
          borderBottom: '1px solid #e0e0e0',
          px: 3,
          py: 2
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ fontSize: '0.875rem' }}>
              <Link 
                color="inherit" 
                href="#" 
                onClick={() => setActiveModule(null)}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 0.5,
                  color: '#42a5f5',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                <ShoppingCart sx={{ fontSize: 16 }} />
                Sales Menus
              </Link>
              <Typography color="text.primary" sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 0.5,
                fontSize: '0.875rem',
                fontWeight: 500
              }}>
                {selectedModule?.title}
              </Typography>
            </Breadcrumbs>
            
            <IconButton
              onClick={() => setActiveModule(null)}
              size="small"
              sx={{ 
                color: '#666666',
                '&:hover': { backgroundColor: '#f5f5f5' }
              }}
            >
              <ArrowBack fontSize="small" />
            </IconButton>
          </Box>
        </Paper>

        {/* Component Content */}
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          <Component onBack={() => setActiveModule(null)} />
        </Box>
      </Box>
    );
  }

  // Render Compact Sales Menus Interface - matching reference image
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* Main Sales Header Tile */}
      <Box sx={{ mb: 3 }}>
        <Card sx={{
          background: 'linear-gradient(135deg, #e91e63 0%, #ad1457 100%)',
          color: '#ffffff',
          borderRadius: 3,
          overflow: 'hidden',
          position: 'relative',
          minHeight: 100,
          display: 'flex',
          alignItems: 'center',
          boxShadow: '0 8px 32px rgba(233, 30, 99, 0.3)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: -20,
            right: -20,
            width: 100,
            height: 100,
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
            transform: 'scale(1.2)',
          }
        }}>
          <CardContent sx={{ 
            p: 3, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 3,
            position: 'relative',
            zIndex: 2,
            width: '100%'
          }}>
            <Box sx={{
              width: 60,
              height: 60,
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}>
              <ShoppingCart sx={{ fontSize: 28, color: '#ffffff' }} />
            </Box>
            <Box>
              <Typography variant="h4" sx={{ 
                fontWeight: 700, 
                fontSize: '2rem',
                letterSpacing: '0.5px',
                textShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}>
                Sales
              </Typography>
              <Typography variant="body1" sx={{ 
                opacity: 0.9,
                fontSize: '1rem',
                fontWeight: 500
              }}>
                Sales Management & Operations
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Compact Sales Sub-Modules Grid - 5 columns like reference */}
      <Grid container spacing={2}>
        {salesSubModules.map((module, index) => {
          const Icon = module.icon;
          const isHovered = hoveredCard === module.id;
          
          return (
            <Grid item xs={12} sm={6} md={4} lg={2.4} key={module.id}>
              <Fade in={true} timeout={600 + index * 50}>
                <Card
                  sx={{
                    height: 80, // Compact height
                    cursor: 'pointer',
                    background: isHovered 
                      ? `linear-gradient(135deg, ${module.color} 0%, ${module.color}dd 100%)`
                      : module.color,
                    borderRadius: 2,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isHovered ? 'translateY(-4px) scale(1.02)' : 'translateY(0) scale(1)',
                    boxShadow: isHovered 
                      ? `0 12px 24px rgba(0,0,0,0.15), 0 0 0 1px ${module.color}40`
                      : '0 2px 8px rgba(0,0,0,0.1)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -10,
                      right: -10,
                      width: 30,
                      height: 30,
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '50%',
                      transition: 'all 0.3s ease',
                      transform: isHovered ? 'scale(2)' : 'scale(1)',
                    }
                  }}
                  onMouseEnter={() => setHoveredCard(module.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => setActiveModule(module.id)}
                >
                  <CardContent sx={{ 
                    p: 1.5, 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 2,
                    textAlign: 'center'
                  }}>
                    {/* Icon */}
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        backdropFilter: 'blur(10px)',
                        mb: 1
                      }}
                    >
                      <Icon sx={{ 
                        color: '#ffffff', 
                        fontSize: 16,
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))'
                      }} />
                    </Box>
                    
                    {/* Title */}
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        color: '#ffffff',
                        lineHeight: 1.2,
                        textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {module.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Fade>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}