import { useState, useEffect, useCallback } from "react";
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
  Fab,
  Zoom,
  useMediaQuery as muiUseMediaQuery,
  Menu,
  MenuItem,
  Popover,
  Badge,
  Divider,
  ListItemAvatar,
  Chip
} from "@mui/material";
// Removed MUI X DatePickers imports to fix build errors
// These were not being used in this component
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
  ArrowBack,
  Mail as MailIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  AccountCircle,
  SettingsOutlined,
  NotificationImportant,
  ShoppingBag,
  TrendingUp,
  Warning,
  CheckCircle,
  Info as InfoIcon,
  VpnKey as LicenseIcon,
  Business as BusinessIcon,
  Support as SupportIcon
} from "@mui/icons-material";

// Import the mild background pattern
import backgroundPattern from "figma:asset/ef2b339b15259685fd0433b926de6fbe47c4e224.png";
// Import the enhanced sales header reference
import salesHeaderReference from 'figma:asset/ea4c99814635e6a18be2f052b2be2c13e5939931.png';

// Import all component modules
import { CleanProfessionalDashboard } from './components/CleanProfessionalDashboard';
import { WarehouseManagementNew } from './components/WarehouseManagementNew';
import { CRMManagement } from './components/CRMManagement';
import { SalesManagement } from './components/SalesManagement';
import { FinanceManagement } from './components/FinanceManagement';
import { StoreManagement } from './components/StoreManagement';
import { HRManagement } from './components/HRManagement';
import { AnalyticalManagement } from './components/AnalyticalManagement';
import { MasterManagement } from './components/MasterManagement';
import { AdvancedSettings } from './components/AdvancedSettings';

// Create Material UI theme integrated with Tailwind V4 CSS variables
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
    fontSize: 14, // Enhanced base font size for better readability
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: {
      fontSize: "2rem", // Enhanced heading sizes
      fontWeight: 600,
      lineHeight: 1.4,
      color: "var(--color-foreground)",
    },
    h2: {
      fontSize: "1.75rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: "var(--color-foreground)",
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: "var(--color-foreground)",
    },
    h4: {
      fontSize: "1.25rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: "var(--color-foreground)",
    },
    h6: {
      fontSize: "1.125rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: "var(--color-foreground)",
    },
    body1: {
      fontSize: "1rem", // Enhanced body text size
      fontWeight: 400,
      lineHeight: 1.6, // Better line height for readability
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
      fontSize: "0.875rem", // Enhanced button font size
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
        html: {
          fontSize: "16px", // Enhanced base HTML font size
        },
        body: {
          fontSize: "1rem", // Enhanced body font size
          fontWeight: 400,
          lineHeight: 1.6, // Better line height
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          textTransform: "none",
          fontSize: "0.875rem", // Enhanced button font size
          fontWeight: 500,
          padding: "10px 20px", // Enhanced padding
          boxShadow: "none",
          minHeight: "40px", // Enhanced minimum height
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
          padding: "8px", // Enhanced padding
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
          minHeight: "56px !important", // Increased toolbar height for better visibility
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
          margin: "4px 8px", // Enhanced margins
          minHeight: 48, // Enhanced minimum height
          fontSize: "0.875rem", // Enhanced menu text size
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
          minWidth: 40, // Enhanced icon spacing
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
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: "6px",
        },
        filled: {
          "&.MuiChip-colorPrimary": {
            backgroundColor: "#42a5f5",
            color: "#ffffff",
          },
          "&.MuiChip-colorSecondary": {
            backgroundColor: "#9e9e9e",
            color: "#ffffff",
          },
        },
        outlined: {
          borderColor: "#e0e0e0",
          color: "#9e9e9e",
          "&.MuiChip-colorPrimary": {
            borderColor: "#42a5f5",
            color: "#42a5f5",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px", // Enhanced border radius
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)", // Enhanced shadow
          border: "1px solid #f0f0f0",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem", // Optimized table font size for better fit
          padding: "12px 16px", // Optimized padding for better space usage
          lineHeight: 1.5, // Better line height for readability
          borderBottom: "1px solid #e0e0e0",
          fontWeight: 500, // Enhanced font weight for better visibility
        },
        head: {
          fontSize: "0.9375rem", // Optimized header font size
          fontWeight: 600,
          padding: "16px 16px", // Optimized header padding
          backgroundColor: "#f8f9fa",
          lineHeight: 1.4,
          color: "#1a1a1a", // Darker color for better contrast
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "rgba(66, 165, 245, 0.04)",
          },
          minHeight: "56px", // Optimized row height for better space usage
          "& .MuiTableCell-root": {
            minHeight: "56px", // Ensure cells match the row height
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiInputBase-root": {
            fontSize: "0.875rem", // Optimized input text size
            minHeight: "40px", // Optimized input height
          },
          "& .MuiInputLabel-root": {
            fontSize: "0.875rem", // Optimized label size
          },
          "& .MuiFormHelperText-root": {
            fontSize: "0.75rem", // Optimized helper text size
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem", // Optimized select text size
          minHeight: "40px", // Optimized select height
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
          fontFamily:
            "Inter, system-ui, -apple-system, sans-serif",
        },
      },
    },
  },
});

const drawerWidth = 280;
const collapsedDrawerWidth = 64;

// Enhanced Header Icons Component with Full Functionality
const HeaderIcons = () => {
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);
  const [userMenuAnchorEl, setUserMenuAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'order',
      title: 'New Order Received',
      message: 'Order #ORD-2024-001 from Textile Mills Co.',
      time: '2 mins ago',
      unread: true,
      icon: ShoppingBag,
      color: '#4caf50'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Low Stock Alert',
      message: 'Cotton Fabric inventory below minimum level',
      time: '15 mins ago',
      unread: true,
      icon: Warning,
      color: '#ff9800'
    },
    {
      id: 3,
      type: 'finance',
      title: 'Payment Received',
      message: '₹2,50,000 payment confirmed for Invoice #INV-2024-145',
      time: '1 hour ago',
      unread: false,
      icon: TrendingUp,
      color: '#42a5f5'
    },
    {
      id: 4,
      type: 'system',
      title: 'System Update',
      message: 'GpRetail system updated successfully',
      time: '3 hours ago',
      unread: false,
      icon: CheckCircle,
      color: '#4caf50'
    }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleNotificationClick = (event) => {
    setNotificationAnchorEl(event.currentTarget);
  };

  const handleUserMenuClick = (event) => {
    setUserMenuAnchorEl(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchorEl(null);
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleLogout = () => {
    // Logout functionality
    console.log('Logging out...');
    // Add actual logout logic here
    handleUserMenuClose();
  };

  const formatTime = (timeStr) => {
    return timeStr;
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {/* Enhanced Notification Icon Button with Badge */}
      <IconButton
        size="small"
        onClick={handleNotificationClick}
        sx={{
          p: 0.6,
          backgroundColor: 'rgba(66, 165, 245, 0.08)',
          border: '1px solid rgba(66, 165, 245, 0.2)',
          '&:hover': {
            backgroundColor: 'rgba(66, 165, 245, 0.15)',
            borderColor: 'rgba(66, 165, 245, 0.3)',
          },
          '& .MuiSvgIcon-root': { 
            fontSize: 16, 
            color: '#42a5f5'
          }
        }}
      >
        <Badge 
          badgeContent={unreadCount} 
          color="error"
          sx={{
            '& .MuiBadge-badge': {
              fontSize: '0.625rem',
              height: 16,
              minWidth: 16,
              top: -2,
              right: -2
            }
          }}
        >
          <MailIcon />
        </Badge>
      </IconButton>

      {/* Enhanced User Avatar Button */}
      <IconButton
        size="small"
        onClick={handleUserMenuClick}
        sx={{
          p: 0.3,
          '&:hover': {
            backgroundColor: 'rgba(66, 165, 245, 0.08)',
          }
        }}
      >
        <Avatar
          sx={{
            width: 28,
            height: 28,
            fontSize: "0.75rem",
            bgcolor: "#42a5f5",
            color: "#ffffff"
          }}
        >
          GP
        </Avatar>
      </IconButton>

      {/* Notification Popover */}
      <Popover
        open={Boolean(notificationAnchorEl)}
        anchorEl={notificationAnchorEl}
        onClose={handleNotificationClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: { 
            width: 380,
            maxHeight: 500,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            border: '1px solid #e0e0e0'
          }
        }}
      >
        <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
              Notifications
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {unreadCount > 0 && (
                <Chip 
                  label={`${unreadCount} new`} 
                  size="small" 
                  color="primary"
                  sx={{ height: 22, fontSize: '0.7rem' }}
                />
              )}
              <IconButton 
                size="small" 
                onClick={handleMarkAllAsRead}
                sx={{ p: 0.5 }}
              >
                <CheckCircle sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Box>
        </Box>
        
        <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
          {notifications.map((notification) => {
            const IconComponent = notification.icon;
            return (
              <Box
                key={notification.id}
                sx={{
                  p: 2,
                  borderBottom: '1px solid #f0f0f0',
                  cursor: 'pointer',
                  backgroundColor: notification.unread ? 'rgba(66, 165, 245, 0.04)' : 'transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(66, 165, 245, 0.08)'
                  },
                  '&:last-child': {
                    borderBottom: 'none'
                  }
                }}
              >
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      backgroundColor: notification.color,
                      color: '#ffffff'
                    }}
                  >
                    <IconComponent sx={{ fontSize: 18 }} />
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: notification.unread ? 600 : 500,
                          fontSize: '0.875rem',
                          lineHeight: 1.2
                        }}
                      >
                        {notification.title}
                      </Typography>
                      {notification.unread && (
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: '#42a5f5',
                            flexShrink: 0,
                            mt: 0.5
                          }}
                        />
                      )}
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666666',
                        fontSize: '0.8125rem',
                        lineHeight: 1.4,
                        mb: 0.5
                      }}
                      noWrap
                    >
                      {notification.message}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#999999',
                        fontSize: '0.75rem'
                      }}
                    >
                      {formatTime(notification.time)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
        
        <Box sx={{ p: 1.5, borderTop: '1px solid #e0e0e0', textAlign: 'center' }}>
          <Typography
            variant="body2"
            sx={{
              color: '#42a5f5',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '0.8125rem',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
          >
            View All Notifications
          </Typography>
        </Box>
      </Popover>

      {/* User Menu */}
      <Menu
        anchorEl={userMenuAnchorEl}
        open={Boolean(userMenuAnchorEl)}
        onClose={handleUserMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: { 
            width: 240,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            border: '1px solid #e0e0e0',
            mt: 0.5
          }
        }}
      >
        {/* User Info Header */}
        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #e0e0e0' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: "#42a5f5",
                color: "#ffffff",
                fontSize: '1rem'
              }}
            >
              GP
            </Avatar>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                Admin User
              </Typography>
              <Typography variant="caption" sx={{ color: '#666666', lineHeight: 1 }}>
                admin@gpretail.com
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Menu Items */}
        <MenuItem onClick={handleUserMenuClose} sx={{ py: 1.25, px: 2 }}>
          <ListItemIcon sx={{ minWidth: 36 }}>
            <AccountCircle sx={{ fontSize: 20 }} />
          </ListItemIcon>
          <ListItemText 
            primary="My Profile" 
            primaryTypographyProps={{ fontSize: '0.875rem' }}
          />
        </MenuItem>

        <MenuItem onClick={handleUserMenuClose} sx={{ py: 1.25, px: 2 }}>
          <ListItemIcon sx={{ minWidth: 36 }}>
            <SettingsOutlined sx={{ fontSize: 20 }} />
          </ListItemIcon>
          <ListItemText 
            primary="Account Settings" 
            primaryTypographyProps={{ fontSize: '0.875rem' }}
          />
        </MenuItem>

        <Divider sx={{ my: 0.5 }} />

        <MenuItem 
          onClick={handleLogout} 
          sx={{ 
            py: 1.25, 
            px: 2,
            color: '#f44336',
            '&:hover': {
              backgroundColor: 'rgba(244, 67, 54, 0.04)'
            }
          }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <Logout sx={{ fontSize: 20, color: '#f44336' }} />
          </ListItemIcon>
          <ListItemText 
            primary="Logout" 
            primaryTypographyProps={{ fontSize: '0.875rem', color: '#f44336' }}
          />
        </MenuItem>
      </Menu>
    </Box>
  );
};

// Footer Component
const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e0e0e0',
        px: 2,
        py: 1,
        minHeight: '39px', // 70% of main header height (56px * 0.7 = 39.2px)
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 -1px 3px rgba(0, 0, 0, 0.08)',
        flexShrink: 0
      }}
    >
      {/* Left Side - License */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <LicenseIcon sx={{ fontSize: 16, color: '#42a5f5' }} />
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.75rem',
            color: '#666666',
            fontWeight: 500
          }}
        >
          License : VIRABG-6NPR2Y-GNRM7J-U1C1S5 © GP SYSTEM SOLUTION
        </Typography>
      </Box>

      {/* Center - Company Name */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <BusinessIcon sx={{ fontSize: 16, color: '#42a5f5' }} />
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.75rem',
            color: '#2c2c2c',
            fontWeight: 600
          }}
        >
          GP SYSTEM SOLUTION
        </Typography>
      </Box>

      {/* Right Side - Customer Care */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <SupportIcon sx={{ fontSize: 16, color: '#42a5f5' }} />
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.75rem',
            color: '#666666',
            fontWeight: 500
          }}
        >
          Customer Care +91 93848 30115/6/7
        </Typography>
      </Box>
    </Box>
  );
};

const menuItems = [
  {
    id: "dashboards",
    label: "Dashboards",
    icon: DashboardIcon,
  },
  { id: "warehouse", label: "Warehouse", icon: Warehouse },
  { id: "crm", label: "CRM", icon: People },
  { id: "sales", label: "Sales", icon: ShoppingCart },
  { id: "finance", label: "Finance", icon: AccountBalance },
  { id: "store", label: "Store", icon: Store },
  { id: "hr", label: "HR", icon: PersonAdd },
  { id: "analytical", label: "Analytical", icon: Analytics },
  { id: "master", label: "Master", icon: Storage },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboards");
  const [drawerOpen, setDrawerOpen] = useState(false); // Start collapsed by default
  const [showLRForm, setShowLRForm] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const [isInSubModule, setIsInSubModule] = useState(false); // Track if we're in a sub-module
  const [navigationState, setNavigationState] = useState({
    breadcrumbs: [],
    canGoBack: false,
    onBack: null // Function to call when back button is pressed
  }); // Track navigation state for dynamic breadcrumbs
  
  // Comprehensive theme state management
  const [themeSettings, setThemeSettings] = useState(() => {
    const savedSettings = localStorage.getItem('gpretail-theme-settings');
    return savedSettings ? JSON.parse(savedSettings) : {
      variant: 'best', // 'classic', 'advanced', 'best'
      mode: 'light', // 'light', 'dark'
      highContrast: false,
      reducedMotion: false
    };
  });
  
  // Use MUI's useMediaQuery hook for responsive behavior
  const isMobile = muiUseMediaQuery("(max-width: 768px)");

  // Update localStorage when theme settings change
  useEffect(() => {
    localStorage.setItem('gpretail-theme-settings', JSON.stringify(themeSettings));
  }, [themeSettings]);

  const updateThemeSettings = (newSettings: any) => {
    setThemeSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  // Memoize the navigation handler to prevent infinite re-renders
  const handleNavigation = useCallback((navState: any) => {
    setNavigationState(navState);
    setIsInSubModule(navState.breadcrumbs.length > 1);
  }, []); // No dependencies needed since we're just setting state

  // Enhanced back navigation handler that uses the onBack callback if available
  const handleBackNavigation = useCallback(() => {
    if (navigationState.onBack) {
      // Use the custom back handler provided by the component
      navigationState.onBack();
    } else if (navigationState.canGoBack) {
      // Fallback to default behavior - reset to main module view
      setNavigationState({
        breadcrumbs: [],
        canGoBack: false,
        onBack: null
      });
      setIsInSubModule(false);
    }
  }, [navigationState.onBack, navigationState.canGoBack]);

  // Enhanced breadcrumb navigation handler with proper onBack calling
  const handleBreadcrumbClick = useCallback((breadcrumbIndex: number) => {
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
  const isExpanded = isMobile
    ? drawerOpen
    : drawerOpen || sidebarHovered;
  const sidebarWidth = isExpanded
    ? drawerWidth
    : collapsedDrawerWidth;

  // Determine if current page needs scrolling (main modules vs sub-modules)
  const needsScrolling = !isInSubModule || currentPage === 'dashboards' || currentPage === 'warehouse';

  // Get current page information
  const getCurrentPageInfo = () => {
    const currentMenuItem = menuItems.find(item => item.id === currentPage);
    return {
      title: currentMenuItem ? currentMenuItem.label.toUpperCase() : 'UNKNOWN',
      subtitle: `${currentMenuItem ? currentMenuItem.label : 'Unknown'} Sub Menus Page`,
      icon: currentMenuItem ? currentMenuItem.icon : DashboardIcon
    };
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboards":
        return <CleanProfessionalDashboard themeSettings={themeSettings} />;

      case "warehouse":
        return <WarehouseManagementNew 
          onShowLRForm={setShowLRForm} 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "crm":
        return <CRMManagement 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "sales":
        return <SalesManagement themeSettings={themeSettings} />;

      case "finance":
        return <FinanceManagement 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "store":
        return <StoreManagement 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "hr":
        return <HRManagement 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "analytical":
        return <AnalyticalManagement 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "master":
        return <MasterManagement 
          themeSettings={themeSettings} 
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
        />;

      case "settings":
        return <AdvancedSettings 
          themeSettings={themeSettings} 
          onThemeSettingsUpdate={updateThemeSettings}
          onSubModuleChange={setIsInSubModule}
          onNavigationChange={handleNavigation}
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
          p: 2, // Enhanced padding
          borderBottom: "1px solid #e2e8f0",
          minHeight: 80, // Enhanced height
          display: "flex",
          alignItems: "center",
          justifyContent: isExpanded
            ? "space-between"
            : "center",
        }}
      >
        {isExpanded ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5, // Enhanced gap
            }}
          >
            <Box
              sx={{
                width: 36, // Enhanced size
                height: 36,
                backgroundColor: "#42a5f5",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Warehouse
                sx={{ color: "#ffffff", fontSize: 18 }}
              />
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
            <Warehouse
              sx={{ color: "#ffffff", fontSize: 18 }}
            />
          </Box>
        )}

        {/* Toggle button - only show on desktop when expanded or mobile */}
        {(isMobile || isExpanded) && (
          <IconButton
            onClick={handleDrawerToggle}
            size="small"
            sx={{
              color: "var(--color-muted-foreground)",
              "&:hover": {
                backgroundColor: "var(--color-accent)",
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
          py: 1.5, // Enhanced padding
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start", // Changed from center to flex-start since footer is removed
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
                    setCurrentPage(item.id);
                    setIsInSubModule(false); // Reset sub-module state when changing main pages
                    setNavigationState({ breadcrumbs: [], canGoBack: false, onBack: null }); // Reset navigation state
                  }}
                  sx={{
                    justifyContent: isExpanded
                      ? "flex-start"
                      : "center",
                    px: isExpanded ? 2.5 : 1.5, // Enhanced padding
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: isExpanded ? 44 : "auto", // Enhanced spacing
                      justifyContent: "center",
                    }}
                  >
                    <Icon sx={{ fontSize: 22 }} />
                  </ListItemIcon>
                  {isExpanded && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: "0.875rem", // Enhanced menu text size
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


    </Box>
  );

  const pageInfo = getCurrentPageInfo();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
        {/* Sidebar */}
        <Drawer
          variant={isMobile ? "temporary" : "permanent"}
          open={isMobile ? drawerOpen : true}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            width: sidebarWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: sidebarWidth,
              boxSizing: "border-box",
              transition: theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration:
                  theme.transitions.duration.enteringScreen,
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
            transition: theme.transitions.create(
              ["margin", "width"],
              {
                easing: theme.transitions.easing.sharp,
                duration:
                  theme.transitions.duration.leavingScreen,
              },
            ),
          }}
        >
          {/* PRIMARY HEADER - Always Visible - User Profile & Notifications Only */}
          <AppBar position="static" elevation={0} sx={{ 
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e0e0e0',
            zIndex: 10
          }}>
            <Toolbar sx={{ py: 0.75, minHeight: '56px !important', px: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                {/* Left Side - Mobile Menu Button Only */}
                <Box sx={{ display: "flex", alignItems: "center" }}>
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
                </Box>

                {/* Right Side - Notification and User Icons Only */}
                <HeaderIcons />
              </Box>
            </Toolbar>
          </AppBar>

          {/* SECONDARY HEADER - Always Visible - Page Names, Breadcrumbs, Back Button */}
          <AppBar position="static" elevation={0} sx={{ 
            backgroundColor: '#f8f9fa',
            borderBottom: '1px solid #e0e0e0',
            zIndex: 9
          }}>
            <Toolbar sx={{ py: 0.5, minHeight: '42px !important', px: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                {/* Left Side - Page Information & Breadcrumbs */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  {/* Show breadcrumbs when in sub-modules, otherwise show page info */}
                  {isInSubModule ? (
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      fontSize: '0.875rem' 
                    }}>
                      {navigationState.breadcrumbs.map((crumb, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
                          {index === 0 ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <pageInfo.icon sx={{ fontSize: 16, color: '#42a5f5' }} />
                              <Typography
                                component="span"
                                onClick={() => handleBreadcrumbClick(index)}
                                sx={{
                                  color: '#42a5f5',
                                  fontWeight: 500,
                                  cursor: 'pointer',
                                  textDecoration: 'none',
                                  fontSize: '0.875rem',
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
                                fontSize: '0.875rem',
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
                                mx: 1,
                                color: '#666666',
                                fontSize: '0.875rem',
                                fontWeight: 400
                              }}
                            >
                              /
                            </Typography>
                          )}
                        </Box>
                      ))}
                    </Box>
                  ) : (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <pageInfo.icon sx={{ fontSize: 18, color: '#42a5f5' }} />
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            fontSize: "1rem",
                            color: "#2c2c2c",
                            letterSpacing: "0.01em",
                            textTransform: "uppercase",
                            lineHeight: 1.1,
                            mb: 0.25
                          }}
                        >
                          {pageInfo.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: "#666666",
                            fontSize: "0.65rem",
                            fontWeight: 400,
                            lineHeight: 1.2,
                            mt: 0
                          }}
                        >
                          {pageInfo.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                  )}
                </Box>

                {/* Right Side - Back Button (only show when in sub-modules) */}
                {isInSubModule && (
                  <IconButton
                    onClick={handleBackNavigation}
                    size="small"
                    sx={{ 
                      p: 0.5,
                      backgroundColor: 'rgba(66, 165, 245, 0.08)',
                      border: '1px solid rgba(66, 165, 245, 0.2)',
                      '&:hover': {
                        backgroundColor: 'rgba(66, 165, 245, 0.15)',
                        borderColor: 'rgba(66, 165, 245, 0.3)',
                      },
                      '& .MuiSvgIcon-root': { 
                        fontSize: 20,
                        color: '#42a5f5'
                      }
                    }}
                  >
                    <ArrowBack />
                  </IconButton>
                )}
              </Box>
            </Toolbar>
          </AppBar>

          {/* Enhanced Page Content with Conditional Scrolling */}
          <Box
            sx={{
              flexGrow: 1,
              p: isInSubModule ? 0 : 1.5,
              backgroundColor: "var(--color-input-background)",
              backgroundImage: !isInSubModule ? `url(${backgroundPattern})` : 'none',
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundAttachment: "fixed",
              minHeight: 0,
              // KEY FIX: Conditional overflow behavior
              overflow: needsScrolling ? "auto" : "hidden", // Allow scrolling for main modules, prevent for sub-modules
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
              height: needsScrolling ? "auto" : "100%", // Auto height for scrollable content, 100% for fitted content
              overflow: needsScrolling ? "visible" : "hidden", // Visible for scrollable content, hidden for fitted content
              display: "flex",
              flexDirection: "column",
              minHeight: needsScrolling ? "100%" : "auto" // Ensure minimum height for main modules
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

          {/* Footer Section - 70% of header size */}
          <Footer />
        </Box>
      </Box>
    </ThemeProvider>
  );
}