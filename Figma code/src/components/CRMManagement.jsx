import { useState, useCallback } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Fade
} from '@mui/material';
import {
  People,
  TrendingUp,
  Assignment,
  Phone,
  Store,
  Analytics,
  Settings,
  Support,
  LocalOffer,
  Loyalty,
  Map, // Changed from Territory to Map
  CalendarToday,
  Assessment,
  ContactSupport,
  Star,
  CheckCircle,
  Schedule
} from '@mui/icons-material';

// Import CRM component modules
import { CRMDashboard } from './crm/CRMDashboard.jsx';
import { CustomerManagement } from './crm/CustomerManagement.jsx';
import { LeadOrders } from './crm/LeadOrders.jsx'; // Import the new Lead Orders component
import { LeadManagement } from './crm/LeadManagement.jsx';
import { SalesPipeline } from './crm/SalesPipeline.jsx';
import { QuotationManagement } from './crm/QuotationManagement.jsx';
import { ContactLog } from './crm/ContactLog.jsx';
import { CustomerOrders } from './crm/CustomerOrders.jsx';
import { CustomerAnalytics } from './crm/CustomerAnalytics.jsx';
import { CustomerSupport } from './crm/CustomerSupport.jsx';
import { LoyaltyPrograms } from './crm/LoyaltyPrograms.jsx';
import { TerritoryManagement } from './crm/TerritoryManagement.jsx';
import { CustomerVisits } from './crm/CustomerVisits.jsx';
import { SampleManagement } from './crm/SampleManagement.jsx';
import { SeasonalCollections } from './crm/SeasonalCollections.jsx';
import { CustomerSegmentation } from './crm/CustomerSegmentation.jsx';
import { CRMReports } from './crm/CRMReports.jsx';
import { CRMSettings } from './crm/CRMSettings.jsx';

const crmModules = [
  {
    id: 'dashboard',
    title: 'CRM Dashboard',
    icon: Analytics,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: CRMDashboard
  },
  {
    id: 'customers',
    title: 'Customer Management',
    icon: People,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: CustomerManagement
  },
  {
    id: 'lead-orders', // New Lead Orders module
    title: 'Lead Orders',
    icon: TrendingUp,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: LeadOrders
  },
  {
    id: 'leads',
    title: 'Lead Management',
    icon: Star,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: LeadManagement
  },
  {
    id: 'pipeline',
    title: 'Sales Pipeline',
    icon: TrendingUp,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: SalesPipeline
  },
  {
    id: 'quotations',
    title: 'Quotation Management',
    icon: Assignment,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: QuotationManagement
  },
  {
    id: 'contact-log',
    title: 'Contact Log',
    icon: Phone,
    color: '#fdcb6e', // Yellow
    bgColor: 'rgba(253, 203, 110, 0.1)',
    component: ContactLog
  },
  {
    id: 'orders',
    title: 'Customer Orders',
    icon: Store,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: CustomerOrders
  },
  {
    id: 'analytics',
    title: 'Customer Analytics',
    icon: Analytics,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: CustomerAnalytics
  },
  {
    id: 'support',
    title: 'Customer Support',
    icon: Support,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: CustomerSupport
  },
  {
    id: 'loyalty',
    title: 'Loyalty Programs',
    icon: Loyalty,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: LoyaltyPrograms
  },
  {
    id: 'territory',
    title: 'Territory Management',
    icon: Map, // Changed from Territory to Map
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: TerritoryManagement
  },
  {
    id: 'visits',
    title: 'Customer Visits',
    icon: CalendarToday,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: CustomerVisits
  },
  {
    id: 'samples',
    title: 'Sample Management',
    icon: LocalOffer,
    color: '#e17055', // Orange/Red
    bgColor: 'rgba(225, 112, 85, 0.1)',
    component: SampleManagement
  },
  {
    id: 'collections',
    title: 'Seasonal Collections',
    icon: Schedule,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: SeasonalCollections
  },
  {
    id: 'segmentation',
    title: 'Customer Segmentation',
    icon: CheckCircle,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: CustomerSegmentation
  },
  {
    id: 'reports',
    title: 'CRM Reports',
    icon: Assessment,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: CRMReports
  },
  {
    id: 'settings',
    title: 'CRM Settings',
    icon: Settings,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: CRMSettings
  }
];

export function CRMManagement({ themeSettings, onSubModuleChange, onNavigationChange }) {
  const [currentModule, setCurrentModule] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleModuleClick = useCallback((moduleId) => {
    setCurrentModule(moduleId);
    if (onSubModuleChange) {
      onSubModuleChange(true);
    }
  }, [onSubModuleChange]);

  const handleBackToMain = useCallback(() => {
    setCurrentModule(null);
    if (onSubModuleChange) {
      onSubModuleChange(false);
    }
    // Reset navigation state when going back to main CRM menu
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
  if (currentModule) {
    const selectedModule = crmModules.find(m => m.id === currentModule);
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

  // Main CRM menu view - Beautiful tile design matching Sales
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* CRM Sub-Modules Grid - Beautiful tile design like Sales */}
      <Grid container spacing={3}>
        {crmModules.map((module, index) => {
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