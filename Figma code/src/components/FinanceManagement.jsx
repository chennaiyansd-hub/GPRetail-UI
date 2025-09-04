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
  AccountBalance,
  Dashboard as DashboardIcon,
  Payment,
  LocalShipping,
  CreditCard,
  AccountBalanceWallet,
  Receipt,
  LocalAtm,
  LibraryBooks,
  MenuBook,
  Calculate,
  TrendingUp,
  AttachMoney,
  BarChart,
  AccountBox,
  CurrencyExchange,
  Assessment,
  Settings,
  Tune,
  ArrowBack,
  AccountCircle,
  MonetizationOn,
  CurrencyRupee,
  Savings,
  TrendingDown
} from '@mui/icons-material';

// Import Finance submodule components
import { FinanceDashboard } from './finance/FinanceDashboard.jsx';
import { AccountsReceivable } from './finance/AccountsReceivable.jsx';
import { PettyCashManagementPage } from './finance/PettyCashManagementPage.jsx';
import { CreditSaleCollectionPage } from './finance/CreditSaleCollectionPage.jsx';

// Finance Sub-Module Components based on user requirements
const SupplierPayment = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Supplier Payment</Typography>
    <Typography>Manage payments to suppliers and vendors</Typography>
  </Box>
);

const TransportPayment = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Transport Payment</Typography>
    <Typography>Handle transport and logistics payment processing</Typography>
  </Box>
);

const CreditSaleCollection = ({ onBack, themeSettings, onNavigationChange }) => {
  return (
    <CreditSaleCollectionPage
      themeSettings={themeSettings}
      onBack={onBack}
      onNavigationChange={onNavigationChange}
    />
  );
};

const ManageLedger = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Manage Ledger</Typography>
    <Typography>Comprehensive ledger management and bookkeeping</Typography>
  </Box>
);

const VoucherEntry = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Voucher Entry</Typography>
    <Typography>Create and manage financial vouchers and entries</Typography>
  </Box>
);

// PettyCash component updated to use PettyCashManagementPage
const PettyCash = ({ onBack, themeSettings, onNavigationChange }) => {
  return (
    <PettyCashManagementPage
      themeSettings={themeSettings}
      onBack={onBack}
      onNavigationChange={onNavigationChange}
    />
  );
};

const ChequeBook = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Cheque Book</Typography>
    <Typography>Cheque book management and bank reconciliation</Typography>
  </Box>
);

const Daybook = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Daybook</Typography>
    <Typography>Daily financial transactions and record keeping</Typography>
  </Box>
);

const TrialBalance = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Trial Balance</Typography>
    <Typography>Generate and analyze trial balance reports</Typography>
  </Box>
);

const TradingAccount = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Trading Account</Typography>
    <Typography>Trading account statements and profit analysis</Typography>
  </Box>
);

const ProfitLossAccount = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Profit & Loss Account</Typography>
    <Typography>Comprehensive P&L statements and analysis</Typography>
  </Box>
);

const BalanceSheet = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Balance Sheet</Typography>
    <Typography>Balance sheet generation and financial position analysis</Typography>
  </Box>
);

const LoanReconciliation = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Loan Reconciliation</Typography>
    <Typography>Loan account reconciliation and payment tracking</Typography>
  </Box>
);

const IncentiveReport = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Incentive Report</Typography>
    <Typography>Employee incentive calculations and reports</Typography>
  </Box>
);

const OpeningBalance = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Opening Balance</Typography>
    <Typography>Manage opening balances for new financial periods</Typography>
  </Box>
);

const FinanceReports = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Finance Reports</Typography>
    <Typography>Comprehensive financial reporting and analytics</Typography>
  </Box>
);

const FinanceSettings = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Finance Settings</Typography>
    <Typography>Configure financial system parameters and preferences</Typography>
  </Box>
);

const FinancePersonalization = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Finance Personalization</Typography>
    <Typography>Customize finance dashboard and user preferences</Typography>
  </Box>
);

// Finance Sub-Modules Array - Exact same design as Warehouse with Finance-specific functions
const financeSubModules = [
  {
    id: 'finance-dashboard',
    title: 'Finance Dashboard',
    icon: DashboardIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: FinanceDashboard
  },
  {
    id: 'supplier-payment',
    title: 'Supplier Payment',
    icon: Payment,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: SupplierPayment
  },
  {
    id: 'transport-payment',
    title: 'Transport Payment',
    icon: LocalShipping,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: TransportPayment
  },
  {
    id: 'accounts-receivable',
    title: 'Accounts Receivable',
    icon: AccountCircle,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: AccountsReceivable
  },
  {
    id: 'credit-sale-collection',
    title: 'Credit Sale Collection',
    icon: CreditCard,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: CreditSaleCollection
  },
  {
    id: 'manage-ledger',
    title: 'Manage Ledger',
    icon: AccountBalanceWallet,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: ManageLedger
  },
  {
    id: 'voucher-entry',
    title: 'Voucher Entry',
    icon: Receipt,
    color: '#fdcb6e', // Yellow
    bgColor: 'rgba(253, 203, 110, 0.1)',
    component: VoucherEntry
  },
  {
    id: 'petty-cash',
    title: 'Petty Cash',
    icon: LocalAtm,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: PettyCash
  },
  {
    id: 'cheque-book',
    title: 'Cheque Book',
    icon: LibraryBooks,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: ChequeBook
  },
  {
    id: 'daybook',
    title: 'Daybook',
    icon: MenuBook,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: Daybook
  },
  {
    id: 'trial-balance',
    title: 'Trial Balance',
    icon: Calculate,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: TrialBalance
  },
  {
    id: 'trading-account',
    title: 'Trading Account',
    icon: TrendingUp,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: TradingAccount
  },
  {
    id: 'profit-loss-account',
    title: 'Profit & Loss Account',
    icon: TrendingDown,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: ProfitLossAccount
  },
  {
    id: 'balance-sheet',
    title: 'Balance Sheet',
    icon: BarChart,
    color: '#e17055', // Orange/Red
    bgColor: 'rgba(225, 112, 85, 0.1)',
    component: BalanceSheet
  },
  {
    id: 'loan-reconciliation',
    title: 'Loan Reconciliation',
    icon: AccountBox,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: LoanReconciliation
  },
  {
    id: 'incentive-report',
    title: 'Incentive Report',
    icon: Assessment,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: IncentiveReport
  },
  {
    id: 'opening-balance',
    title: 'Opening Balance',
    icon: Savings,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: OpeningBalance
  },
  {
    id: 'finance-reports',
    title: 'Finance Reports',
    icon: Assessment,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: FinanceReports
  },
  {
    id: 'finance-settings',
    title: 'Finance Settings',
    icon: Settings,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: FinanceSettings
  },
  {
    id: 'finance-personalization',
    title: 'Finance Personalization',
    icon: Tune,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: FinancePersonalization
  }
];

export function FinanceManagement({ themeSettings, onSubModuleChange, onNavigationChange }) {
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
    // Reset navigation state when going back to main Finance menu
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
    const selectedModule = financeSubModules.find(module => module.id === activeModule);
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
  if (activeModule && ['accounts-receivable', 'petty-cash', 'credit-sale-collection'].includes(activeModule)) {
    const selectedModule = financeSubModules.find(module => module.id === activeModule);
    const Component = selectedModule?.component || FinanceDashboard;
    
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
                <AccountBalance sx={{ fontSize: 16 }} />
                Finance Menus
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

  // Main Finance menu view - Beautiful tile design matching Warehouse exactly
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>


      {/* Finance Sub-Modules Grid - Beautiful tile design exactly like Warehouse */}
      <Grid container spacing={3}>
        {financeSubModules.map((module, index) => {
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