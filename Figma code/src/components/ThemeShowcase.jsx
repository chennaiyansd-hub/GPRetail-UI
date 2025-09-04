import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  TextField,
  Chip,
  IconButton,
  Avatar,
  Paper,
  Grid,
  Divider,
  Stack,
  Fab,
  Zoom,
  Grow,
  Slide,
  Fade,
} from '@mui/material';
import {
  TrendingUp,
  ShoppingCart,
  People,
  Warehouse,
  Star,
  DataObject,
  Speed,
  Diamond,
  Palette,
  Code,
  AutoGraph,
  DataUsage,
  Analytics,
  Add,
  FilterList,
  Search,
  Download,
  Upload,
  Refresh,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

export function ThemeShowcase({ themeVariant = 'best', isDark = false }) {
  // Sample data for charts
  const salesData = [
    { name: 'Jan', sales: 4000, orders: 240, revenue: 2400 },
    { name: 'Feb', sales: 3000, orders: 139, revenue: 2210 },
    { name: 'Mar', sales: 2000, orders: 980, revenue: 2290 },
    { name: 'Apr', sales: 2780, orders: 390, revenue: 2000 },
    { name: 'May', sales: 1890, orders: 480, revenue: 2181 },
    { name: 'Jun', sales: 2390, orders: 380, revenue: 2500 },
  ];

  const pieData = [
    { name: 'Cotton', value: 400, color: '#6a1b9a' },
    { name: 'Silk', value: 300, color: '#c2185b' },
    { name: 'Wool', value: 300, color: '#ff4081' },
    { name: 'Synthetic', value: 200, color: '#e1bee7' },
  ];

  const radarData = [
    { subject: 'Sales', A: 120, B: 110, fullMark: 150 },
    { subject: 'Quality', A: 98, B: 130, fullMark: 150 },
    { subject: 'Support', A: 86, B: 130, fullMark: 150 },
    { subject: 'Delivery', A: 99, B: 100, fullMark: 150 },
    { subject: 'Price', A: 85, B: 90, fullMark: 150 },
    { subject: 'Innovation', A: 65, B: 85, fullMark: 150 },
  ];

  // Sample data for DataGrid
  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'product', headerName: 'Product Name', width: 200 },
    { field: 'category', headerName: 'Category', width: 130 },
    { field: 'price', headerName: 'Price (₹)', type: 'number', width: 120 },
    { field: 'stock', headerName: 'Stock', type: 'number', width: 100 },
    { field: 'status', headerName: 'Status', width: 120 },
    { field: 'lastUpdated', headerName: 'Last Updated', width: 150 },
  ];

  const rows = [
    { id: 1, product: 'Cotton Fabric Premium', category: 'Cotton', price: 850, stock: 245, status: 'In Stock', lastUpdated: '2024-03-15' },
    { id: 2, product: 'Silk Blend Luxury', category: 'Silk', price: 1200, stock: 120, status: 'Low Stock', lastUpdated: '2024-03-14' },
    { id: 3, product: 'Woolen Winter Collection', category: 'Wool', price: 950, stock: 0, status: 'Out of Stock', lastUpdated: '2024-03-13' },
    { id: 4, product: 'Synthetic Sports Wear', category: 'Synthetic', price: 650, stock: 350, status: 'In Stock', lastUpdated: '2024-03-15' },
    { id: 5, product: 'Organic Cotton Premium', category: 'Cotton', price: 1100, stock: 89, status: 'Low Stock', lastUpdated: '2024-03-12' },
    { id: 6, product: 'Pure Silk Designer', category: 'Silk', price: 1800, stock: 45, status: 'Limited', lastUpdated: '2024-03-11' },
    { id: 7, product: 'Merino Wool Elite', category: 'Wool', price: 1400, stock: 125, status: 'In Stock', lastUpdated: '2024-03-15' },
    { id: 8, product: 'Tech Fabric Innovation', category: 'Synthetic', price: 750, stock: 280, status: 'In Stock', lastUpdated: '2024-03-14' },
  ];

  const [animationTrigger, setAnimationTrigger] = useState(false);

  useEffect(() => {
    setAnimationTrigger(true);
  }, []);

  const themeColors = {
    classic: { primary: '#1976d2', secondary: '#dc004e', accent: '#ff6f00' },
    advanced: { primary: '#0d47a1', secondary: '#00bcd4', accent: '#00e676', neon: '#00e5ff', cyber: '#ff6d00' },
    best: { primary: '#6a1b9a', secondary: '#c2185b', accent: '#ff4081', diamond: '#e1bee7', luxury: '#ad1457' }
  };

  const currentColors = themeColors[themeVariant] || themeColors.best;

  return (
    <Box sx={{ p: 3, minHeight: '100vh' }}>
      {/* Header */}
      <Fade in={animationTrigger} timeout={800}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h1" gutterBottom sx={{ 
            textAlign: 'center',
            background: themeVariant === 'best' ? 
              `linear-gradient(135deg, ${currentColors.primary} 0%, ${currentColors.accent} 100%)` : 
              currentColors.primary,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: themeVariant === 'best' ? 'transparent' : currentColors.primary,
          }}>
            {themeVariant.charAt(0).toUpperCase() + themeVariant.slice(1)} Theme Showcase
          </Typography>
          <Typography variant="h6" sx={{ textAlign: 'center', color: 'text.secondary', mb: 3 }}>
            Experience the power of {themeVariant} theme with advanced MUI X components
          </Typography>
        </Box>
      </Fade>

      <Grid container spacing={3}>
        {/* Advanced DataGrid */}
        <Grid item xs={12}>
          <Grow in={animationTrigger} timeout={1000}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <DataObject />
                    Advanced MUI X DataGrid
                  </Box>
                }
                action={
                  <Stack direction="row" spacing={1}>
                    <IconButton size="small">
                      <Search />
                    </IconButton>
                    <IconButton size="small">
                      <FilterList />
                    </IconButton>
                    <IconButton size="small">
                      <Download />
                    </IconButton>
                  </Stack>
                }
              />
              <CardContent>
                <Box sx={{ height: 400, width: '100%' }}>
                  <DataGrid
                    rows={rows}
                    columns={columns}
                    pageSize={5}
                    rowsPerPageOptions={[5, 10, 20]}
                    checkboxSelection
                    disableSelectionOnClick
                    sx={{
                      '& .MuiDataGrid-cell:hover': {
                        color: currentColors.primary,
                      },
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grow>
        </Grid>

        {/* Advanced Charts Section */}
        <Grid item xs={12} md={6}>
          <Slide direction="right" in={animationTrigger} timeout={1200}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TrendingUp />
                    Sales Analytics
                  </Box>
                }
              />
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="sales" 
                      stroke={currentColors.primary} 
                      fill={themeVariant === 'best' ? 
                        `url(#salesGradient)` : 
                        `${currentColors.primary}30`
                      } 
                    />
                    <defs>
                      <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={currentColors.primary} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={currentColors.accent} stopOpacity={0.2}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Slide>
        </Grid>

        <Grid item xs={12} md={6}>
          <Slide direction="left" in={animationTrigger} timeout={1200}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Analytics />
                    Product Distribution
                  </Box>
                }
              />
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={themeVariant === 'best' ? 2 : 0}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Slide>
        </Grid>

        {/* Performance Radar Chart */}
        <Grid item xs={12} md={6}>
          <Grow in={animationTrigger} timeout={1400}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Speed />
                    Performance Metrics
                  </Box>
                }
              />
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 150]} />
                    <Radar
                      name="Current"
                      dataKey="A"
                      stroke={currentColors.primary}
                      fill={currentColors.primary}
                      fillOpacity={0.3}
                    />
                    <Radar
                      name="Target"
                      dataKey="B"
                      stroke={currentColors.accent}
                      fill={currentColors.accent}
                      fillOpacity={0.3}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grow>
        </Grid>

        {/* Interactive Components Demo */}
        <Grid item xs={12} md={6}>
          <Fade in={animationTrigger} timeout={1600}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Palette />
                    Interactive Components
                  </Box>
                }
              />
              <CardContent sx={{ space: 3 }}>
                <Stack spacing={3}>
                  {/* Theme-specific buttons */}
                  <Box>
                    <Typography variant="h6" gutterBottom>Buttons</Typography>
                    <Stack direction="row" spacing={2} flexWrap="wrap">
                      <Button variant="contained" color="primary">
                        Primary Action
                      </Button>
                      <Button variant="outlined" color="primary">
                        Secondary Action
                      </Button>
                      <Button variant="text" color="primary">
                        Text Action
                      </Button>
                    </Stack>
                  </Box>

                  <Divider />

                  {/* Theme-specific text fields */}
                  <Box>
                    <Typography variant="h6" gutterBottom>Input Fields</Typography>
                    <Stack spacing={2}>
                      <TextField 
                        label="Product Name" 
                        variant="outlined" 
                        placeholder="Enter product name..."
                        fullWidth
                      />
                      <TextField 
                        label="Description" 
                        variant="outlined" 
                        multiline 
                        rows={3}
                        placeholder="Enter product description..."
                        fullWidth
                      />
                    </Stack>
                  </Box>

                  <Divider />

                  {/* Theme-specific chips and badges */}
                  <Box>
                    <Typography variant="h6" gutterBottom>Chips & Badges</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      <Chip label="In Stock" color="primary" />
                      <Chip label="Low Stock" color="secondary" />
                      <Chip label="Premium" variant="outlined" />
                      <Chip 
                        label="Best Seller" 
                        sx={{ 
                          background: themeVariant === 'best' ? 
                            `linear-gradient(135deg, ${currentColors.primary} 0%, ${currentColors.accent} 100%)` : 
                            currentColors.primary,
                          color: '#ffffff'
                        }} 
                      />
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Fade>
        </Grid>

        {/* Theme-specific Stats Cards */}
        <Grid item xs={12}>
          <Box>
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
              Dashboard Statistics
            </Typography>
            <Grid container spacing={3}>
              {[
                { title: 'Total Sales', value: '₹2,45,680', icon: ShoppingCart, change: '+12.5%', color: currentColors.primary },
                { title: 'Active Products', value: '1,248', icon: Warehouse, change: '+5.2%', color: currentColors.secondary },
                { title: 'Customers', value: '864', icon: People, change: '+8.1%', color: currentColors.accent },
                { title: 'Revenue Growth', value: '23.4%', icon: TrendingUp, change: '+2.8%', color: themeVariant === 'advanced' ? currentColors.neon : currentColors.primary },
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Grid item xs={12} sm={6} md={3} key={index}>
                    <Grow in={animationTrigger} timeout={800 + index * 200}>
                      <Card sx={{ 
                        height: '100%',
                        position: 'relative',
                        overflow: 'visible',
                        '&::before': themeVariant === 'best' ? {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `linear-gradient(135deg, ${stat.color}10 0%, ${currentColors.accent}05 100%)`,
                          borderRadius: 'inherit',
                          zIndex: 0,
                        } : {},
                      }}>
                        <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                            <Box sx={{ 
                              p: 2, 
                              borderRadius: themeVariant === 'classic' ? 1 : themeVariant === 'advanced' ? 0.5 : 3,
                              background: themeVariant === 'best' ? 
                                `linear-gradient(135deg, ${stat.color}20 0%, ${currentColors.accent}10 100%)` :
                                `${stat.color}15`,
                            }}>
                              <Icon sx={{ 
                                color: stat.color,
                                fontSize: themeVariant === 'best' ? 28 : 24,
                              }} />
                            </Box>
                            <Chip 
                              label={stat.change} 
                              size="small" 
                              color="primary"
                              sx={{ 
                                fontWeight: 600,
                                background: themeVariant === 'best' ? 
                                  `linear-gradient(135deg, ${currentColors.primary}20 0%, ${currentColors.accent}20 100%)` : undefined
                              }} 
                            />
                          </Box>
                          <Typography variant="h4" sx={{ 
                            fontWeight: themeVariant === 'best' ? 400 : 600,
                            mb: 1,
                            background: themeVariant === 'best' ? 
                              `linear-gradient(135deg, ${stat.color} 0%, ${currentColors.accent} 100%)` : stat.color,
                            WebkitBackgroundClip: themeVariant === 'best' ? 'text' : 'inherit',
                            WebkitTextFillColor: themeVariant === 'best' ? 'transparent' : 'inherit',
                            color: themeVariant === 'best' ? 'transparent' : stat.color,
                          }}>
                            {stat.value}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {stat.title}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grow>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Grid>

        {/* Advanced Bar Chart */}
        <Grid item xs={12} md={8}>
          <Slide direction="up" in={animationTrigger} timeout={1600}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <AutoGraph />
                    Monthly Performance Trends
                  </Box>
                }
                action={
                  <Stack direction="row" spacing={1}>
                    <Button size="small" variant="outlined">
                      Export
                    </Button>
                    <Button size="small" variant="contained">
                      Refresh
                    </Button>
                  </Stack>
                }
              />
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar 
                      dataKey="sales" 
                      fill={themeVariant === 'best' ? 
                        `url(#barGradient)` : 
                        currentColors.primary
                      }
                      radius={themeVariant === 'best' ? [8, 8, 0, 0] : [0, 0, 0, 0]}
                    />
                    <Bar 
                      dataKey="revenue" 
                      fill={themeVariant === 'best' ? 
                        `url(#barGradient2)` : 
                        currentColors.accent
                      }
                      radius={themeVariant === 'best' ? [8, 8, 0, 0] : [0, 0, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={currentColors.primary} stopOpacity={0.9}/>
                        <stop offset="95%" stopColor={currentColors.primary} stopOpacity={0.4}/>
                      </linearGradient>
                      <linearGradient id="barGradient2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={currentColors.accent} stopOpacity={0.9}/>
                        <stop offset="95%" stopColor={currentColors.accent} stopOpacity={0.4}/>
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Slide>
        </Grid>

        {/* Theme Features */}
        <Grid item xs={12} md={4}>
          <Slide direction="left" in={animationTrigger} timeout={1800}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {themeVariant === 'classic' && <Star />}
                    {themeVariant === 'advanced' && <Code />}
                    {themeVariant === 'best' && <Diamond />}
                    Theme Features
                  </Box>
                }
              />
              <CardContent>
                <Stack spacing={2}>
                  {themeVariant === 'classic' && (
                    <>
                      <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                        <Typography variant="subtitle2">Traditional Material Design</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Standard Material Design principles with clean typography
                        </Typography>
                      </Box>
                      <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                        <Typography variant="subtitle2">Roboto Typography</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Professional font family for business applications
                        </Typography>
                      </Box>
                    </>
                  )}

                  {themeVariant === 'advanced' && (
                    <>
                      <Box sx={{ 
                        p: 2, 
                        border: '2px solid', 
                        borderColor: currentColors.neon,
                        borderRadius: 0.5,
                        background: `linear-gradient(45deg, ${currentColors.tech}10 0%, ${currentColors.cyber}10 100%)`
                      }}>
                        <Typography variant="subtitle2" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
                          MUI X DATA GRID
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
                          Advanced data grid with cyber aesthetics
                        </Typography>
                      </Box>
                      <Box sx={{ 
                        p: 2, 
                        border: '2px solid', 
                        borderColor: currentColors.cyber,
                        borderRadius: 0.5,
                        background: `linear-gradient(45deg, ${currentColors.neon}10 0%, ${currentColors.accent}10 100%)`
                      }}>
                        <Typography variant="subtitle2" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
                          NEON ACCENTS
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
                          Tech-inspired neon color scheme
                        </Typography>
                      </Box>
                    </>
                  )}

                  {themeVariant === 'best' && (
                    <>
                      <Box sx={{ 
                        p: 3, 
                        border: '1px solid', 
                        borderColor: currentColors.diamond,
                        borderRadius: 4,
                        background: `linear-gradient(135deg, ${currentColors.diamond}20 0%, ${currentColors.luxury}10 100%)`,
                        backdropFilter: 'blur(10px)',
                      }}>
                        <Typography variant="subtitle1" sx={{ fontFamily: '"Playfair Display", serif' }}>
                          Premium MUI X Components
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Playfair Display", serif' }}>
                          Luxurious data grids with diamond aesthetics
                        </Typography>
                      </Box>
                      <Box sx={{ 
                        p: 3, 
                        border: '1px solid', 
                        borderColor: currentColors.luxury,
                        borderRadius: 4,
                        background: `linear-gradient(135deg, ${currentColors.luxury}15 0%, ${currentColors.accent}10 100%)`,
                        backdropFilter: 'blur(10px)',
                      }}>
                        <Typography variant="subtitle1" sx={{ fontFamily: '"Playfair Display", serif' }}>
                          Elegant Animations
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Playfair Display", serif' }}>
                          Sophisticated transitions and luxury interactions
                        </Typography>
                      </Box>
                    </>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Slide>
        </Grid>

        {/* Theme-specific Avatar Section */}
        <Grid item xs={12}>
          <Zoom in={animationTrigger} timeout={2000}>
            <Card>
              <CardHeader 
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <People />
                    User Interface Elements
                  </Box>
                }
              />
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                  {/* Avatar showcase */}
                  <Stack alignItems="center" spacing={1}>
                    <Avatar sx={{ 
                      width: themeVariant === 'best' ? 64 : 48, 
                      height: themeVariant === 'best' ? 64 : 48,
                      background: themeVariant === 'best' ? 
                        `linear-gradient(135deg, ${currentColors.primary} 0%, ${currentColors.accent} 100%)` :
                        currentColors.primary,
                      boxShadow: themeVariant === 'best' ? 
                        `0 8px 32px ${currentColors.primary}40` : 'none',
                    }}>
                      GP
                    </Avatar>
                    <Typography variant="caption">Profile Avatar</Typography>
                  </Stack>

                  {/* Icon buttons */}
                  <Stack alignItems="center" spacing={1}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton 
                        color="primary"
                        sx={{
                          background: themeVariant === 'best' ? 
                            `linear-gradient(135deg, ${currentColors.primary}20 0%, ${currentColors.accent}20 100%)` : 
                            themeVariant === 'advanced' ? 
                            `${currentColors.neon}20` : 'inherit'
                        }}
                      >
                        <Search />
                      </IconButton>
                      <IconButton 
                        color="primary"
                        sx={{
                          background: themeVariant === 'best' ? 
                            `linear-gradient(135deg, ${currentColors.luxury}20 0%, ${currentColors.diamond}20 100%)` : 
                            themeVariant === 'advanced' ? 
                            `${currentColors.cyber}20` : 'inherit'
                        }}
                      >
                        <FilterList />
                      </IconButton>
                      <IconButton 
                        color="primary"
                        sx={{
                          background: themeVariant === 'best' ? 
                            `linear-gradient(135deg, ${currentColors.accent}20 0%, ${currentColors.primary}20 100%)` : 
                            themeVariant === 'advanced' ? 
                            `${currentColors.tech}20` : 'inherit'
                        }}
                      >
                        <Download />
                      </IconButton>
                    </Box>
                    <Typography variant="caption">Action Buttons</Typography>
                  </Stack>

                  {/* Typography showcase */}
                  <Stack alignItems="center" spacing={1}>
                    <Typography 
                      variant={themeVariant === 'best' ? 'h4' : 'h5'}
                      sx={{ 
                        fontFamily: themeVariant === 'advanced' ? '"JetBrains Mono", monospace' :
                                   themeVariant === 'best' ? '"Playfair Display", serif' : 'inherit',
                        background: themeVariant === 'best' ? 
                          `linear-gradient(135deg, ${currentColors.primary} 0%, ${currentColors.accent} 100%)` : 
                          currentColors.primary,
                        WebkitBackgroundClip: themeVariant === 'best' ? 'text' : 'inherit',
                        WebkitTextFillColor: themeVariant === 'best' ? 'transparent' : 'inherit',
                        color: themeVariant === 'best' ? 'transparent' : currentColors.primary,
                      }}
                    >
                      Sample Text
                    </Typography>
                    <Typography variant="caption">Typography Style</Typography>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Zoom>
        </Grid>
      </Grid>

      {/* Theme-specific Floating Action Button */}
      <Zoom in={animationTrigger} timeout={2500}>
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            position: "fixed",
            bottom: themeVariant === 'best' ? 32 : 24,
            right: themeVariant === 'best' ? 32 : 24,
            zIndex: 1000,
          }}
        >
          <Add />
        </Fab>
      </Zoom>
    </Box>
  );
}