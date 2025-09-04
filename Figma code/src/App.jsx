import { useState, useEffect, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  useMediaQuery,
  Fab,
  Zoom
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Warehouse,
  People,
  ShoppingCart,
  AccountBalance,
  Store,
  PersonAdd,
  Analytics,
  Storage,
  Settings,
  Menu as MenuIcon,
  Logout,
  Add as AddIcon,
  Phone as PhoneIcon,
  Copyright as CopyrightIcon,
  ArrowBack
} from "@mui/icons-material";

// Import the mild background pattern
import backgroundPattern from "figma:asset/ef2b339b15259685fd0433b926de6fbe47c4e224.png";

// Import all component modules
import { CleanProfessionalDashboard } from './components/CleanProfessionalDashboard.jsx';
import { WarehouseManagement } from './components/WarehouseManagement.jsx';
import { CRMManagement } from './components/CRMManagement.jsx';
import { SalesManagement } from './components/SalesManagement.jsx';
import { FinanceManagement } from './components/FinanceManagement.jsx';
import { StoreManagement } from './components/StoreManagement.jsx';
import { HRManagement } from './components/HRManagement.jsx';
import { AnalyticalManagement } from './components/AnalyticalManagement.jsx';
import { MasterManagement } from './components/MasterManagement.jsx';
import { AdvancedSettings } from './components/AdvancedSettings.jsx';

// Create Material UI theme with Roboto font
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
  colorSchemes: {
    light: {
      palette: {
        mode: "light",
        primary: {
          main: "#42a5f5", // Soft blue like in the tile
          contrastText: "#ffffff",
        },
        secondary: {
          main: "#90caf9", // Light blue secondary
          contrastText: "#1a1a1a",
        },
        background: {
          default: "#f8f9fa", // Very light gray background
          paper: "#ffffff",
        },
        text: {
          primary: "#2c2c2c", // Soft dark gray for readability
          secondary: "#666666", // Medium gray
        },
        divider: "rgba(0, 0, 0, 0.06)",
        error: {
          main: "#f44336", // Soft red
          contrastText: "#ffffff",
        },
        warning: {
          main: "#ff9800", // Soft orange
          contrastText: "#ffffff",
        },
        info: {
          main: "#2196f3", // Clean blue
          contrastText: "#ffffff",
        },
        success: {
          main: "#4caf50", // Soft green
          contrastText: "#ffffff",
        },
        grey: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#eeeeee",
          300: "#e0e0e0",
          400: "#bdbdbd",
          500: "#9e9e9e",
          600: "#757575",
          700: "#616161",
          800: "#424242",
          900: "#212121",
        },
      },
    },
    dark: {
      palette: {
        mode: "dark",
        primary: {
          main: "#64b5f6",
          contrastText: "#ffffff",
        },
        secondary: {
          main: "#81c784",
          contrastText: "#ffffff",
        },
        background: {
          default: "#1a1a1a",
          paper: "#2d2d2d",
        },
        text: {
          primary: "#ffffff",
          secondary: "#cccccc",
        },
        divider: "rgba(255, 255, 255, 0.08)",
        error: {
          main: "#f44336",
          contrastText: "#ffffff",
        },
      },
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    fontSize: 14,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: {
      fontSize: "2rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h2: {
      fontSize: "1.75rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: "1.25rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: "1.125rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.6,
    },
    body2: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: 1.6,
    },
    caption: {
      fontSize: "0.75rem",
      fontWeight: 400,
      lineHeight: 1.5,
    },
    button: {
      fontSize: "0.875rem",
      fontWeight: 500,
      lineHeight: 1.5,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "@import": "url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700&display=swap')",
        html: {
          fontSize: "16px",
        },
        body: {
          fontSize: "1rem",
          fontWeight: 400,
          lineHeight: 1.6,
          fontFamily: "Roboto, Arial, sans-serif",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          textTransform: "none",
          fontSize: "0.875rem",
          fontWeight: 500,
          padding: "10px 20px",
          boxShadow: "none",
          minHeight: "40px",
          "&:hover": {
            boxShadow: "0 2px 8px rgba(66, 165, 245, 0.15)",
          },
        },
        containedPrimary: {
          backgroundColor: "#42a5f5",
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#2196f3",
            boxShadow: "0 4px 12px rgba(66, 165, 245, 0.25)",
          },
          "&:active": {
            backgroundColor: "#1e88e5",
          },
        },
        containedSecondary: {
          backgroundColor: "#90caf9",
          color: "#1a1a1a",
          "&:hover": {
            backgroundColor: "#64b5f6",
            boxShadow: "0 4px 12px rgba(144, 202, 249, 0.25)",
          },
        },
        outlined: {
          borderColor: "#42a5f5",
          color: "#42a5f5",
          backgroundColor: "transparent",
          "&:hover": {
            backgroundColor: "rgba(66, 165, 245, 0.04)",
            borderColor: "#2196f3",
          },
        },
        text: {
          color: "#42a5f5",
          "&:hover": {
            backgroundColor: "rgba(66, 165, 245, 0.04)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          padding: "8px",
          "&:hover": {
            backgroundColor: "rgba(66, 165, 245, 0.08)",
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#ffffff",
          borderRight: "1px solid #e0e0e0",
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          color: "#2c2c2c",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
          backgroundImage: "none",
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: "56px !important",
          "@media (min-width: 600px)": {
            minHeight: "56px !important",
          },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: "4px 8px",
          minHeight: 48,
          fontSize: "0.875rem",
          "&.Mui-selected": {
            backgroundColor: "#42a5f5",
            color: "#ffffff",
            "& .MuiListItemIcon-root": {
              color: "#ffffff",
            },
            "&:hover": {
              backgroundColor: "#2196f3",
            },
          },
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        },
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          color: "inherit",
          minWidth: 40,
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: "#42a5f5",
          color: "#ffffff",
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          border: "1px solid #f0f0f0",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          padding: "12px 16px",
          lineHeight: 1.5,
          borderBottom: "1px solid #e0e0e0",
          fontWeight: 500,
        },
        head: {
          fontSize: "0.9375rem",
          fontWeight: 600,
          padding: "16px 16px",
          backgroundColor: "#f8f9fa",
          lineHeight: 1.4,
          color: "#1a1a1a",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "rgba(66, 165, 245, 0.04)",
          },
          minHeight: "56px",
          "& .MuiTableCell-root": {
            minHeight: "56px",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiInputBase-root": {
            fontSize: "0.875rem",
            minHeight: "40px",
          },
          "& .MuiInputLabel-root": {
            fontSize: "0.875rem",
          },
          "& .MuiFormHelperText-root": {
            fontSize: "0.75rem",
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          minHeight: "40px",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: "Roboto, Arial, sans-serif",
        },
      },
    },
  },
});

const drawerWidth = 280;
const collapsedDrawerWidth = 64;

const menuItems = [
  {
    id: "dashboards",
    label: "Dashboards",
    icon: DashboardIcon,
    path: "/",
  },
  { id: "warehouse", label: "Warehouse", icon: Warehouse, path: "/warehouse" },
  { id: "crm", label: "CRM", icon: People, path: "/crm" },
  { id: "sales", label: "Sales", icon: ShoppingCart, path: "/sales" },
  { id: "finance", label: "Finance", icon: AccountBalance, path: "/finance" },
  { id: "store", label: "Store", icon: Store, path: "/store" },
  { id: "hr", label: "HR", icon: PersonAdd, path: "/hr" },
  { id: "analytical", label: "Analytical", icon: Analytics, path: "/analytical" },
  { id: "master", label: "Master", icon: Storage, path: "/master" },
  { id: "settings", label: "Settings", icon: Settings, path: "/settings" },
];

// Main App Layout Component
function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showLRForm, setShowLRForm] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const [isInSubModule, setIsInSubModule] = useState(false);
  const [navigationState, setNavigationState] = useState({
    breadcrumbs: [],
    canGoBack: false,
    onBack: null
  });
  
  // Comprehensive theme state management
  const [themeSettings, setThemeSettings] = useState(() => {
    const savedSettings = localStorage.getItem('gpretail-theme-settings');
    return savedSettings ? JSON.parse(savedSettings) : {
      variant: 'best',
      mode: 'light',
      highContrast: false,
      reducedMotion: false
    };
  });
  
  const isMobile = useMediaQuery("(max-width: 768px)");

  // Get current page from location
  const getCurrentPage = () => {
    const path = location.pathname;
    const menuItem = menuItems.find(item => item.path === path);
    return menuItem ? menuItem.id : "dashboards";
  };

  const currentPage = getCurrentPage();

  // Update localStorage when theme settings change
  useEffect(() => {
    localStorage.setItem('gpretail-theme-settings', JSON.stringify(themeSettings));
  }, [themeSettings]);

  const updateThemeSettings = (newSettings) => {
    setThemeSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  // Memoize the navigation handler to prevent infinite re-renders
  const handleNavigation = useCallback((navState) => {
    setNavigationState(navState);
    setIsInSubModule(navState.breadcrumbs.length > 1);
  }, []);

  // Enhanced back navigation handler that uses the onBack callback if available
  const handleBackNavigation = useCallback(() => {
    if (navigationState.onBack) {
      navigationState.onBack();
    } else if (navigationState.canGoBack) {
      setNavigationState({
        breadcrumbs: [],
        canGoBack: false,
        onBack: null
      });
      setIsInSubModule(false);
    }
  }, [navigationState.onBack, navigationState.canGoBack]);

  // Enhanced breadcrumb navigation handler with proper onBack calling
  const handleBreadcrumbClick = useCallback((breadcrumbIndex) => {
    const breadcrumbs = navigationState.breadcrumbs;
    
    if (breadcrumbIndex === 0) {
      // Navigate back to CRM main menu - call the onBack handler FIRST
      if (navigationState.onBack) {
        navigationState.onBack(); // This will reset CRMManagement to show main menu
      }
      
      // Then reset the navigation state
      setNavigationState({
        breadcrumbs: [],
        canGoBack: false,
        onBack: null
      });
      setIsInSubModule(false);
    } else if (breadcrumbIndex === 1 && breadcrumbs.length > 2) {
      // Navigate to Customer Management main page (from Add/Edit Customer)
      const newBreadcrumbs = breadcrumbs.slice(0, 2); // Keep only "CRM Menus" and "Customer Management"
      setNavigationState(prev => ({
        ...prev,
        breadcrumbs: newBreadcrumbs,
        onBack: prev.onBack // Preserve the onBack handler
      }));
      
      // Trigger the back navigation in the customer management component
      if (navigationState.onBack) {
        navigationState.onBack();
      }
    }
    // Add more levels as needed in the future
  }, [navigationState.breadcrumbs, navigationState.onBack]);

  // Determine sidebar state
  const isExpanded = isMobile ? drawerOpen : drawerOpen || sidebarHovered;
  const sidebarWidth = isExpanded ? drawerWidth : collapsedDrawerWidth;

  const renderPage = () => {
    switch (currentPage) {
      case "dashboards":
        return <CleanProfessionalDashboard themeSettings={themeSettings} />;

      case "warehouse":
        return (
          <WarehouseManagement onShowLRForm={setShowLRForm} themeSettings={themeSettings} />
        );

      case "crm":
        return <CRMManagement 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "sales":
        return <SalesManagement themeSettings={themeSettings} />;

      case "finance":
        return <FinanceManagement themeSettings={themeSettings} />;

      case "store":
        return <StoreManagement themeSettings={themeSettings} />;

      case "hr":
        return <HRManagement themeSettings={themeSettings} />;

      case "analytical":
        return <AnalyticalManagement themeSettings={themeSettings} />;

      case "master":
        return (
          <MasterManagement
            title="Master Data Management"
            description="Central data configuration and management"
            themeSettings={themeSettings}
            features={[
              "Product master data and catalog management",
              "Customer and vendor master records",
              "Price lists and discount management",
              "Tax configuration and rate management",
              "User roles and permission management",
              "System configuration and parameters",
            ]}
          />
        );

      case "settings":
        return <AdvancedSettings 
          themeSettings={themeSettings} 
          onThemeSettingsUpdate={updateThemeSettings} 
        />;

      default:
        return <CleanProfessionalDashboard themeSettings={themeSettings} />;
    }
  };

  const drawer = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
      onMouseEnter={() =>
        !isMobile && !drawerOpen && setSidebarHovered(true)
      }
      onMouseLeave={() =>
        !isMobile && !drawerOpen && setSidebarHovered(false)
      }
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          borderBottom: "1px solid #e2e8f0",
          minHeight: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: isExpanded ? "space-between" : "center",
        }}
      >
        {isExpanded ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                backgroundColor: "#42a5f5",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Warehouse sx={{ color: "#ffffff", fontSize: 18 }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: "#2c2c2c",
                  lineHeight: 1.2,
                }}
              >
                GpRetail
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#666666",
                  lineHeight: 1,
                }}
              >
                Textile Billing
              </Typography>
            </Box>
          </Box>
        ) : (
          <Box
            sx={{
              width: 36,
              height: 36,
              backgroundColor: "#42a5f5",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Warehouse sx={{ color: "#ffffff", fontSize: 18 }} />
          </Box>
        )}

        {/* Toggle button - only show on desktop when expanded or mobile */}
        {(isMobile || isExpanded) && (
          <IconButton
            onClick={handleDrawerToggle}
            size="small"
            sx={{
              color: "#666666",
              "&:hover": {
                backgroundColor: "rgba(66, 165, 245, 0.08)",
              },
            }}
          >
            <MenuIcon sx={{ fontSize: 20 }} />
          </IconButton>
        )}
      </Box>

      {/* Navigation Menu */}
      <Box
        sx={{
          flex: 1,
          py: 1.5,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <List sx={{ px: 1 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  selected={isActive}
                  onClick={() => {
                    navigate(item.path);
                    setIsInSubModule(false);
                    setNavigationState({ breadcrumbs: [], canGoBack: false, onBack: null });
                    if (isMobile) {
                      setDrawerOpen(false);
                    }
                  }}
                  sx={{
                    justifyContent: isExpanded ? "flex-start" : "center",
                    px: isExpanded ? 2.5 : 1.5,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: isExpanded ? 44 : "auto",
                      justifyContent: "center",
                    }}
                  >
                    <Icon sx={{ fontSize: 22 }} />
                  </ListItemIcon>
                  {isExpanded && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: "0.875rem",
                        fontWeight: 500,
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          borderTop: "1px solid #e0e0e0",
          p: 2,
        }}
      >
        {isExpanded ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: "0.875rem",
                flexShrink: 0,
              }}
            >
              GP
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  lineHeight: 1.2,
                }}
                noWrap
              >
                Admin User
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#666666",
                  lineHeight: 1,
                }}
                noWrap
              >
                admin@gpretail.com
              </Typography>
            </Box>
            <IconButton
              size="small"
              sx={{
                color: "#666666",
              }}
            >
              <Logout sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        ) : (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: "0.875rem",
              }}
            >
              GP
            </Avatar>
          </Box>
        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? drawerOpen : true}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          width: sidebarWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: sidebarWidth,
            boxSizing: "border-box",
            transition: theme.transitions.create("width", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
            overflowX: "hidden",
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          overflow: "hidden",
          transition: theme.transitions.create(["margin", "width"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
        {/* Enhanced Header with Back Arrow on Right Side - Only show when in sub-modules */}
        {isInSubModule && (
          <AppBar position="static" elevation={0}>
            <Toolbar sx={{ py: 1.5, minHeight: '56px !important', px: 2 }}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                width: '100%'
              }}>
                {/* Custom Breadcrumb with Forward Slashes */}
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  fontSize: '0.875rem' 
                }}>
                  {navigationState.breadcrumbs.map((crumb, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
                      {index === 0 ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <People sx={{ fontSize: 18, color: '#42a5f5' }} />
                          <Typography
                            component="span"
                            onClick={() => handleBreadcrumbClick(index)}
                            sx={{
                              color: '#42a5f5',
                              fontWeight: 500,
                              cursor: 'pointer',
                              textDecoration: 'none',
                              fontSize: '0.9375rem',
                              '&:hover': {
                                textDecoration: 'underline'
                              }
                            }}
                          >
                            {crumb}
                          </Typography>
                        </Box>
                      ) : (
                        <Typography
                          component="span"
                          sx={{
                            color: index === navigationState.breadcrumbs.length - 1 ? '#2c2c2c' : '#42a5f5',
                            fontWeight: index === navigationState.breadcrumbs.length - 1 ? 600 : 500,
                            cursor: index === navigationState.breadcrumbs.length - 1 ? 'default' : 'pointer',
                            fontSize: '0.9375rem',
                            '&:hover': index !== navigationState.breadcrumbs.length - 1 ? {
                              textDecoration: 'underline'
                            } : {}
                          }}
                          onClick={index !== navigationState.breadcrumbs.length - 1 ? 
                            () => handleBreadcrumbClick(index) : undefined
                          }
                        >
                          {crumb}
                        </Typography>
                      )}
                      
                      {/* Add forward slash separator except for the last item */}
                      {index < navigationState.breadcrumbs.length - 1 && (
                        <Typography
                          component="span"
                          sx={{
                            mx: 1.25,
                            color: '#666666',
                            fontSize: '0.9375rem',
                            fontWeight: 400
                          }}
                        >
                          /
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>

                {/* Back Button on Right Side - Larger Size with Working Functionality */}
                <IconButton
                  onClick={handleBackNavigation}
                  size="medium"
                  sx={{ 
                    p: 0.75,
                    backgroundColor: 'rgba(66, 165, 245, 0.08)',
                    border: '1px solid rgba(66, 165, 245, 0.2)',
                    '&:hover': {
                      backgroundColor: 'rgba(66, 165, 245, 0.15)',
                      borderColor: 'rgba(66, 165, 245, 0.3)',
                    },
                    '& .MuiSvgIcon-root': { 
                      fontSize: 24,
                      color: '#42a5f5'
                    }
                  }}
                >
                  <ArrowBack />
                </IconButton>
              </Box>
            </Toolbar>
          </AppBar>
        )}

        {/* Regular Header - Only show when NOT in sub-modules */}
        {!isInSubModule && (
          <AppBar position="static" elevation={0}>
            <Toolbar sx={{ py: 0.5, minHeight: '40px !important', px: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  flexGrow: 1,
                }}
              >
                {isMobile && (
                  <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                    sx={{ 
                      mr: 1,
                      p: 0.5,
                      '& .MuiSvgIcon-root': { fontSize: 18 }
                    }}
                  >
                    <MenuIcon />
                  </IconButton>
                )}
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 500,
                      textTransform: "capitalize",
                      fontSize: "0.875rem",
                      lineHeight: 1.2,
                      mb: 0
                    }}
                  >
                    {currentPage}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#666666",
                      fontSize: "0.75rem",
                      lineHeight: 1.2,
                      mt: 0
                    }}
                  >
                    Manage your textile business
                  </Typography>
                </Box>
              </Box>
              
              {/* Company Information - Only in regular header */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: "0.7rem",
                  color: "#666666",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                >
                  <CopyrightIcon sx={{ fontSize: 10 }} />
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 400,
                      color: "#666666",
                      whiteSpace: "nowrap",
                    }}
                  >
                    GPSYSTEM SOLUTION PVT LTD.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                >
                  <PhoneIcon sx={{ fontSize: 10 }} />
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 400,
                      color: "#666666",
                      whiteSpace: "nowrap",
                    }}
                  >
                    +91 78680 95100
                  </Typography>
                </Box>
              </Box>
            </Toolbar>
          </AppBar>
        )}

        {/* Enhanced Page Content - Better sizing for visibility */}
        <Box
          sx={{
            flexGrow: 1,
            p: isInSubModule ? 0 : 1.5,
            backgroundColor: "#f8f9fa",
            backgroundImage: !isInSubModule ? `url(${backgroundPattern})` : 'none',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            minHeight: 0,
            overflow: "hidden",
            position: "relative",
            "&::before": !isInSubModule ? {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(248, 249, 250, 0.85)",
              pointerEvents: "none",
              zIndex: 0,
            } : {},
          }}
        >
          <Box sx={{ 
            position: "relative", 
            zIndex: 1, 
            height: "100%",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column"
          }}>
            {renderPage()}
          </Box>
          
          {/* Floating Action Button - Hide in sub-modules */}
          {!isInSubModule && (
            <Zoom in={true} timeout={300}>
              <Fab
                color="primary"
                aria-label="add"
                sx={{
                  position: "fixed",
                  bottom: 24,
                  right: 24,
                  zIndex: 1000,
                  width: 48,
                  height: 48,
                }}
              >
                <AddIcon sx={{ fontSize: 20 }} />
              </Fab>
            </Zoom>
          )}
        </Box>
      </Box>
    </Box>
  );
}

// Main App Component with Router
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/*" element={<AppLayout />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}