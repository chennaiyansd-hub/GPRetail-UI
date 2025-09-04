import { useState, useCallback } from 'react';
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
  Store,
  Dashboard as DashboardIcon,
  Inventory,
  SwapHoriz,
  Edit,
  Work,
  ContentCut,
  QrCode,
  CardGiftcard,
  Transform,
  MonetizationOn,
  Place,
  Input,
  Assessment,
  LocalOffer,
  ShoppingCart,
  Queue,
  Receipt,
  AccountBalance,
  PersonOutline,
  BarChart,
  Settings,
  Tune,
  ArrowBack
} from '@mui/icons-material';

// Import submodule components
import { StoreDashboard } from './store/StoreDashboard.jsx';

// Store Sub-Module Components based on user requirements
const StockInward = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Stock Inward</Typography>
    <Typography>Manage incoming stock and inventory receipt processing</Typography>
  </Box>
);

const TransferGoods = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Transfer Goods</Typography>
    <Typography>Handle inter-store transfers and goods movement</Typography>
  </Box>
);

const BillEdit = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Bill Edit</Typography>
    <Typography>Edit and modify billing information and invoices</Typography>
  </Box>
);

const JobWorkInbox = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Job Work Inbox</Typography>
    <Typography>Manage job work orders and processing tasks</Typography>
  </Box>
);

const TailoringOrder = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Tailoring Order</Typography>
    <Typography>Handle custom tailoring orders and specifications</Typography>
  </Box>
);

const SplitBarcode = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Split Barcode</Typography>
    <Typography>Split product barcodes for inventory management</Typography>
  </Box>
);

const GiftPackCreation = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Gift Pack Creation</Typography>
    <Typography>Create and manage gift packaging and bundles</Typography>
  </Box>
);

const LastBitConversion = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Last Bit Conversion</Typography>
    <Typography>Convert remaining fabric pieces and remnants</Typography>
  </Box>
);

const PriceChanger = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Price Changer</Typography>
    <Typography>Update and modify product pricing</Typography>
  </Box>
);

const StockMarker = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Stock Marker</Typography>
    <Typography>Mark and track stock locations and status</Typography>
  </Box>
);

const DirectStockEntry = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Direct Stock Entry</Typography>
    <Typography>Direct entry of stock without purchase orders</Typography>
  </Box>
);

const PhysicalStockAudit = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Physical Stock Audit</Typography>
    <Typography>Conduct physical inventory audits and reconciliation</Typography>
  </Box>
);

const SalePromotionScheme = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Sale Promotion Scheme</Typography>
    <Typography>Manage promotional campaigns and discount schemes</Typography>
  </Box>
);

const PurchaseRequest = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Purchase Request</Typography>
    <Typography>Create and manage purchase requisitions</Typography>
  </Box>
);

const PurchaseRequestQueue = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Purchase Request Queue</Typography>
    <Typography>Process and approve purchase request queue</Typography>
  </Box>
);

const PurchaseOrder = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Purchase Order</Typography>
    <Typography>Generate and manage purchase orders</Typography>
  </Box>
);

const StoreTransaction = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Store Transaction</Typography>
    <Typography>Track and manage all store transactions</Typography>
  </Box>
);

const StorePersonalization = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Store Personalization</Typography>
    <Typography>Customize store dashboard and user preferences</Typography>
  </Box>
);

const StoreReports = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Store Reports</Typography>
    <Typography>Generate comprehensive store performance reports</Typography>
  </Box>
);

const StoreSettings = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Store Settings</Typography>
    <Typography>Configure store system parameters and preferences</Typography>
  </Box>
);

// Store Sub-Modules Array - Exact same design as Warehouse with Store-specific functions
const storeSubModules = [
  {
    id: 'store-dashboard',
    title: 'Store Dashboard',
    icon: DashboardIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: StoreDashboard
  },
  {
    id: 'stock-inward',
    title: 'Stock Inward',
    icon: Inventory,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: StockInward
  },
  {
    id: 'transfer-goods',
    title: 'Transfer Goods',
    icon: SwapHoriz,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: TransferGoods
  },
  {
    id: 'bill-edit',
    title: 'Bill Edit',
    icon: Edit,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: BillEdit
  },
  {
    id: 'job-work-inbox',
    title: 'Job Work Inbox',
    icon: Work,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: JobWorkInbox
  },
  {
    id: 'tailoring-order',
    title: 'Tailoring Order',
    icon: ContentCut,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: TailoringOrder
  },
  {
    id: 'split-barcode',
    title: 'Split Barcode',
    icon: QrCode,
    color: '#fdcb6e', // Yellow
    bgColor: 'rgba(253, 203, 110, 0.1)',
    component: SplitBarcode
  },
  {
    id: 'gift-pack-creation',
    title: 'Gift Pack Creation',
    icon: CardGiftcard,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: GiftPackCreation
  },
  {
    id: 'last-bit-conversion',
    title: 'Last Bit Conversion',
    icon: Transform,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: LastBitConversion
  },
  {
    id: 'price-changer',
    title: 'Price Changer',
    icon: MonetizationOn,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: PriceChanger
  },
  {
    id: 'stock-marker',
    title: 'Stock Marker',
    icon: Place,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: StockMarker
  },
  {
    id: 'direct-stock-entry',
    title: 'Direct Stock Entry',
    icon: Input,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: DirectStockEntry
  },
  {
    id: 'physical-stock-audit',
    title: 'Physical Stock Audit',
    icon: Assessment,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: PhysicalStockAudit
  },
  {
    id: 'sale-promotion-scheme',
    title: 'Sale Promotion Scheme',
    icon: LocalOffer,
    color: '#e17055', // Orange/Red
    bgColor: 'rgba(225, 112, 85, 0.1)',
    component: SalePromotionScheme
  },
  {
    id: 'purchase-request',
    title: 'Purchase Request',
    icon: ShoppingCart,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: PurchaseRequest
  },
  {
    id: 'purchase-request-queue',
    title: 'Purchase Request Queue',
    icon: Queue,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: PurchaseRequestQueue
  },
  {
    id: 'purchase-order',
    title: 'Purchase Order',
    icon: Receipt,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: PurchaseOrder
  },
  {
    id: 'store-transaction',
    title: 'Store Transaction',
    icon: AccountBalance,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: StoreTransaction
  },
  {
    id: 'store-personalization',
    title: 'Store Personalization',
    icon: PersonOutline,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: StorePersonalization
  },
  {
    id: 'store-reports',
    title: 'Store Reports',
    icon: BarChart,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: StoreReports
  },
  {
    id: 'store-settings',
    title: 'Store Settings',
    icon: Settings,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: StoreSettings
  }
];

export function StoreManagement({ themeSettings, onSubModuleChange, onNavigationChange }) {
  const [activeModule, setActiveModule] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleModuleClick = useCallback((moduleId) => {
    setActiveModule(moduleId);
    if (onSubModuleChange) {
      onSubModuleChange(true);
    }
  }, [onSubModuleChange]);

  const handleBackToMain = useCallback(() => {
    setActiveModule(null);
    if (onSubModuleChange) {
      onSubModuleChange(false);
    }
    // Reset navigation state when going back to main Store menu
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: [],
        canGoBack: false,
        onBack: null
      });
    }
  }, [onSubModuleChange, onNavigationChange]);

  // If a module is selected, render its component directly without breadcrumb navigation
  // since App.tsx handles the breadcrumb navigation
  if (activeModule) {
    const selectedModule = storeSubModules.find(module => module.id === activeModule);
    if (selectedModule && selectedModule.component) {
      const Component = selectedModule.component;
      return (
        <Component 
          themeSettings={themeSettings}
          onBack={handleBackToMain}
          onNavigationChange={onNavigationChange}
        />
      );
    }
  }

  // Legacy breadcrumb navigation for specific modules that need it
  if (activeModule && ['stock-inward'].includes(activeModule)) {
    const selectedModule = storeSubModules.find(module => module.id === activeModule);
    const Component = selectedModule?.component || StoreDashboard;
    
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
                onClick={handleBackToMain}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 0.5,
                  color: '#42a5f5',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                <Store sx={{ fontSize: 16 }} />
                Store Menus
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
              onClick={handleBackToMain}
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
          <Component 
            onBack={handleBackToMain}
            themeSettings={themeSettings}
            onNavigationChange={onNavigationChange}
          />
        </Box>
      </Box>
    );
  }

  // Main Store menu view - Beautiful tile design matching Warehouse exactly
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* Store Sub-Modules Grid - Beautiful tile design exactly like Warehouse */}
      <Grid container spacing={3}>
        {storeSubModules.map((module, index) => {
          const Icon = module.icon;
          const isHovered = hoveredCard === module.id;
          
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={module.id}>
              <Fade in={true} timeout={800 + index * 100}>
                <Card
                  sx={{
                    height: 112, // Exact same height as Warehouse
                    cursor: 'pointer',
                    background: isHovered 
                      ? `linear-gradient(135deg, ${module.color} 0%, ${module.color}dd 100%)`
                      : `linear-gradient(135deg, ${module.bgColor} 0%, ${module.color}15 100%)`,
                    border: `2px solid ${isHovered ? module.color : 'transparent'}`,
                    borderRadius: 2.5, // Exact same border radius as Warehouse
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isHovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)', // Exact same transform
                    boxShadow: isHovered 
                      ? `0 14px 28px rgba(0,0,0,0.12), 0 0 0 1px ${module.color}20`
                      : '0 3px 8px rgba(0,0,0,0.05)', // Exact same shadows
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -7,
                      right: -7,
                      width: 42,
                      height: 42,
                      background: `${module.color}20`,
                      borderRadius: '50%',
                      transition: 'all 0.3s ease',
                      transform: isHovered ? 'scale(2.5)' : 'scale(1)', // Exact same pseudo-element
                    }
                  }}
                  onMouseEnter={() => setHoveredCard(module.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleModuleClick(module.id)}
                >
                  <CardContent sx={{ 
                    p: 2, // Exact same padding as Warehouse
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      mb: 1.5 // Exact same margin as Warehouse
                    }}>
                      <Box
                        sx={{
                          width: 34, // Exact same width as Warehouse
                          height: 34, // Exact same height as Warehouse
                          backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : module.color,
                          borderRadius: 1.5, // Exact same border radius as Warehouse
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.3s ease',
                          backdropFilter: isHovered ? 'blur(10px)' : 'none',
                          boxShadow: isHovered ? '0 3px 8px rgba(0,0,0,0.2)' : '0 2px 6px rgba(0,0,0,0.1)' // Exact same shadows
                        }}
                      >
                        <Icon sx={{ 
                          color: '#ffffff', 
                          fontSize: 17, // Exact same icon size as Warehouse
                          filter: isHovered ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))' : 'none'
                        }} />
                      </Box>
                    </Box>
                    
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 600, // Exact same font weight as Warehouse
                        fontSize: '1rem', // Exact same font size as Warehouse
                        color: isHovered ? '#ffffff' : '#2c2c2c',
                        lineHeight: 1.3, // Exact same line height as Warehouse
                        textShadow: isHovered ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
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