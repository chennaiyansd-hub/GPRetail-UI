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
import { TransportIssueReceipt } from './warehouse/TransportIssueReceipt.jsx';
import { LREntryBarcode } from './warehouse/LREntryBarcode.jsx';
import { BarcodeImageUpload } from './warehouse/BarcodeImageUpload.jsx';
import { BarcodeGenerationPage } from './warehouse/BarcodeGenerationPage.jsx';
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
import { InvoicePage } from './warehouse/InvoicePage.jsx';
import { InventoryEntryPage } from './warehouse/InventoryEntryPage.jsx';
import { DirectPurchaseEntry } from './warehouse/DirectPurchaseEntry.jsx';
import { GoodsReceived } from './warehouse/GoodsReceived.jsx';
import { StockCollected } from './warehouse/StockCollected.jsx';

// Transport Form Component - Clean Version
const TransportFormPageFresh = ({ themeSettings, onNavigationChange, onBack }) => {
  return (
    <Box sx={{ 
      width: '100%', 
      height: '100vh',
      backgroundColor: '#ffffff',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Render the actual form component */}
      <Box sx={{ flex: 1 }}>
        <TransportEntryPage 
          themeSettings={themeSettings}
          onBack={onBack}
          onNavigationChange={onNavigationChange}
        />
      </Box>
    </Box>
  );
};

// Warehouse Sub-Modules - Updated with fresh transport component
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
    component: TransportFormPageFresh // COMPLETELY FRESH COMPONENT
  },
  {
    id: 'invoice',
    title: 'Invoice',
    icon: Receipt,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: InvoicePage
  },
  {
    id: 'inventory-entry',
    title: 'Inventory Entry',
    icon: Inventory,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: InventoryEntryPage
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
    component: BarcodeGenerationPage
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

export function WarehouseManagementNew({ onShowLRForm, themeSettings, onSubModuleChange, onNavigationChange }) {
  const [activeModule, setActiveModule] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleModuleClick = useCallback((moduleId) => {
    // Clear activeModule first to force re-render
    setActiveModule(null);
    
    // Then set the new activeModule after a small delay
    setTimeout(() => {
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
        'direct-purchase-entry': ['Warehouse Menus', 'Direct Purchase Entry'],
        'barcode-generation': ['Warehouse Menus', 'Barcode Generation']
      };

      const breadcrumbs = modulesBreadcrumbs[moduleId] || [];
      
      if (breadcrumbs.length > 0) {
        onNavigationChange({
          breadcrumbs: breadcrumbs,
          canGoBack: true,
          onBack: () => {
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

  // If a module is selected, render its component directly
  if (activeModule) {
    const selectedModule = warehouseSubModules.find(module => module.id === activeModule);
    
    if (selectedModule && selectedModule.component) {
      const Component = selectedModule.component;
      
      // For transport module, explicitly ensure we're using the clean component
      if (activeModule === 'transport') {
        return (
          <TransportFormPageFresh 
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
    }
  }

  // Main Warehouse menu view - Beautiful tile design
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* Warehouse Sub-Modules Grid */}
      <Grid container spacing={3}>
        {warehouseSubModules.map((module, index) => {
          const Icon = module.icon;
          const isHovered = hoveredCard === module.id;
          
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={module.id}>
              <Fade in={true} timeout={800 + index * 100}>
                <Card
                  sx={{
                    height: 112,
                    cursor: 'pointer',
                    background: isHovered 
                      ? `linear-gradient(135deg, ${module.color} 0%, ${module.color}dd 100%)`
                      : `linear-gradient(135deg, ${module.bgColor} 0%, ${module.color}15 100%)`,
                    border: `2px solid ${isHovered ? module.color : 'transparent'}`,
                    borderRadius: 2.5,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isHovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
                    boxShadow: isHovered 
                      ? `0 14px 28px rgba(0,0,0,0.12), 0 0 0 1px ${module.color}20`
                      : '0 3px 8px rgba(0,0,0,0.05)',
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
                      transform: isHovered ? 'scale(2.5)' : 'scale(1)',
                    }
                  }}
                  onMouseEnter={() => setHoveredCard(module.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleModuleClick(module.id)}
                >
                  <CardContent sx={{ 
                    p: 2,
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
                      mb: 1.5
                    }}>
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : module.color,
                          borderRadius: 1.5,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.3s ease',
                          backdropFilter: isHovered ? 'blur(10px)' : 'none',
                          boxShadow: isHovered ? '0 3px 8px rgba(0,0,0,0.2)' : '0 2px 6px rgba(0,0,0,0.1)'
                        }}
                      >
                        <Icon sx={{ 
                          color: '#ffffff', 
                          fontSize: 17,
                          filter: isHovered ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))' : 'none'
                        }} />
                      </Box>
                    </Box>
                    
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: '1rem',
                        color: isHovered ? '#ffffff' : '#2c2c2c',
                        lineHeight: 1.3,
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