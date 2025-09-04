import { useState, useEffect } from "react";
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
  Chip,
  Stack,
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
} from "@mui/icons-material";
import { CleanProfessionalDashboard } from "./components/CleanProfessionalDashboard.jsx";
import { WarehouseManagement } from "./components/WarehouseManagement.jsx";
import { CRMManagement } from "./components/CRMManagement.jsx";
import { Products } from "./components/Products.jsx";
import { Customers } from "./components/Customers.jsx";
import { PlaceholderPage } from "./components/PlaceholderPage.jsx";
import { AdvancedSettings } from "./components/AdvancedSettings.jsx";
import { SalesManagement } from "./components/SalesManagement.jsx";
import { FinanceManagement } from "./components/FinanceManagement.jsx";

// Custom hook for media query
function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
}

// Create Material UI theme with clean professional styling
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
  colorSchemes: {
    light: {
      palette: {
        mode: "light",
        primary: {
          main: "#42a5f5", // Soft blue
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
    fontSize: 14, // Base font size
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: {
      fontSize: "1.75rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h2: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h3: {
      fontSize: "1.25rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: "1rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: "1rem",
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
      lineHeight: 1.4,
    },
    button: {
      fontSize: "0.875rem",
      fontWeight: 500,
      lineHeight: 1.4,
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
          fontSize: "14px",
        },
        body: {
          fontSize: "1rem",
          fontWeight: 400,
          lineHeight: 1.6,
          fontFamily: "Inter, system-ui, -apple-system, sans-serif",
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
          padding: "8px 16px",
          boxShadow: "none",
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
          minHeight: "64px !important",
          "@media (min-width: 600px)": {
            minHeight: "64px !important",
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
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
          border: "1px solid #f0f0f0",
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
          fontFamily: "Inter, system-ui, -apple-system, sans-serif",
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
  const isMobile = useMediaQuery("(max-width: 768px)");

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  // Determine sidebar state
  const isExpanded = isMobile ? drawerOpen : drawerOpen || sidebarHovered;
  const sidebarWidth = isExpanded ? drawerWidth : collapsedDrawerWidth;

  const renderPage = () => {
    switch (currentPage) {
      case "dashboards":
        return <CleanProfessionalDashboard />;

      case "warehouse":
        return <WarehouseManagement onShowLRForm={setShowLRForm} />;

      case "crm":
        return <CRMManagement />;

      case "sales":
        return <SalesManagement />;

      case "finance":
        return <FinanceManagement />;

      case "store":
        return <Products />;

      case "hr":
        return (
          <PlaceholderPage
            title="Human Resources"
            description="Employee management and HR operations"
            features={[
              "Employee records and profile management",
              "Attendance tracking and leave management",
              "Payroll processing and salary management",
              "Performance evaluation and appraisals",
              "Recruitment and onboarding processes",
              "Training and development tracking",
            ]}
          />
        );

      case "analytical":
        return (
          <PlaceholderPage
            title="Analytics & Reporting"
            description="Business intelligence and data analytics"
            features={[
              "Real-time business performance dashboards",
              "Sales and revenue trend analysis",
              "Inventory turnover and stock analytics",
              "Customer behavior and purchase patterns",
              "Profit margin analysis by product/category",
              "Customizable reports and data exports",
            ]}
          />
        );

      case "master":
        return (
          <PlaceholderPage
            title="Master Data Management"
            description="Central data configuration and management"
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
        return <AdvancedSettings />;

      default:
        return <CleanProfessionalDashboard />;
    }
  };

  const drawer = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
      onMouseEnter={() => !isMobile && !drawerOpen && setSidebarHovered(true)}
      onMouseLeave={() => !isMobile && !drawerOpen && setSidebarHovered(false)}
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
              gap: 1,
            }}
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                backgroundColor: "#42a5f5",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Warehouse sx={{ color: "#ffffff", fontSize: 16 }} />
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
              width: 32,
              height: 32,
              backgroundColor: "#42a5f5",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Warehouse sx={{ color: "#ffffff", fontSize: 16 }} />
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
                backgroundColor: "#eeeeee",
              },
            }}
          >
            <MenuIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
      </Box>

      {/* Navigation Menu */}
      <Box
        sx={{
          flex: 1,
          py: 1,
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
                  onClick={() => setCurrentPage(item.id)}
                  sx={{
                    justifyContent: isExpanded ? "flex-start" : "center",
                    px: isExpanded ? 2 : 1,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: isExpanded ? 40 : "auto",
                      justifyContent: "center",
                    }}
                  >
                    <Icon sx={{ fontSize: 20 }} />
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
          borderTop: "1px solid rgba(0, 0, 0, 0.06)",
          p: 2,
        }}
      >
        {isExpanded ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                fontSize: "0.75rem",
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
              <Logout sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        ) : (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                fontSize: "0.75rem",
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
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh" }}>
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
            minHeight: "100vh",
            transition: theme.transitions.create(["margin", "width"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          }}
        >
          {/* Header */}
          <AppBar position="static" elevation={0}>
            <Toolbar>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  flexGrow: 1,
                }}
              >
                {isMobile && (
                  <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                    sx={{ mr: 1 }}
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
                      fontSize: "1.25rem",
                    }}
                  >
                    {currentPage}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#666666",
                      fontSize: "0.875rem",
                    }}
                  >
                    Manage your textile business
                  </Typography>
                </Box>
              </Box>
              <Stack direction="row" spacing={1}>
                <Chip label="Professional" size="small" color="secondary" />
                <Chip
                  label="Live"
                  variant="outlined"
                  size="small"
                  sx={{
                    backgroundColor: "#ecfdf5",
                    borderColor: "#a7f3d0",
                    color: "#047857",
                    "&::before": {
                      content: '""',
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: "#059669",
                      marginRight: "4px",
                      animation: "pulse 2s infinite",
                    },
                  }}
                />
              </Stack>
            </Toolbar>
          </AppBar>

          {/* Page Content */}
          <Box
            sx={{
              flexGrow: 1,
              p: 3,
              backgroundColor: "#f8f9fa",
              minHeight: "auto",
              position: "relative",
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>{renderPage()}</Box>
          </Box>
        </Box>
      </Box>

      {/* CSS Keyframes for pulse animation */}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
    </ThemeProvider>
  );
}