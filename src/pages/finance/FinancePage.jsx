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
  AccountBalance as FinanceIcon,
  Dashboard,
  Payment,
  LocalShipping,
  CreditCard,
  Inbox,
  AccountBalanceWallet,
  Receipt,
  MonetizationOn,
  Book,
  MenuBook,
  TrendingUp,
  TrendingDown,
  Balance,
  ShoppingCart,
  Assessment,
  AccountBox,
  Handshake,
  EmojiEvents,
  Link,
  Settings as SettingsIcon,
  AccountCircle,
  PersonOutline,
} from '@mui/icons-material';

const financeModules = [
  { title: 'Finance Module', icon: FinanceIcon, gradient: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)', iconBg: '#1976d2', isLarge: true, path: '/modules' },
  { title: 'Finance Dashboard', icon: Dashboard, gradient: 'linear-gradient(135deg, #f3e5f5 0%, #ffffff 100%)', iconBg: '#9c27b0' },
  { title: 'Supplier Payment', icon: Payment, gradient: 'linear-gradient(135deg, #e8f5e8 0%, #ffffff 100%)', iconBg: '#4caf50' },
  { title: 'Transport Payment', icon: LocalShipping, gradient: 'linear-gradient(135deg, #fff3e0 0%, #ffffff 100%)', iconBg: '#ff9800' },
  { title: 'Credit Sale Collection', icon: CreditCard, gradient: 'linear-gradient(135deg, #fce4ec 0%, #ffffff 100%)', iconBg: '#e91e63' },
  { title: 'GST Inbox', icon: Inbox, gradient: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)', iconBg: '#009688' },
  { title: 'Manage Ledger', icon: MenuBook, gradient: 'linear-gradient(135deg, #f1f8e9 0%, #ffffff 100%)', iconBg: '#8bc34a' },
  { title: 'Voucher Entry', icon: Receipt, gradient: 'linear-gradient(135deg, #e8eaf6 0%, #ffffff 100%)', iconBg: '#3f51b5' },
  { title: 'Petty Cash', icon: MonetizationOn, gradient: 'linear-gradient(135deg, #fff8e1 0%, #ffffff 100%)', iconBg: '#ffc107' },
  { title: 'Cheque Book', icon: Book, gradient: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)', iconBg: '#607d8b' },
  { title: 'Daybook', icon: MenuBook, gradient: 'linear-gradient(135deg, #e1f5fe 0%, #ffffff 100%)', iconBg: '#03a9f4' },
  { title: 'Payable', icon: TrendingDown, gradient: 'linear-gradient(135deg, #f9fbe7 0%, #ffffff 100%)', iconBg: '#cddc39' },
  { title: 'Receivable', icon: TrendingUp, gradient: 'linear-gradient(135deg, #fff3e0 0%, #ffffff 100%)', iconBg: '#ff5722' },
  { title: 'Trial Balance', icon: Balance, gradient: 'linear-gradient(135deg, #e0f7fa 0%, #ffffff 100%)', iconBg: '#00bcd4' },
  { title: 'Trading Account', icon: ShoppingCart, gradient: 'linear-gradient(135deg, #f3e5f5 0%, #ffffff 100%)', iconBg: '#673ab7' },
  { title: 'Profit & Loss Account', icon: Assessment, gradient: 'linear-gradient(135deg, #ffebee 0%, #ffffff 100%)', iconBg: '#f44336' },
  { title: 'Balance Sheet', icon: AccountBox, gradient: 'linear-gradient(135deg, #e8f5e8 0%, #ffffff 100%)', iconBg: '#2e7d32' },
  { title: 'Loan Reconciliation', icon: Handshake, gradient: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)', iconBg: '#424242' },
  { title: 'Incentive Report', icon: EmojiEvents, gradient: 'linear-gradient(135deg, #e1f5fe 0%, #ffffff 100%)', iconBg: '#0277bd' },
  { title: 'Tally Integration', icon: Link, gradient: 'linear-gradient(135deg, #fff8e1 0%, #ffffff 100%)', iconBg: '#f57c00' },
  { title: 'Tally Configuration', icon: SettingsIcon, gradient: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)', iconBg: '#00695c' },
  { title: 'Opening Balance', icon: AccountBalanceWallet, gradient: 'linear-gradient(135deg, #f3e5f5 0%, #ffffff 100%)', iconBg: '#7b1fa2' },
  { title: 'Finance Reports', icon: Assessment, gradient: 'linear-gradient(135deg, #e8eaf6 0%, #ffffff 100%)', iconBg: '#303f9f' },
  { title: 'Finance Settings', icon: SettingsIcon, gradient: 'linear-gradient(135deg, #fff3e0 0%, #ffffff 100%)', iconBg: '#e65100' },
  { title: 'Finance Personalization', icon: PersonOutline, gradient: 'linear-gradient(135deg, #e1f5fe 0%, #ffffff 100%)', iconBg: '#0288d1' },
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

export default function FinancePage() {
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
          Finance Management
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
          {financeModules.map((module, index) => (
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