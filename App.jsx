import { useState } from "react";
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
  Badge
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
  Notifications
} from "@mui/icons-material";

// Import the enhanced dashboard
import { EnhancedFigmaDashboard } from './src/pages/dashboards/EnhancedFigmaDashboard.jsx';

// Material UI theme with Roboto font
const theme = createTheme({
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    fontSize: 14,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
  },
  palette: {
    primary: {
      main: "#42a5f5",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#90caf9",
      contrastText: "#1a1a1a",
    },
    background: {
      default: "#f8f9fa",
      paper: "#ffffff",
    },
    text: {
      primary: "#2c2c2c",
      secondary: "#666666",
    },
  },
  shape: {
    borderRadius: 8,
  },
});

const drawerWidth = 280;
const collapsedDrawerWidth = 64;

const menuItems = [
  { id: "dashboards", label: "Dashboards", icon: DashboardIcon, path: "/" },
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
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const getCurrentPage = () => {
    const path = location.pathname;
    const menuItem = menuItems.find(item => item.path === path);
    return menuItem ? menuItem.id : "dashboards";
  };

  const currentPage = getCurrentPage();
  const handleDrawerToggle = () => setDrawerOpen(!drawerOpen);
  const isExpanded = isMobile ? drawerOpen : drawerOpen || sidebarHovered;
  const sidebarWidth = isExpanded ? drawerWidth : collapsedDrawerWidth;

  const drawer = (
    <Box
      sx={{ 
        display: "flex", 
        flexDirection: "column", 
        height: "100%",
        backgroundColor: "#ffffff",
        borderRight: "1px solid #e0e0e0"
      }}
      onMouseEnter={() => !isMobile && !drawerOpen && setSidebarHovered(true)}
      onMouseLeave={() => !isMobile && !drawerOpen && setSidebarHovered(false)}
    >
      {/* Header */}
      <Box sx={{
        p: 2,
        borderBottom: "1px solid #e2e8f0",
        minHeight: 80,
        display: "flex",
        alignItems: "center",
        justifyContent: isExpanded ? "space-between" : "center",
      }}>
        {isExpanded ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box sx={{
              width: 36,
              height: 36,
              backgroundColor: "#42a5f5",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <Warehouse sx={{ color: "#ffffff", fontSize: 18 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ 
                fontWeight: 600, 
                color: "#2c2c2c", 
                lineHeight: 1.2,
                fontFamily: "Roboto, Arial, sans-serif"
              }}>
                GpRetail
              </Typography>
              <Typography variant="caption" sx={{ 
                color: "#666666", 
                lineHeight: 1,
                fontFamily: "Roboto, Arial, sans-serif"
              }}>
                Textile Billing
              </Typography>
            </Box>
          </Box>
        ) : (
          <Box sx={{
            width: 36,
            height: 36,
            backgroundColor: "#42a5f5",
            borderRadius: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <Warehouse sx={{ color: "#ffffff", fontSize: 18 }} />
          </Box>
        )}

        {(isMobile || isExpanded) && (
          <IconButton
            onClick={handleDrawerToggle}
            size="small"
            sx={{ 
              color: "#666666", 
              "&:hover": { backgroundColor: "rgba(66, 165, 245, 0.08)" }
            }}
          >
            <MenuIcon sx={{ fontSize: 20 }} />
          </IconButton>
        )}
      </Box>

      {/* Navigation Menu */}
      <Box sx={{ 
        flex: 1, 
        py: 1.5, 
        display: "flex", 
        flexDirection: "column", 
        justifyContent: "center" 
      }}>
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
                    if (isMobile) setDrawerOpen(false);
                  }}
                  sx={{
                    justifyContent: isExpanded ? "flex-start" : "center",
                    px: isExpanded ? 2.5 : 1.5,
                    borderRadius: 2,
                    margin: "4px 8px",
                    minHeight: 48,
                    fontSize: "0.875rem",
                    fontFamily: "Roboto, Arial, sans-serif",
                    "&.Mui-selected": {
                      backgroundColor: "#42a5f5",
                      color: "#ffffff",
                      "& .MuiListItemIcon-root": { color: "#ffffff" },
                      "&:hover": { backgroundColor: "#2196f3" },
                    },
                    "&:hover": { backgroundColor: "#f5f5f5" },
                  }}
                >
                  <ListItemIcon sx={{ 
                    color: "inherit", 
                    minWidth: isExpanded ? 44 : "auto", 
                    justifyContent: "center" 
                  }}>
                    <Icon sx={{ fontSize: 22 }} />
                  </ListItemIcon>
                  {isExpanded && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ 
                        fontSize: "0.875rem", 
                        fontWeight: 500,
                        fontFamily: "Roboto, Arial, sans-serif"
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
      <Box sx={{ borderTop: "1px solid #e0e0e0", p: 2 }}>
        {isExpanded ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar sx={{ 
              width: 36, 
              height: 36, 
              fontSize: "0.875rem", 
              flexShrink: 0,
              backgroundColor: "#42a5f5",
              fontFamily: "Roboto, Arial, sans-serif"
            }}>
              GP
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" sx={{ 
                fontWeight: 500, 
                lineHeight: 1.2,
                fontFamily: "Roboto, Arial, sans-serif"
              }} noWrap>
                Admin User
              </Typography>
              <Typography variant="caption" sx={{ 
                color: "#666666", 
                lineHeight: 1,
                fontFamily: "Roboto, Arial, sans-serif"
              }} noWrap>
                admin@gpretail.com
              </Typography>
            </Box>
            <IconButton size="small" sx={{ color: "#666666" }}>
              <Logout sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        ) : (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Avatar sx={{ 
              width: 36, 
              height: 36, 
              fontSize: "0.875rem",
              backgroundColor: "#42a5f5",
              fontFamily: "Roboto, Arial, sans-serif"
            }}>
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
        ModalProps={{ keepMounted: true }}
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
            backgroundColor: "#ffffff",
            borderRight: "1px solid #e0e0e0",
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
        }}
      >
        {/* Header */}
        <AppBar position="static" elevation={0} sx={{ 
          backgroundColor: "#ffffff", 
          color: "#2c2c2c", 
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)" 
        }}>
          <Toolbar sx={{ py: 0.5, minHeight: '40px !important', px: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}>
              {isMobile && (
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ mr: 1, p: 0.5, '& .MuiSvgIcon-root': { fontSize: 18 } }}
                >
                  <MenuIcon />
                </IconButton>
              )}
              <Box>
                <Typography variant="h6" sx={{ 
                  fontWeight: 500, 
                  textTransform: "capitalize", 
                  fontSize: "0.875rem", 
                  lineHeight: 1.2, 
                  mb: 0,
                  fontFamily: "Roboto, Arial, sans-serif"
                }}>
                  {currentPage}
                </Typography>
                <Typography variant="body2" sx={{ 
                  color: "#666666", 
                  fontSize: "0.75rem", 
                  lineHeight: 1.2, 
                  mt: 0,
                  fontFamily: "Roboto, Arial, sans-serif"
                }}>
                  Manage your textile business
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton sx={{ color: "#666666" }}>
                <Badge badgeContent={3} color="error">
                  <Notifications sx={{ fontSize: 20 }} />
                </Badge>
              </IconButton>
              <Avatar sx={{ 
                width: 32, 
                height: 32, 
                fontSize: "0.75rem",
                backgroundColor: "#42a5f5",
                fontFamily: "Roboto, Arial, sans-serif"
              }}>
                GP
              </Avatar>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Page Content */}
        <Box sx={{ 
          flexGrow: 1, 
          overflow: "auto", 
          backgroundColor: "#f8f9fa" 
        }}>
          <EnhancedFigmaDashboard />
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