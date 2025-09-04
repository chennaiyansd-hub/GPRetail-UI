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
  Analytics,
  Dashboard as DashboardIcon,
  TrendingUp,
  Assessment,
  BarChart,
  ShowChart,
  Timeline,
  Insights,
  Speed,
  Visibility,
  GetApp,
  Settings,
  Tune,
  ArrowBack,
  TableChart,
  PersonOutline,
  Image,
  Compare,
  Autorenew,
  ShoppingCart,
  CompareArrows,
  Inventory,
  AccountBalance,
  Assignment,
  Build
} from '@mui/icons-material';

// Analytical Sub-Module Components based on user requirements
const AnalyticalDashboard = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Analytical Dashboard</Typography>
    <Typography>Comprehensive analytical overview and business intelligence dashboard</Typography>
  </Box>
);

const IntelligentStockAnalyzer = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Intelligent Stock Analyzer</Typography>
    <Typography>Advanced stock analysis and inventory intelligence</Typography>
  </Box>
);

const IntelligentPurchaseAnalyzer = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Intelligent Purchase Analyzer</Typography>
    <Typography>Smart purchase analysis and procurement insights</Typography>
  </Box>
);

const IntelligentPurchaseReturn = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Intelligent Purchase Return</Typography>
    <Typography>Analyze purchase returns and return patterns</Typography>
  </Box>
);

const IntelligentSalesAnalyzer = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Intelligent Sales Analyzer</Typography>
    <Typography>Advanced sales performance analysis and insights</Typography>
  </Box>
);

const SalesComparer = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Sales Comparer</Typography>
    <Typography>Compare sales performance across periods and metrics</Typography>
  </Box>
);

const SalesVsPurchase = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Sales Vs Purchase</Typography>
    <Typography>Analyze sales versus purchase performance</Typography>
  </Box>
);

const SalesVsStock = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Sales Vs Stock</Typography>
    <Typography>Compare sales performance against stock levels</Typography>
  </Box>
);

const StockMarkerAnalyzer = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Stock Marker Analyzer</Typography>
    <Typography>Analyze stock markers and inventory indicators</Typography>
  </Box>
);

const RevenueGeneration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Revenue Generation</Typography>
    <Typography>Track and analyze revenue generation patterns</Typography>
  </Box>
);

const ReorderStatus = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Reorder Status</Typography>
    <Typography>Monitor reorder points and inventory status</Typography>
  </Box>
);

const ReportBuilder = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Report Builder</Typography>
    <Typography>Build custom analytical reports and dashboards</Typography>
  </Box>
);

const ImageGallery = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Image Gallery</Typography>
    <Typography>Visual data gallery and image analytics</Typography>
  </Box>
);

const PurchasePlanner = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Purchase Planner</Typography>
    <Typography>Plan and optimize purchase decisions</Typography>
  </Box>
);

const AnalyticalReports = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Analytical Reports</Typography>
    <Typography>Generate comprehensive analytical reports</Typography>
  </Box>
);

const AnalyticalPersonalization = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Analytical Personalization</Typography>
    <Typography>Customize analytical dashboard and preferences</Typography>
  </Box>
);

const AnalyticalSettings = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Analytical Settings</Typography>
    <Typography>Configure analytical system parameters</Typography>
  </Box>
);

// Analytical Sub-Modules Array - Exact same design as Warehouse with Analytical-specific functions
const analyticalSubModules = [
  {
    id: 'analytical-dashboard',
    title: 'Analytical Dashboard',
    icon: DashboardIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: AnalyticalDashboard
  },
  {
    id: 'intelligent-stock-analyzer',
    title: 'Intelligent Stock Analyzer',
    icon: BarChart,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: IntelligentStockAnalyzer
  },
  {
    id: 'intelligent-purchase-analyzer',
    title: 'Intelligent Purchase Analyzer',
    icon: ShoppingCart,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: IntelligentPurchaseAnalyzer
  },
  {
    id: 'intelligent-purchase-return',
    title: 'Intelligent Purchase Return',
    icon: Autorenew,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: IntelligentPurchaseReturn
  },
  {
    id: 'intelligent-sales-analyzer',
    title: 'Intelligent Sales Analyzer',
    icon: TrendingUp,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: IntelligentSalesAnalyzer
  },
  {
    id: 'sales-comparer',
    title: 'Sales Comparer',
    icon: Compare,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: SalesComparer
  },
  {
    id: 'sales-vs-purchase',
    title: 'Sales Vs Purchase',
    icon: CompareArrows,
    color: '#fdcb6e', // Yellow
    bgColor: 'rgba(253, 203, 110, 0.1)',
    component: SalesVsPurchase
  },
  {
    id: 'sales-vs-stock',
    title: 'Sales Vs Stock',
    icon: Inventory,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: SalesVsStock
  },
  {
    id: 'stock-marker-analyzer',
    title: 'Stock Marker Analyzer',
    icon: Insights,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: StockMarkerAnalyzer
  },
  {
    id: 'revenue-generation',
    title: 'Revenue Generation',
    icon: AccountBalance,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: RevenueGeneration
  },
  {
    id: 'reorder-status',
    title: 'Reorder Status',
    icon: Timeline,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: ReorderStatus
  },
  {
    id: 'report-builder',
    title: 'Report Builder',
    icon: Build,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: ReportBuilder
  },
  {
    id: 'image-gallery',
    title: 'Image Gallery',
    icon: Image,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: ImageGallery
  },
  {
    id: 'purchase-planner',
    title: 'Purchase Planner',
    icon: Assignment,
    color: '#e17055', // Orange/Red
    bgColor: 'rgba(225, 112, 85, 0.1)',
    component: PurchasePlanner
  },
  {
    id: 'analytical-reports',
    title: 'Analytical Reports',
    icon: Assessment,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: AnalyticalReports
  },
  {
    id: 'analytical-personalization',
    title: 'Analytical Personalization',
    icon: PersonOutline,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: AnalyticalPersonalization
  },
  {
    id: 'analytical-settings',
    title: 'Analytical Settings',
    icon: Settings,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: AnalyticalSettings
  }
];

export function AnalyticalManagement({ themeSettings, onSubModuleChange, onNavigationChange }) {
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
    // Reset navigation state when going back to main Analytical menu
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
    const selectedModule = analyticalSubModules.find(module => module.id === activeModule);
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
  if (activeModule && ['analytical-dashboard'].includes(activeModule)) {
    const selectedModule = analyticalSubModules.find(module => module.id === activeModule);
    const Component = selectedModule?.component || AnalyticalDashboard;
    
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
                <Analytics sx={{ fontSize: 16 }} />
                Analytical Menus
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

  // Main Analytical menu view - Beautiful tile design matching Warehouse exactly
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* Analytical Sub-Modules Grid - Beautiful tile design exactly like Warehouse */}
      <Grid container spacing={3}>
        {analyticalSubModules.map((module, index) => {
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