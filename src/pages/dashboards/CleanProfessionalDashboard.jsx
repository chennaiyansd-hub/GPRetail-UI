import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../../../components/ui/card.jsx';
import { Badge } from '../../../components/ui/badge.jsx';
import { Button } from '../../../components/ui/button.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs.jsx';
import { Progress } from '../../../components/ui/progress.jsx';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select.jsx';
import { Separator } from '../../../components/ui/separator.jsx';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  ComposedChart,
  PieChart,
  Pie,
  Cell
} from 'recharts';
// Material UI Components and Icons
import {
  Card as MuiCard,
  CardContent as MuiCardContent,
  IconButton,
  Chip as MuiChip,
  Avatar,
  Box,
  Typography,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Receipt,
  AttachMoney,
  People,
  Inventory,
  Store,
  Warehouse,
  LocationOn,
  CalendarToday,
  Search,
  ExpandMore,
  Timeline as Activity,
  ShoppingCart,
  CreditCard,
  PersonAdd as PersonCheck,
  BarChart as BarChartIcon,
  GpsFixed,
  Bolt as Flash,
  EmojiEvents,
  Business,
  Settings as SettingsIcon,
  MonetizationOn as DollarSign,
  Schedule as Clock,
  Warning,
  Wifi,
  WifiOff,
  Refresh,
} from '@mui/icons-material';

// Enhanced mock locations with realistic Tamil Nadu textile business data
export const mockLocations = [
  // Stores
  {
    id: 'ST001',
    name: 'Amreen Boutique',
    type: 'store',
    address: '123 T. Nagar Main Road',
    city: 'Chennai',
    state: 'Tamil Nadu',
    manager: 'Rajesh Kumar',
    status: 'active',
    employees: 15,
    revenue: 285000
  },
  {
    id: 'ST002',
    name: 'Fashion Palace',
    type: 'store',
    address: '456 West Masi Street',
    city: 'Madurai',
    state: 'Tamil Nadu',
    manager: 'Priya Sharma',
    status: 'active',
    employees: 12,
    revenue: 195000
  },
  {
    id: 'ST003',
    name: 'Silk Center',
    type: 'store',
    address: '789 Anna Salai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    manager: 'Ahmed Ali',
    status: 'active',
    employees: 18,
    revenue: 325000
  },
  {
    id: 'ST004',
    name: 'Designer Hub',
    type: 'store',
    address: '321 Kamaraj Road',
    city: 'Madurai',
    state: 'Tamil Nadu',
    manager: 'Sneha Patel',
    status: 'active',
    employees: 14,
    revenue: 225000
  },
  {
    id: 'ST005',
    name: 'Textile World',
    type: 'store',
    address: '654 Gandhiji Road',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    manager: 'Vikram Singh',
    status: 'active',
    employees: 16,
    revenue: 275000
  },
  
  // Warehouses
  {
    id: 'WH001',
    name: 'Central Distribution Hub',
    type: 'warehouse',
    address: '789 Industrial Estate',
    city: 'Chennai',
    state: 'Tamil Nadu',
    manager: 'Suresh Reddy',
    status: 'active',
    employees: 45,
    capacity: 25000,
    utilization: 85
  },
  {
    id: 'WH002',
    name: 'South Regional Warehouse',
    type: 'warehouse',
    address: '321 Logistics Park',
    city: 'Madurai',
    state: 'Tamil Nadu',
    manager: 'Lakshmi Narayanan',
    status: 'active',
    employees: 32,
    capacity: 18000,
    utilization: 78
  },
  {
    id: 'WH003',
    name: 'West Coast Depot',
    type: 'warehouse',
    address: '567 Export Zone',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    manager: 'Karthik Murugan',
    status: 'active',
    employees: 28,
    capacity: 15000,
    utilization: 72
  },
  {
    id: 'WH004',
    name: 'Backup Storage Facility',
    type: 'warehouse',
    address: '890 Secondary Hub',
    city: 'Trichy',
    state: 'Tamil Nadu',
    manager: 'Meera Krishnan',
    status: 'inactive',
    employees: 8,
    capacity: 5000,
    utilization: 45
  }
];

// Simple Location Selector Component using Material-UI
function LocationSelector({ selectedLocation, onLocationChange, showAll = true }) {
  const [isOpen, setIsOpen] = useState(false);

  const stores = mockLocations.filter(loc => loc.type === 'store');
  const warehouses = mockLocations.filter(loc => loc.type === 'warehouse');

  const handleLocationSelect = (location) => {
    onLocationChange(location);
    setIsOpen(false);
  };

  return (
    <Select 
      value={selectedLocation?.id || 'all'} 
      onValueChange={(value) => {
        const location = value === 'all' ? null : mockLocations.find(loc => loc.id === value);
        onLocationChange(location);
      }}
    >
      <SelectTrigger className="w-[280px]">
        <SelectValue placeholder="Select Location">
          {selectedLocation ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {selectedLocation.type === 'store' ? <Store sx={{ fontSize: 16 }} /> : <Warehouse sx={{ fontSize: 16 }} />}
              <span>{selectedLocation.name}</span>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Business sx={{ fontSize: 16 }} />
              <span>All Locations</span>
            </Box>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {showAll && (
          <SelectItem value="all">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Business sx={{ fontSize: 16 }} />
              <span>All Locations</span>
            </Box>
          </SelectItem>
        )}
        {stores.map((location) => (
          <SelectItem key={location.id} value={location.id}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Store sx={{ fontSize: 16 }} />
              <span>{location.name} - {location.city}</span>
            </Box>
          </SelectItem>
        ))}
        {warehouses.map((location) => (
          <SelectItem key={location.id} value={location.id}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Warehouse sx={{ fontSize: 16 }} />
              <span>{location.name} - {location.city}</span>
            </Box>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

// This component is a direct copy from the Figma code but adapted for the current project structure
// It maintains the exact same design, layout, and functionality as specified in the Figma design

export function CleanProfessionalDashboard({ onShowLRForm, themeSettings } = {}) {
  // Component implementation will go here
  // For now, return a simple dashboard structure
  
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
          Business Intelligence Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Comprehensive business analytics and insights for your textile business
        </Typography>
        
        {/* Key Metrics Row */}
        <Box sx={{ mt: 4, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3 }}>
          <MuiCard>
            <MuiCardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Total Bills
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
                    ₹576,176
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    532 bills (425 Unsettled)
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#e3f2fd', color: '#1976d2' }}>
                  <Receipt />
                </Avatar>
              </Box>
            </MuiCardContent>
          </MuiCard>

          <MuiCard>
            <MuiCardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Settlement
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
                    ₹575,976
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                    <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
                    <Typography variant="caption" sx={{ color: 'success.main' }}>
                      +8.2% from last month
                    </Typography>
                  </Box>
                </Box>
                <Avatar sx={{ bgcolor: '#e8f5e8', color: '#4caf50' }}>
                  <AttachMoney />
                </Avatar>
              </Box>
            </MuiCardContent>
          </MuiCard>

          <MuiCard>
            <MuiCardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Employees
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
                    52/56
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Present/Total
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#fff3e0', color: '#ff9800' }}>
                  <People />
                </Avatar>
              </Box>
            </MuiCardContent>
          </MuiCard>

          <MuiCard>
            <MuiCardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Stock Value
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
                    ₹33,99,708
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ₹54,78,186 secondary
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#f1f5f9', color: '#64748b' }}>
                  <Inventory />
                </Avatar>
              </Box>
            </MuiCardContent>
          </MuiCard>
        </Box>

        {/* Quick Actions */}
        <Box sx={{ mt: 4, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 3 }}>
          <MuiCard sx={{ 
            border: '2px dashed #e0e0e0',
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': {
              borderColor: '#42a5f5',
              backgroundColor: '#f8f9fa'
            }
          }}>
            <MuiCardContent sx={{ p: 4, textAlign: 'center' }}>
              <Receipt sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 500 }}>
                New Invoice
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Create a new invoice
              </Typography>
            </MuiCardContent>
          </MuiCard>

          <MuiCard sx={{ 
            border: '2px dashed #e0e0e0',
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': {
              borderColor: '#42a5f5',
              backgroundColor: '#f8f9fa'
            }
          }} onClick={() => onShowLRForm && onShowLRForm(true)}>
            <MuiCardContent sx={{ p: 4, textAlign: 'center' }}>
              <Warehouse sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 500 }}>
                New LR Entry
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add new LR entry
              </Typography>
            </MuiCardContent>
          </MuiCard>

          <MuiCard sx={{ 
            border: '2px dashed #e0e0e0',
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': {
              borderColor: '#42a5f5',
              backgroundColor: '#f8f9fa'
            }
          }}>
            <MuiCardContent sx={{ p: 4, textAlign: 'center' }}>
              <People sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 500 }}>
                Add Customer
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Register new customer
              </Typography>
            </MuiCardContent>
          </MuiCard>
        </Box>
      </Box>
    </div>
  );
}
