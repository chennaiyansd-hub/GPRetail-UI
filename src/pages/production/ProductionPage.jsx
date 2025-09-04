import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';
import {
  Factory as ProductionIcon,
  Dashboard,
  ShoppingCart,
  Inventory,
  Undo,
  CallMade,
  CallReceived,
  Assignment,
  Work,
  Inbox,
  Receipt,
  Palette,
  ContentCut,
  Storage,
  Brush,
  Category,
  Settings as SettingsIcon,
  AccountTree,
  Pin,
  Assessment,
} from '@mui/icons-material';

const productionModules = [
  { title: 'Production Module', icon: ProductionIcon, gradient: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)', iconBg: '#1976d2', isLarge: true, path: '/modules' },
  { title: 'Production Dashboard', icon: Dashboard, gradient: 'linear-gradient(135deg, #f3e5f5 0%, #ffffff 100%)', iconBg: '#9c27b0' },
  { title: 'Component PO', icon: ShoppingCart, gradient: 'linear-gradient(135deg, #e8f5e8 0%, #ffffff 100%)', iconBg: '#4caf50', path: '/production/component-po' },
  { title: 'BOM Consumption', icon: Inventory, gradient: 'linear-gradient(135deg, #fff3e0 0%, #ffffff 100%)', iconBg: '#ff9800' },
  { title: 'BOM Purchase', icon: ShoppingCart, gradient: 'linear-gradient(135deg, #fce4ec 0%, #ffffff 100%)', iconBg: '#e91e63' },
  { title: 'BOM Return', icon: Undo, gradient: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)', iconBg: '#009688' },
  { title: 'BOM Outward', icon: CallMade, gradient: 'linear-gradient(135deg, #f1f8e9 0%, #ffffff 100%)', iconBg: '#8bc34a' },
  { title: 'BOM Inward', icon: CallReceived, gradient: 'linear-gradient(135deg, #e8eaf6 0%, #ffffff 100%)', iconBg: '#3f51b5' },
  { title: 'Work Order', icon: Assignment, gradient: 'linear-gradient(135deg, #fff8e1 0%, #ffffff 100%)', iconBg: '#ffc107' },
  { title: 'Job Order', icon: Work, gradient: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)', iconBg: '#607d8b' },
  { title: 'Work Order - Inbox', icon: Inbox, gradient: 'linear-gradient(135deg, #e1f5fe 0%, #ffffff 100%)', iconBg: '#03a9f4' },
  { title: 'Work Order - GRN', icon: Receipt, gradient: 'linear-gradient(135deg, #f9fbe7 0%, #ffffff 100%)', iconBg: '#cddc39' },
  { title: 'Swatche/Folders', icon: Palette, gradient: 'linear-gradient(135deg, #fff3e0 0%, #ffffff 100%)', iconBg: '#ff5722' },
  { title: 'Tailoring', icon: ContentCut, gradient: 'linear-gradient(135deg, #e0f7fa 0%, #ffffff 100%)', iconBg: '#00bcd4' },
  { title: 'BIN - Manager', icon: Storage, gradient: 'linear-gradient(135deg, #f3e5f5 0%, #ffffff 100%)', iconBg: '#673ab7' },
  { title: 'Design - SKU', icon: Brush, gradient: 'linear-gradient(135deg, #ffebee 0%, #ffffff 100%)', iconBg: '#f44336' },
  { title: 'Component Master', icon: Category, gradient: 'linear-gradient(135deg, #e8f5e8 0%, #ffffff 100%)', iconBg: '#2e7d32' },
  { title: 'BIN Configuration', icon: SettingsIcon, gradient: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)', iconBg: '#424242' },
  { title: 'Orchestration', icon: AccountTree, gradient: 'linear-gradient(135deg, #e1f5fe 0%, #ffffff 100%)', iconBg: '#0277bd' },
  { title: 'Unique Sequence', icon: Pin, gradient: 'linear-gradient(135deg, #fff8e1 0%, #ffffff 100%)', iconBg: '#f57c00' },
  { title: 'Production Reports', icon: Assessment, gradient: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)', iconBg: '#1565c0' },
  { title: 'Production Settings', icon: SettingsIcon, gradient: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)', iconBg: '#00695c' },
];

const ModuleCard = ({ title, icon: Icon, gradient, iconBg, isLarge, path, navigate }) => (
  <Card sx={{
    width: isLarge ? '420px' : '200px',
    height: isLarge ? '120px' : '95px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    background: gradient,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px) scale(1.02)',
      boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
    }
  }}
  onClick={() => path && navigate(path)}
  >
    <CardContent sx={{ 
      p: isLarge ? 2.5 : 2, 
      display: 'flex', 
      alignItems: 'center', 
      gap: isLarge ? 2.5 : 2, 
      height: '100%'
    }}>
      <Avatar sx={{
        bgcolor: iconBg,
        width: isLarge ? 48 : 40,
        height: isLarge ? 48 : 40,
        borderRadius: '10px'
      }}>
        <Icon sx={{ fontSize: isLarge ? 24 : 20, color: 'white' }} />
      </Avatar>
      <Typography variant="body1" sx={{
        fontWeight: 600,
        fontSize: isLarge ? '16px' : '14px',
        color: '#212121',
        lineHeight: 1.2,
        fontFamily: 'Roboto, sans-serif'
      }}>
        {title}
      </Typography>
    </CardContent>
  </Card>
);

export default function ProductionPage() {
  const navigate = useNavigate();
  return (
    <Box sx={{ 
      bgcolor: '#f8fafc', 
      minHeight: '100vh', 
      p: 3,
      fontFamily: 'Roboto, sans-serif'
    }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
        <Typography variant="h4" sx={{ 
          fontWeight: 700, 
          mb: 3, 
          color: '#212121',
          fontFamily: 'Roboto, sans-serif'
        }}>
          Production Management
        </Typography>
        
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(4, 1fr)'
          },
          gap: '18px',
          justifyItems: 'center'
        }}>
          {productionModules.map((module, index) => (
            <ModuleCard
              key={index}
              title={module.title}
              icon={module.icon}
              gradient={module.gradient}
              iconBg={module.iconBg}
              isLarge={module.isLarge}
              path={module.path}
              navigate={navigate}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}