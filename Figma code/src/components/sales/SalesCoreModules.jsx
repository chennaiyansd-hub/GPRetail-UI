import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Button,
  Avatar,
  Chip,
  Stack,
  Tooltip,
  Badge,
  useTheme,
  alpha,
} from '@mui/material';
import {
  LocalShipping as DeliveryChallanIcon,
  PointOfSale as POSIcon,
  Receipt as ReceiptIcon,
  Business as DealerIcon,
  AccountBalance as SettlementIcon,
  Inventory2 as DeliveryIcon,
  Search as LocatorIcon,
  AccountBalanceWallet as CashIcon,
  Badge as StickerIcon,
  Campaign as PromotionIcon,
  Email as InboxIcon,
  Assessment as ReportsIcon,
  ArrowForward as ArrowIcon,
  TrendingUp as SalesIcon,
  Store as StoreIcon,
  Receipt as InvoiceIcon,
  KeyboardReturn as ReturnIcon,
} from '@mui/icons-material';

// Sales Core Modules Data
const salesCoreModules = [
  {
    id: 'delivery-challan',
    title: 'Delivery Challan',
    description: 'Generate and manage delivery challans for shipments',
    icon: DeliveryChallanIcon,
    color: '#2196f3',
    count: 156,
    status: 'active',
    category: 'delivery'
  },
  {
    id: 'pos-sales',
    title: 'POS Sales',
    description: 'Point of sale transactions and billing',
    icon: POSIcon,
    color: '#4caf50',
    count: 89,
    status: 'active',
    category: 'sales'
  },
  {
    id: 'pos-sales-return',
    title: 'POS Sales Return',
    description: 'Process returns for point of sale transactions',
    icon: ReturnIcon,
    color: '#ff9800',
    count: 12,
    status: 'active',
    category: 'returns'
  },
  {
    id: 'dealer-sales-invoice',
    title: 'Dealer Sales Invoice',
    description: 'Generate invoices for dealer transactions',
    icon: InvoiceIcon,
    color: '#9c27b0',
    count: 78,
    status: 'active',
    category: 'invoice'
  },
  {
    id: 'dealer-invoice-return',
    title: 'Dealer Invoice Return',
    description: 'Process dealer invoice returns and credits',
    icon: ReturnIcon,
    color: '#f44336',
    count: 8,
    status: 'active',
    category: 'returns'
  },
  {
    id: 'settlement',
    title: 'Settlement',
    description: 'Daily settlement and reconciliation',
    icon: SettlementIcon,
    color: '#00bcd4',
    count: 24,
    status: 'active',
    category: 'finance'
  },
  {
    id: 'delivery',
    title: 'Delivery',
    description: 'Manage delivery schedules and tracking',
    icon: DeliveryIcon,
    color: '#795548',
    count: 145,
    status: 'active',
    category: 'delivery'
  },
  {
    id: 'stock-item-locator',
    title: 'Stock Item Locator',
    description: 'Locate items in warehouse and stores',
    icon: LocatorIcon,
    color: '#607d8b',
    count: 2340,
    status: 'active',
    category: 'inventory'
  },
  {
    id: 'cash-opening',
    title: 'Cash Opening',
    description: 'Daily cash opening balance entry',
    icon: CashIcon,
    color: '#4caf50',
    count: 8,
    status: 'active',
    category: 'cash'
  },
  {
    id: 'cash-closing',
    title: 'Cash Closing',
    description: 'Daily cash closing balance and reconciliation',
    icon: CashIcon,
    color: '#f44336',
    count: 7,
    status: 'active',
    category: 'cash'
  },
  {
    id: 'employee-sticker',
    title: 'Employee Sticker',
    description: 'Employee identification and barcode stickers',
    icon: StickerIcon,
    color: '#3f51b5',
    count: 45,
    status: 'active',
    category: 'hr'
  },
  {
    id: 'promotion-activator',
    title: 'Promotion Activator',
    description: 'Activate and manage promotional campaigns',
    icon: PromotionIcon,
    color: '#e91e63',
    count: 15,
    status: 'active',
    category: 'promotion'
  },
  {
    id: 'b2b-sales-inbox',
    title: 'B2B Sales Inbox',
    description: 'Manage B2B sales inquiries and communications',
    icon: InboxIcon,
    color: '#ff5722',
    count: 32,
    status: 'active',
    category: 'communication'
  },
  {
    id: 'reports',
    title: 'Reports',
    description: 'Comprehensive sales reports and analytics',
    icon: ReportsIcon,
    color: '#009688',
    count: 156,
    status: 'active',
    category: 'reports'
  },
];

// Category colors for filtering
const categoryColors = {
  sales: '#4caf50',
  delivery: '#2196f3',
  returns: '#ff9800',
  invoice: '#9c27b0',
  finance: '#00bcd4',
  inventory: '#607d8b',
  cash: '#795548',
  hr: '#3f51b5',
  promotion: '#e91e63',
  communication: '#ff5722',
  reports: '#009688',
};

export function SalesCoreModules({ onModuleSelect }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const theme = useTheme();

  const categories = [
    { id: 'all', label: 'All Modules', count: salesCoreModules.length },
    { id: 'sales', label: 'Sales', count: salesCoreModules.filter(m => m.category === 'sales').length },
    { id: 'delivery', label: 'Delivery', count: salesCoreModules.filter(m => m.category === 'delivery').length },
    { id: 'invoice', label: 'Invoice', count: salesCoreModules.filter(m => m.category === 'invoice').length },
    { id: 'returns', label: 'Returns', count: salesCoreModules.filter(m => m.category === 'returns').length },
    { id: 'cash', label: 'Cash Mgmt', count: salesCoreModules.filter(m => m.category === 'cash').length },
    { id: 'reports', label: 'Reports', count: salesCoreModules.filter(m => m.category === 'reports').length },
  ];

  const filteredModules = selectedCategory === 'all' 
    ? salesCoreModules 
    : salesCoreModules.filter(module => module.category === selectedCategory);

  const handleModuleClick = (module) => {
    console.log('Opening module:', module.title);
    if (onModuleSelect) {
      onModuleSelect(module);
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #42a5f5 0%, #2196f3 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <CardContent sx={{ position: 'relative', zIndex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                    Sales Core Modules
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    Complete sales operations management for textile retail business
                  </Typography>
                </Box>
                <Avatar sx={{ 
                  width: 64, 
                  height: 64, 
                  backgroundColor: alpha('#ffffff', 0.15),
                  backdropFilter: 'blur(10px)'
                }}>
                  <SalesIcon sx={{ fontSize: 32, color: 'white' }} />
                </Avatar>
              </Box>
            </CardContent>
            {/* Decorative background pattern */}
            <Box sx={{ 
              position: 'absolute',
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: '50%',
              backgroundColor: alpha('#ffffff', 0.1),
              zIndex: 0
            }} />
          </Card>
        </Grid>

        {/* Category Filters */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Module Categories
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {categories.map((category) => (
                  <Chip
                    key={category.id}
                    label={`${category.label} (${category.count})`}
                    onClick={() => setSelectedCategory(category.id)}
                    color={selectedCategory === category.id ? 'primary' : 'default'}
                    variant={selectedCategory === category.id ? 'filled' : 'outlined'}
                    sx={{ 
                      mb: 1,
                      fontWeight: selectedCategory === category.id ? 600 : 400,
                    }}
                  />
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Sales Core Modules Grid */}
        <Grid item xs={12}>
          <Grid container spacing={3}>
            {filteredModules.map((module) => {
              const IconComponent = module.icon;
              return (
                <Grid item xs={12} sm={6} md={4} lg={3} key={module.id}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      overflow: 'hidden',
                      border: `1px solid ${alpha(module.color, 0.2)}`,
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: `0 8px 25px ${alpha(module.color, 0.15)}`,
                        borderColor: alpha(module.color, 0.4),
                      },
                    }}
                    onClick={() => handleModuleClick(module)}
                  >
                    <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                      {/* Module Header */}
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            backgroundColor: alpha(module.color, 0.1),
                            border: `2px solid ${alpha(module.color, 0.2)}`,
                          }}
                        >
                          <IconComponent sx={{ fontSize: 24, color: module.color }} />
                        </Avatar>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Badge badgeContent={module.count} color="primary" max={999}>
                            <Box />
                          </Badge>
                          <IconButton 
                            size="small" 
                            sx={{ 
                              color: module.color,
                              backgroundColor: alpha(module.color, 0.1),
                              '&:hover': {
                                backgroundColor: alpha(module.color, 0.2),
                              },
                            }}
                          >
                            <ArrowIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Box>
                      </Box>

                      {/* Module Content */}
                      <Box sx={{ flex: 1 }}>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            fontWeight: 600, 
                            mb: 1,
                            color: 'var(--color-foreground)',
                            lineHeight: 1.3
                          }}
                        >
                          {module.title}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: 'var(--color-muted-foreground)',
                            lineHeight: 1.5,
                            mb: 2
                          }}
                        >
                          {module.description}
                        </Typography>
                        
                        {/* Module Footer */}
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
                          <Chip
                            label={module.category}
                            size="small"
                            sx={{
                              backgroundColor: alpha(categoryColors[module.category] || '#666', 0.1),
                              color: categoryColors[module.category] || '#666',
                              fontWeight: 500,
                              textTransform: 'capitalize',
                            }}
                          />
                          <Chip
                            label={module.status}
                            size="small"
                            color={module.status === 'active' ? 'success' : 'default'}
                            variant={module.status === 'active' ? 'filled' : 'outlined'}
                          />
                        </Box>
                      </Box>
                    </CardContent>

                    {/* Hover Effect Overlay */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `linear-gradient(135deg, ${alpha(module.color, 0.05)} 0%, ${alpha(module.color, 0.02)} 100%)`,
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        pointerEvents: 'none',
                        '.MuiCard-root:hover &': {
                          opacity: 1,
                        },
                      }}
                    />
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Sales Operations Summary
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#4caf50', mb: 1 }}>
                      {salesCoreModules.reduce((sum, module) => sum + module.count, 0).toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Transactions
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#2196f3', mb: 1 }}>
                      {salesCoreModules.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Active Modules
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#ff9800', mb: 1 }}>
                      {categories.length - 1}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Categories
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: '#9c27b0', mb: 1 }}>
                      100%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      System Uptime
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}