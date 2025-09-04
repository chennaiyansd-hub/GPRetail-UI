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
  Storage,
  Dashboard as DashboardIcon,
  Inventory2 as ProductIcon,
  Loyalty as BrandIcon,
  Receipt as TaxIcon,
  Category as ItemIcon,
  Business as SupplierIcon,
  Person as AgentIcon,
  LocalShipping as TransportIcon,
  Settings as ConfigurationIcon,
  Tune as ProductAttributesIcon,
  FilterAlt as AttributeFilterIcon,
  PersonOutline,
  BarChart,
  ArrowBack
} from '@mui/icons-material';

// Import submodule components
import { MasterDashboard } from './master/MasterDashboard.jsx';

// Master Sub-Module Components based on user requirements
const ProductDashboard = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Product Dashboard</Typography>
    <Typography>Comprehensive product overview and analytics dashboard</Typography>
  </Box>
);

const Product = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Product</Typography>
    <Typography>Complete product catalog and inventory management</Typography>
  </Box>
);

const Brand = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Brand</Typography>
    <Typography>Brand registry, settings, and management</Typography>
  </Box>
);

const Tax = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Tax</Typography>
    <Typography>Tax configuration, rates, and GST settings</Typography>
  </Box>
);

const Item = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Item</Typography>
    <Typography>Item master data and categories management</Typography>
  </Box>
);

const Supplier = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Supplier</Typography>
    <Typography>Supplier database and vendor management</Typography>
  </Box>
);

const Agent = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Agent</Typography>
    <Typography>Sales agents and commission management</Typography>
  </Box>
);

const Transport = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Transport</Typography>
    <Typography>Transport partners and logistics management</Typography>
  </Box>
);

const Configuration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Configuration</Typography>
    <Typography>System configuration and parameters</Typography>
  </Box>
);

const ProductAttributes = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Product Attributes</Typography>
    <Typography>Define product attributes and specifications</Typography>
  </Box>
);

const AttributeFilter = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Attribute Filter</Typography>
    <Typography>Filter configurations for product search</Typography>
  </Box>
);

const ProductPersonalization = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Product Personalization</Typography>
    <Typography>Customize product dashboard and preferences</Typography>
  </Box>
);

const ProductReports = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Product Reports</Typography>
    <Typography>Generate comprehensive product reports</Typography>
  </Box>
);

const ProductSettings = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Product Settings</Typography>
    <Typography>Configure product system parameters</Typography>
  </Box>
);

// Master Sub-Modules Array - Exact same design as Warehouse with Master-specific functions
const masterSubModules = [
  {
    id: 'product-dashboard',
    title: 'Product Dashboard',
    icon: DashboardIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: ProductDashboard
  },
  {
    id: 'product',
    title: 'Product',
    icon: ProductIcon,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: Product
  },
  {
    id: 'brand',
    title: 'Brand',
    icon: BrandIcon,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: Brand
  },
  {
    id: 'tax',
    title: 'Tax',
    icon: TaxIcon,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: Tax
  },
  {
    id: 'item',
    title: 'Item',
    icon: ItemIcon,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: Item
  },
  {
    id: 'supplier',
    title: 'Supplier',
    icon: SupplierIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: Supplier
  },
  {
    id: 'agent',
    title: 'Agent',
    icon: AgentIcon,
    color: '#fdcb6e', // Yellow
    bgColor: 'rgba(253, 203, 110, 0.1)',
    component: Agent
  },
  {
    id: 'transport',
    title: 'Transport',
    icon: TransportIcon,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: Transport
  },
  {
    id: 'configuration',
    title: 'Configuration',
    icon: ConfigurationIcon,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: Configuration
  },
  {
    id: 'product-attributes',
    title: 'Product Attributes',
    icon: ProductAttributesIcon,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: ProductAttributes
  },
  {
    id: 'attribute-filter',
    title: 'Attribute Filter',
    icon: AttributeFilterIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: AttributeFilter
  },
  {
    id: 'product-personalization',
    title: 'Product Personalization',
    icon: PersonOutline,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: ProductPersonalization
  },
  {
    id: 'product-reports',
    title: 'Product Reports',
    icon: BarChart,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: ProductReports
  },
  {
    id: 'product-settings',
    title: 'Product Settings',
    icon: ConfigurationIcon,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: ProductSettings
  }
];

export function MasterManagement({ themeSettings, onSubModuleChange, onNavigationChange }) {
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
    // Reset navigation state when going back to main Master menu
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
    const selectedModule = masterSubModules.find(module => module.id === activeModule);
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
  if (activeModule && ['product'].includes(activeModule)) {
    const selectedModule = masterSubModules.find(module => module.id === activeModule);
    const Component = selectedModule?.component || ProductDashboard;
    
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
                <Storage sx={{ fontSize: 16 }} />
                Master Menus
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

  // Main Master menu view - Beautiful tile design matching Warehouse exactly
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* Master Sub-Modules Grid - Beautiful tile design exactly like Warehouse */}
      <Grid container spacing={3}>
        {masterSubModules.map((module, index) => {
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