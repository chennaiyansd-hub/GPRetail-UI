import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Avatar,
  Chip,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import Footer from '../components/Footer';
import Header from '../components/Header';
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
  Factory as ProductionIcon,
} from '@mui/icons-material';

const drawerWidth = 280;
const collapsedDrawerWidth = 64;

const menuItems = [
  { id: 'dashboards', label: 'Dashboards', icon: DashboardIcon, path: '/dashboards' },
  { id: 'warehouse', label: 'Warehouse', icon: Warehouse, path: '/warehouse' },
  { id: 'production', label: 'Production', icon: ProductionIcon, path: '/production' },
  { id: 'crm', label: 'CRM', icon: People, path: '/crm' },
  { id: 'sales', label: 'Sales', icon: ShoppingCart, path: '/sales' },
  { id: 'finance', label: 'Finance', icon: AccountBalance, path: '/finance' },
  { id: 'store', label: 'Store', icon: Store, path: '/store' },
  { id: 'hr', label: 'HR', icon: PersonAdd, path: '/hr' },
  { id: 'analytical', label: 'Analytical', icon: Analytics, path: '/analytical' },
  { id: 'master', label: 'Master', icon: Storage, path: '/master' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

function MainLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isCollapsed = !drawerOpen && !isMobile && !isHovered;

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleMouseEnter = () => {
    if (!isMobile && !drawerOpen) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile && !drawerOpen) {
      setIsHovered(false);
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      setDrawerOpen(false);
    }
  };

  const drawer = (
    <Box 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%',
        transition: 'all 0.3s ease-in-out'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Box style={{ 
        padding: isCollapsed ? 8 : 16, 
        borderBottom: '1px solid #e0e0e0', 
        minHeight: 80, 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: isCollapsed ? 'center' : 'flex-start',
        transition: 'all 0.3s ease-in-out'
      }}>
        <Box style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: isCollapsed ? 0 : 8,
          transition: 'all 0.3s ease-in-out'
        }}>
          <Box style={{
            width: 32,
            height: 32,
            backgroundColor: '#1976d2',
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'all 0.3s ease-in-out',
            transform: isHovered && !drawerOpen ? 'scale(1.1)' : 'scale(1)',
          }}>
            <Warehouse style={{ color: '#ffffff', fontSize: 16 }} />
          </Box>
          <Box style={{ 
            opacity: isCollapsed ? 0 : 1,
            transform: isCollapsed ? 'translateX(-10px)' : 'translateX(0)',
            transition: 'all 0.3s ease-in-out',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            width: isCollapsed ? 0 : 'auto'
          }}>
            <Typography variant="h6" style={{ fontWeight: 500, lineHeight: 1.2 }}>
              GPRetail
            </Typography>
            <Typography variant="caption" style={{ color: '#757575', lineHeight: 1 }}>
              Textile Billing
            </Typography>
          </Box>
        </Box>
      </Box>
      
      <Box style={{ 
        flex: 1, 
        paddingTop: 8, 
        paddingBottom: 8,
        transition: 'all 0.3s ease-in-out'
      }}>
        <List style={{ paddingLeft: 8, paddingRight: 8 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            
            return (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  selected={isActive}
                  onClick={() => handleNavigation(item.path)}
                  style={{
                    justifyContent: isCollapsed ? 'center' : 'flex-start',
                    paddingLeft: isCollapsed ? 8 : 16,
                    paddingRight: isCollapsed ? 8 : 16,
                    transition: 'all 0.3s ease-in-out',
                    position: 'relative',
                    borderRadius: 8,
                    margin: '2px 0',
                    transform: isHovered && isCollapsed ? 'scale(1.05)' : 'scale(1)',
                  }}
                  title={isCollapsed ? item.label : ''}
                >
                  <ListItemIcon style={{ 
                    minWidth: isCollapsed ? 'auto' : 40, 
                    justifyContent: 'center',
                    transition: 'all 0.3s ease-in-out',
                    transform: isHovered && isCollapsed ? 'scale(1.1)' : 'scale(1)',
                  }}>
                    <Icon style={{ 
                      fontSize: 20,
                      transition: 'all 0.3s ease-in-out'
                    }} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: '0.875rem',
                      fontWeight: 500,
                    }}
                    style={{
                      opacity: isCollapsed ? 0 : 1,
                      transform: isCollapsed ? 'translateX(-10px)' : 'translateX(0)',
                      transition: 'all 0.3s ease-in-out',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      width: isCollapsed ? 0 : 'auto'
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
      

    </Box>
  );

  return (
    <Box style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header onMenuToggle={handleDrawerToggle} isMobile={isMobile} isCollapsed={isCollapsed} />
      <Box style={{ display: 'flex', flex: 1, marginTop: '55px' }}>
      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          variant="temporary"
          open={drawerOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          PaperProps={{
            style: {
              width: drawerWidth,
              boxSizing: 'border-box',
            }
          }}
        >
          {drawer}
        </Drawer>
      )}
      
      {/* Desktop Drawer */}
      {!isMobile && (
        <Drawer
          variant="permanent"
          PaperProps={{
            style: {
              width: isCollapsed ? collapsedDrawerWidth : drawerWidth,
              boxSizing: 'border-box',
              transition: 'width 0.3s ease-in-out',
              overflowX: 'hidden',
              boxShadow: isHovered ? '4px 0 8px rgba(0,0,0,0.15)' : '2px 0 4px rgba(0,0,0,0.1)',
              zIndex: 1200,
            }
          }}
        >
          {drawer}
        </Drawer>
      )}

      <Box
        component="main"
        style={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          marginLeft: isMobile ? 0 : (isCollapsed ? collapsedDrawerWidth : drawerWidth),
          width: isMobile ? '100%' : `calc(100% - ${isCollapsed ? collapsedDrawerWidth : drawerWidth}px)`,
          transition: 'margin-left 0.3s ease-in-out, width 0.3s ease-in-out',
        }}
      >

        
        <Box style={{ 
          flexGrow: 1, 
          padding: 24,
          paddingBottom: 60,
          backgroundColor: '#f5f5f5',
          transition: 'all 0.3s ease-in-out',
          overflow: 'auto'
        }}>
          <Outlet />
        </Box>
        <Footer />
      </Box>
      </Box>
    </Box>
  );
}

export default MainLayout;
