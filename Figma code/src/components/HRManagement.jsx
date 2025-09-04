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
  PersonAdd,
  Dashboard as DashboardIcon,
  People,
  AccountBalance,
  MonetizationOn,
  TrendingUp,
  MoneyOff,
  Payment,
  Work,
  CreditCard,
  Receipt,
  Schedule,
  BeachAccess,
  EventNote,
  Event,
  LocationOn,
  Assignment,
  Assessment,
  Tune,
  AddBox,
  EmojiEvents,
  Gavel,
  BarChart,
  PersonOutline,
  Settings,
  ArrowBack
} from '@mui/icons-material';

// HR Sub-Module Components based on user requirements
const HRDashboard = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>HR Dashboard</Typography>
    <Typography>Comprehensive overview of HR operations, employee metrics, and organizational insights</Typography>
  </Box>
);

const Employee = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Employee</Typography>
    <Typography>Complete employee database, profiles, and personnel management</Typography>
  </Box>
);

const SalaryStructure = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Salary Structure</Typography>
    <Typography>Define and manage salary structures and compensation plans</Typography>
  </Box>
);

const SalaryManagement = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Salary Management</Typography>
    <Typography>Manage employee salaries and compensation administration</Typography>
  </Box>
);

const IncrementManagement = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Increment Management</Typography>
    <Typography>Handle salary increments and promotion adjustments</Typography>
  </Box>
);

const SalaryDeduction = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Salary Deduction</Typography>
    <Typography>Manage salary deductions and adjustment policies</Typography>
  </Box>
);

const PayrollProcessing = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Payroll Processing</Typography>
    <Typography>Process monthly payroll and salary calculations</Typography>
  </Box>
);

const CustomPayroll = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Custom Payroll</Typography>
    <Typography>Create custom payroll configurations and special payments</Typography>
  </Box>
);

const EmployeeAdvance = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Employee Advance</Typography>
    <Typography>Manage employee advance payments and loans</Typography>
  </Box>
);

const PaySlip = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Pay Slip</Typography>
    <Typography>Generate and manage employee pay slips</Typography>
  </Box>
);

const ShiftAllocation = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Shift Allocation</Typography>
    <Typography>Allocate and manage employee work shifts</Typography>
  </Box>
);

const EmployeeLeave = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Employee Leave</Typography>
    <Typography>Handle employee leave requests and approvals</Typography>
  </Box>
);

const PermissionLeaveSlip = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Permission/Leave Slip</Typography>
    <Typography>Process permission requests and leave slip generation</Typography>
  </Box>
);

const HolidayMaster = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Holiday Master</Typography>
    <Typography>Manage public holidays and company calendar</Typography>
  </Box>
);

const EmployeeInOut = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Employee In/Out</Typography>
    <Typography>Track employee check-in and check-out times</Typography>
  </Box>
);

const FormGeneration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Form Generation</Typography>
    <Typography>Generate various HR forms and documents</Typography>
  </Box>
);

const PayrollReport = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Payroll Report</Typography>
    <Typography>Generate comprehensive payroll reports and analytics</Typography>
  </Box>
);

const Configuration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Configuration</Typography>
    <Typography>Configure HR system parameters and settings</Typography>
  </Box>
);

const AdditionalPayroll = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Additional Payroll</Typography>
    <Typography>Process additional payments and special allowances</Typography>
  </Box>
);

const BonusProcessing = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Bonus Processing</Typography>
    <Typography>Calculate and process employee bonuses and incentives</Typography>
  </Box>
);

const FineCalculation = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Fine Calculation</Typography>
    <Typography>Calculate and apply employee fines and penalties</Typography>
  </Box>
);

const HRReport = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>HR Report</Typography>
    <Typography>Generate comprehensive HR reports and analytics</Typography>
  </Box>
);

const HRPersonalization = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>HR Personalization</Typography>
    <Typography>Customize HR dashboard and user preferences</Typography>
  </Box>
);

const HRSettings = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>HR Settings</Typography>
    <Typography>Configure HR system parameters and preferences</Typography>
  </Box>
);

// HR Sub-Modules Array - Exact same design as Warehouse with HR-specific functions
const hrSubModules = [
  {
    id: 'hr-dashboard',
    title: 'HR Dashboard',
    icon: DashboardIcon,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: HRDashboard
  },
  {
    id: 'employee',
    title: 'Employee',
    icon: People,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: Employee
  },
  {
    id: 'salary-structure',
    title: 'Salary Structure',
    icon: AccountBalance,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: SalaryStructure
  },
  {
    id: 'salary-management',
    title: 'Salary Management',
    icon: MonetizationOn,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: SalaryManagement
  },
  {
    id: 'increment-management',
    title: 'Increment Management',
    icon: TrendingUp,
    color: '#6c5ce7', // Purple
    bgColor: 'rgba(108, 92, 231, 0.1)',
    component: IncrementManagement
  },
  {
    id: 'salary-deduction',
    title: 'Salary Deduction',
    icon: MoneyOff,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: SalaryDeduction
  },
  {
    id: 'payroll-processing',
    title: 'Payroll Processing',
    icon: Payment,
    color: '#fdcb6e', // Yellow
    bgColor: 'rgba(253, 203, 110, 0.1)',
    component: PayrollProcessing
  },
  {
    id: 'custom-payroll',
    title: 'Custom Payroll',
    icon: Work,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: CustomPayroll
  },
  {
    id: 'employee-advance',
    title: 'Employee Advance',
    icon: CreditCard,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: EmployeeAdvance
  },
  {
    id: 'pay-slip',
    title: 'Pay Slip',
    icon: Receipt,
    color: '#fd79a8', // Pink
    bgColor: 'rgba(253, 121, 168, 0.1)',
    component: PaySlip
  },
  {
    id: 'shift-allocation',
    title: 'Shift Allocation',
    icon: Schedule,
    color: '#00b894', // Green
    bgColor: 'rgba(0, 184, 148, 0.1)',
    component: ShiftAllocation
  },
  {
    id: 'employee-leave',
    title: 'Employee Leave',
    icon: BeachAccess,
    color: '#a29bfe', // Light Purple
    bgColor: 'rgba(162, 155, 254, 0.1)',
    component: EmployeeLeave
  },
  {
    id: 'permission-leave-slip',
    title: 'Permission/Leave Slip',
    icon: EventNote,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: PermissionLeaveSlip
  },
  {
    id: 'holiday-master',
    title: 'Holiday Master',
    icon: Event,
    color: '#e17055', // Orange/Red
    bgColor: 'rgba(225, 112, 85, 0.1)',
    component: HolidayMaster
  },
  {
    id: 'employee-in-out',
    title: 'Employee In/Out',
    icon: LocationOn,
    color: '#0984e3', // Blue
    bgColor: 'rgba(9, 132, 227, 0.1)',
    component: EmployeeInOut
  },
  {
    id: 'form-generation',
    title: 'Form Generation',
    icon: Assignment,
    color: '#55a3ff', // Light Blue
    bgColor: 'rgba(85, 163, 255, 0.1)',
    component: FormGeneration
  },
  {
    id: 'payroll-report',
    title: 'Payroll Report',
    icon: Assessment,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: PayrollReport
  },
  {
    id: 'configuration',
    title: 'Configuration',
    icon: Tune,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: Configuration
  },
  {
    id: 'additional-payroll',
    title: 'Additional Payroll',
    icon: AddBox,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: AdditionalPayroll
  },
  {
    id: 'bonus-processing',
    title: 'Bonus Processing',
    icon: EmojiEvents,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: BonusProcessing
  },
  {
    id: 'fine-calculation',
    title: 'Fine Calculation',
    icon: Gavel,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: FineCalculation
  },
  {
    id: 'hr-report',
    title: 'HR Report',
    icon: BarChart,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: HRReport
  },
  {
    id: 'hr-personalization',
    title: 'HR Personalization',
    icon: PersonOutline,
    color: '#e84393', // Pink/Purple
    bgColor: 'rgba(232, 67, 147, 0.1)',
    component: HRPersonalization
  },
  {
    id: 'hr-settings',
    title: 'HR Settings',
    icon: Settings,
    color: '#636e72', // Gray
    bgColor: 'rgba(99, 110, 114, 0.1)',
    component: HRSettings
  }
];

export function HRManagement({ themeSettings, onSubModuleChange, onNavigationChange }) {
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
    // Reset navigation state when going back to main HR menu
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
    const selectedModule = hrSubModules.find(module => module.id === activeModule);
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
  if (activeModule && ['employee'].includes(activeModule)) {
    const selectedModule = hrSubModules.find(module => module.id === activeModule);
    const Component = selectedModule?.component || HRDashboard;
    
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
                <PersonAdd sx={{ fontSize: 16 }} />
                HR Menus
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

  // Main HR menu view - Beautiful tile design matching Warehouse exactly
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3
    }}>
      {/* HR Sub-Modules Grid - Beautiful tile design exactly like Warehouse */}
      <Grid container spacing={3}>
        {hrSubModules.map((module, index) => {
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