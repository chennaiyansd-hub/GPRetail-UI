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
  Warehouse,
  Dashboard as DashboardIcon,
  LocalShipping,
  QrCode,
  Receipt,
  Inventory,
  ShoppingBag,
  Upload,
  Download,
  CheckCircle,
  Autorenew,
  Assignment,
  LocationOn,
  Work,
  Assessment,
  Backup,
  ArrowBack,
  Settings,
  Tune,
  Transform
} from '@mui/icons-material';

// Import submodule components
import { WarehouseDashboard } from './warehouse/WarehouseDashboard.jsx';
import { CourierEntry } from './warehouse/CourierEntry.jsx';
import { CourierDashboard } from './warehouse/CourierDashboard.jsx';
import { TransportEntry } from './warehouse/TransportEntry.jsx';
import { TransportEntryPage } from './warehouse/TransportEntryPage.jsx';

// Create a brand new component to bypass caching issues - Version 2024122901
const TransportFormPageNew = ({ themeSettings, onNavigationChange, onBack }) => {
  console.log('TransportFormPageNew: Rendering BRAND NEW TRANSPORT FORM COMPONENT - Version 2024122901');
  console.log('TransportFormPageNew: Current timestamp:', new Date().toISOString());
  
  return (
    <Box sx={{ 
      width: '100%', 
      height: '100vh',
      backgroundColor: '#ffffff',
      position: 'relative'
    }}>
      {/* HUGE SUCCESS INDICATOR */}
      <Box sx={{ 
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#4caf50',
        color: '#ffffff',
        px: 6,
        py: 4,
        fontSize: '3rem',
        fontWeight: 'bold',
        zIndex: 10000,
        borderRadius: 3,
        boxShadow: '0 16px 32px rgba(0,0,0,0.3)',
        textAlign: 'center',
        border: '8px solid #ffffff',
        minWidth: '600px'
      }}>
        🎉 SUCCESS! NEW TRANSPORT FORM! 🎉
        <Typography sx={{ fontSize: '1.5rem', mt: 2, color: '#ffffff' }}>
          This is the FORM page, not the dashboard!
        </Typography>
        <Typography sx={{ fontSize: '1rem', mt: 1, color: '#ffffff' }}>
          Cache issue resolved - Version 2024122901
        </Typography>
        <Typography sx={{ fontSize: '0.8rem', mt: 1, color: '#ffffff', opacity: 0.9 }}>
          Loaded at: {new Date().toLocaleTimeString()}
        </Typography>
      </Box>
      
      {/* Render the actual form component */}
      <TransportEntryPage 
        themeSettings={themeSettings}
        onBack={onBack}
        onNavigationChange={onNavigationChange}
      />
    </Box>
  );
};
// Temporarily comment out TransportDashboard to avoid conflicts
// import { TransportDashboard } from './warehouse/TransportDashboard.jsx';
import { TransportIssueReceipt } from './warehouse/TransportIssueReceipt.jsx';
import { LREntryBarcode } from './warehouse/LREntryBarcode.jsx';
import { BarcodeImageUpload } from './warehouse/BarcodeImageUpload.jsx';
import { StockTransfers } from './warehouse/StockTransfers.jsx';
import { PurchaseReturn } from './warehouse/PurchaseReturn.jsx';
import { PhysicalStockAudit } from './warehouse/PhysicalStockAudit.jsx';
import { StockItemLocator } from './warehouse/StockItemLocator.jsx';
import { JobWorkModule } from './warehouse/JobWorkModule.jsx';
import { WarehouseDailyReports } from './warehouse/WarehouseDailyReports.jsx';
import { WarehouseSettings } from './warehouse/WarehouseSettings.jsx';
import { WarehousePersonalization } from './warehouse/WarehousePersonalization.jsx';
import { GRNEntry } from './warehouse/GRNEntry.jsx';
import { InvoiceEntry } from './warehouse/InvoiceEntry.jsx';
import { DirectPurchaseEntry } from './warehouse/DirectPurchaseEntry.jsx';
import { GoodsReceived } from './warehouse/GoodsReceived.jsx';
import { StockCollected } from './warehouse/StockCollected.jsx';

// Warehouse Sub-Modules - Exact same design as CRM with beautiful tiles
const warehouseSubModules = [
  {
    id: 'warehouse-dashboard',
    title: 'Warehouse Dashboard',
    icon: DashboardIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: WarehouseDashboard
  },
  {
    id: 'courier',
    title: 'Courier',
    icon: LocalShipping,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: CourierDashboard
  },
  {
    id: 'transport',
    title: 'Transport',
    icon: Transform,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: TransportFormPageNew // BRAND NEW COMPONENT TO BYPASS CACHING
  },
  {
    id: 'invoice',
    title: 'Invoice',
    icon: Receipt,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: InvoiceEntry
  },
  {
    id: 'inventory-entry',
    title: 'Inventory Entry',
    icon: Inventory,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: GRNEntry
  },
  {
    id: 'direct-purchase-entry',
    title: 'Direct Purchase Entry',
    icon: ShoppingBag,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: DirectPurchaseEntry
  },
  {
    id: 'barcode-generation',
    title: 'Barcode Generation',
    icon: QrCode,
    color: '#fdcb6e', // Yellow
    bgColor: 'rgba(253, 203, 110, 0.1)',
    component: BarcodeImageUpload
  },
  {
    id: 'transport-issue-entry',
    title: 'Transport Issue Entry',
    icon: Upload,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: LREntryBarcode
  },
  {
    id: 'transport-receipt-entry',
    title: 'Transport Receipt Entry',
    icon: Download,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: TransportIssueReceipt
  },
  {
    id: 'stock-outward',
    title: 'Stock Outward',
    icon: Backup,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: StockCollected
  },
  {
    id: 'receive-goods',
    title: 'Receive Goods',
    icon: CheckCircle,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: GoodsReceived
  },
  {
    id: 'physical-stock-audit',
    title: 'Physical Stock Audit',
    icon: Assessment,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: PhysicalStockAudit
  },
  {
    id: 'purchase-return',
    title: 'Purchase Return',
    icon: Autorenew,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: PurchaseReturn
  },
  {
    id: 'stock-item-locator',
    title: 'Stock Item Locator',
    icon: LocationOn,
    color: '#e17055', // Orange/Red
    bgColor: 'rgba(225, 112, 85, 0.1)',
    component: StockItemLocator
  },
  {
    id: 'job-work-sample',
    title: 'Job Work Sample',
    icon: Work,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: JobWorkModule
  },
  {
    id: 'warehouse-reports',
    title: 'Warehouse Reports',
    icon: Assessment,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: WarehouseDailyReports
  },
  {
    id: 'warehouse-settings',
    title: 'Warehouse Settings',
    icon: Settings,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: WarehouseSettings
  },
  {
    id: 'warehouse-personalization',
    title: 'Warehouse Personalization',
    icon: Tune,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: WarehousePersonalization
  }
];

export function WarehouseManagement({ onShowLRForm, themeSettings, onSubModuleChange, onNavigationChange }) {
  const [activeModule, setActiveModule] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  
  console.log('WarehouseManagement: Current activeModule state:', activeModule);

  const handleModuleClick = useCallback((moduleId) => {
    console.log('WarehouseManagement: Module clicked:', moduleId);
    
    // Clear activeModule first to force re-render
    setActiveModule(null);
    
    // Then set the new activeModule after a small delay
    setTimeout(() => {
      console.log('WarehouseManagement: Setting activeModule to:', moduleId);
      setActiveModule(moduleId);
    }, 10);
    
    if (onSubModuleChange) {
      onSubModuleChange(true);
    }
    
    // Set up navigation with breadcrumbs for major modules
    if (onNavigationChange) {
      const modulesBreadcrumbs = {
        'transport': ['Warehouse Menus', 'Transport Entry'],
        'courier': ['Warehouse Menus', 'Courier'],
        'invoice': ['Warehouse Menus', 'Invoice'],
        'inventory-entry': ['Warehouse Menus', 'Inventory Entry'],
        'direct-purchase-entry': ['Warehouse Menus', 'Direct Purchase Entry']
      };

      const breadcrumbs = modulesBreadcrumbs[moduleId] || [];
      console.log('WarehouseManagement: Setting breadcrumbs for', moduleId, ':', breadcrumbs);
      
      if (breadcrumbs.length > 0) {
        onNavigationChange({
          breadcrumbs: breadcrumbs,
          canGoBack: true,
          onBack: () => {
            console.log('WarehouseManagement: Back button pressed');
            setActiveModule(null);
            if (onSubModuleChange) {
              onSubModuleChange(false);
            }
            if (onNavigationChange) {
              onNavigationChange({
                breadcrumbs: [],
                canGoBack: false,
                onBack: null
              });
            }
          }
        });
      } else {
        // For modules without specific breadcrumb setup, use default
        onNavigationChange({
          breadcrumbs: [],
          canGoBack: false,
          onBack: null
        });
      }
    }
  }, [onSubModuleChange, onNavigationChange]);

  const handleBackToMain = useCallback(() => {
    setActiveModule(null);
    if (onSubModuleChange) {
      onSubModuleChange(false);
    }
    // Reset navigation state when going back to main Warehouse menu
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
    console.log('WarehouseManagement: activeModule is:', activeModule);
    const selectedModule = warehouseSubModules.find(module => module.id === activeModule);
    console.log('WarehouseManagement: selectedModule found:', selectedModule);
    
    if (selectedModule && selectedModule.component) {
      const Component = selectedModule.component;
      console.log('WarehouseManagement: Rendering component for module:', activeModule, 'Component:', Component.name || Component.displayName || 'Anonymous');
      console.log('WarehouseManagement: Component details:', Component);
      
      // For transport module, explicitly ensure we're using the NEW component
      if (activeModule === 'transport') {
        console.log('WarehouseManagement: FORCING NEW TransportFormPageNew render for transport module');
        console.log('WarehouseManagement: Using TransportFormPageNew component to bypass caching');
        
        // FORCE render NEW component to bypass any caching issues
        return (
          <TransportFormPageNew 
            themeSettings={themeSettings}
            onBack={handleBackToMain}
            onNavigationChange={onNavigationChange}
          />
        );
      }
      
      return (
        <Component 
          themeSettings={themeSettings}
          onBack={handleBackToMain}
          onNavigationChange={onNavigationChange}
        />
      );
    } else {
      console.log('WarehouseManagement: No component found for module:', activeModule);
    }
  }

  // Legacy breadcrumb navigation for specific modules that need it
  if (activeModule && ['transport-issue-entry'].includes(activeModule)) {
    const selectedModule = warehouseSubModules.find(module => module.id === activeModule);
    const Component = selectedModule?.component || WarehouseDashboard;
    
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
                <Warehouse sx={{ fontSize: 16 }} />
                Warehouse Menus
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
            showForm={true} 
            onShowForm={onShowLRForm} 
            onBack={handleBackToMain}
            themeSettings={themeSettings}
            onNavigationChange={onNavigationChange}
          />
        </Box>
      </Box>
    );
  }

  // Main Warehouse menu view - Beautiful tile design matching CRM exactly
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* Warehouse Sub-Modules Grid - Beautiful tile design exactly like CRM */}
      <Grid container spacing={3}>
        {warehouseSubModules.map((module, index) => {
          const Icon = module.icon;
          const isHovered = hoveredCard === module.id;
          
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={module.id}>
              <Fade in={true} timeout={800 + index * 100}>
                <Card
                  sx={{
                    height: 112, // Exact same height as CRM
                    cursor: 'pointer',
                    background: isHovered 
                      ? `linear-gradient(135deg, ${module.color} 0%, ${module.color}dd 100%)`
                      : `linear-gradient(135deg, ${module.bgColor} 0%, ${module.color}15 100%)`,
                    border: `2px solid ${isHovered ? module.color : 'transparent'}`,
                    borderRadius: 2.5, // Exact same border radius as CRM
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
                    p: 2, // Exact same padding as CRM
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
                      mb: 1.5 // Exact same margin as CRM
                    }}>
                      <Box
                        sx={{
                          width: 34, // Exact same width as CRM
                          height: 34, // Exact same height as CRM
                          backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : module.color,
                          borderRadius: 1.5, // Exact same border radius as CRM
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
                          fontSize: 17, // Exact same icon size as CRM
                          filter: isHovered ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))' : 'none'
                        }} />
                      </Box>
                    </Box>
                    
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 600, // Exact same font weight as CRM
                        fontSize: '1rem', // Exact same font size as CRM
                        color: isHovered ? '#ffffff' : '#2c2c2c',
                        lineHeight: 1.3, // Exact same line height as CRM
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