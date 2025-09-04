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
  Settings as SettingsIcon,
  Business,
  EmojiEvents,
  People,
  Pin,
  Apps,
  Print,
  TrendingUp,
  Reorder,
  History,
  Schedule,
  CloudSync,
} from '@mui/icons-material';

const settingsModules = [
  { title: 'Settings Module', icon: SettingsIcon, gradient: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)', iconBg: '#1976d2', isLarge: true, path: '/modules' },
  { title: 'Company', icon: Business, gradient: 'linear-gradient(135deg, #f3e5f5 0%, #ffffff 100%)', iconBg: '#9c27b0' },
  { title: 'Incentive Configuration', icon: EmojiEvents, gradient: 'linear-gradient(135deg, #e8f5e8 0%, #ffffff 100%)', iconBg: '#4caf50' },
  { title: 'User Management', icon: People, gradient: 'linear-gradient(135deg, #fff3e0 0%, #ffffff 100%)', iconBg: '#ff9800' },
  { title: 'Number Configuration', icon: Pin, gradient: 'linear-gradient(135deg, #fce4ec 0%, #ffffff 100%)', iconBg: '#e91e63' },
  { title: 'Application Settings', icon: Apps, gradient: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)', iconBg: '#009688' },
  { title: 'Printing Configuration', icon: Print, gradient: 'linear-gradient(135deg, #f1f8e9 0%, #ffffff 100%)', iconBg: '#8bc34a' },
  { title: 'Margin Controller', icon: TrendingUp, gradient: 'linear-gradient(135deg, #e8eaf6 0%, #ffffff 100%)', iconBg: '#3f51b5' },
  { title: 'Reorder Configuration', icon: Reorder, gradient: 'linear-gradient(135deg, #fff8e1 0%, #ffffff 100%)', iconBg: '#ffc107' },
  { title: 'Log Trace', icon: History, gradient: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)', iconBg: '#607d8b' },
  { title: 'Scheduler', icon: Schedule, gradient: 'linear-gradient(135deg, #e1f5fe 0%, #ffffff 100%)', iconBg: '#03a9f4' },
  { title: 'Data Migration', icon: CloudSync, gradient: 'linear-gradient(135deg, #f9fbe7 0%, #ffffff 100%)', iconBg: '#cddc39' },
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

export default function SettingsPage() {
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
          System Settings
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
          {settingsModules.map((module, index) => (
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