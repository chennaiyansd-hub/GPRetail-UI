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
  Settings,
  Business,
  TrendingUp,
  People,
  FormatListNumbered,
  Apps,
  Print,
  TrendingDown,
  Autorenew,
  ListAlt,
  Schedule,
  CloudSync,
  Schema,
  CloudDownload,
  CloudUpload,
  CloudOff,
  RestartAlt,
  Sync,
  ArrowBack
} from '@mui/icons-material';

// Settings Sub-Module Components based on user requirements
const CompanyConfigurations = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Company & Configurations</Typography>
    <Typography>Comprehensive company profile and business configurations</Typography>
  </Box>
);

const Company = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Company</Typography>
    <Typography>Company profile, registration details, and business information</Typography>
  </Box>
);

const IncentiveConfiguration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Incentive Configuration</Typography>
    <Typography>Configure incentive structures and reward systems</Typography>
  </Box>
);

const UserManagement = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>User Management</Typography>
    <Typography>Manage users, roles, and access permissions</Typography>
  </Box>
);

const NumberConfiguration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Number Configuration</Typography>
    <Typography>Configure number sequences and numbering formats</Typography>
  </Box>
);

const ApplicationSettings = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Application Settings</Typography>
    <Typography>General application settings and preferences</Typography>
  </Box>
);

const PrintingConfiguration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Printing Configuration</Typography>
    <Typography>Configure printing settings and template formats</Typography>
  </Box>
);

const MarginController = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Margin Controller</Typography>
    <Typography>Control profit margins and pricing strategies</Typography>
  </Box>
);

const ReorderConfiguration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Reorder Configuration</Typography>
    <Typography>Configure automatic reorder points and quantities</Typography>
  </Box>
);

const LogTrace = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Log Trace</Typography>
    <Typography>System logs and activity tracking</Typography>
  </Box>
);

const Scheduler = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Scheduler</Typography>
    <Typography>Automated task scheduling and job management</Typography>
  </Box>
);

const DataMigration = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Data Migration</Typography>
    <Typography>Import and export data between systems</Typography>
  </Box>
);

const SchemaManagerCommandManager = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Schema Manager & Command Manager</Typography>
    <Typography>Database schema management and command execution</Typography>
  </Box>
);

const Download = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Download</Typography>
    <Typography>Download system data and configurations</Typography>
  </Box>
);

const Upload = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Upload</Typography>
    <Typography>Upload data and configuration files</Typography>
  </Box>
);

const OfflineManager = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Offline Manager</Typography>
    <Typography>Manage offline operations and data synchronization</Typography>
  </Box>
);

const OfflineDownload = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Offline Download</Typography>
    <Typography>Download data for offline operations</Typography>
  </Box>
);

const OfflineUpload = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Offline Upload</Typography>
    <Typography>Upload offline data to server</Typography>
  </Box>
);

const ScheduleComponent = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Schedule</Typography>
    <Typography>Schedule system operations and maintenance</Typography>
  </Box>
);

const ResetSequence = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Reset Sequence</Typography>
    <Typography>Reset number sequences and system counters</Typography>
  </Box>
);

const SyncOffline = ({ onBack, themeSettings, onNavigationChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h5" sx={{ mb: 2 }}>Sync Offline</Typography>
    <Typography>Synchronize offline data with server</Typography>
  </Box>
);

// Settings Sub-Modules Array - All 21 function tiles without the main Settings tile
const settingsSubModules = [
  {
    id: 'company-configurations',
    title: 'Company & Configurations',
    icon: Business,
    color: '#4caf50', // Green
    bgColor: 'rgba(76, 175, 80, 0.1)',
    component: CompanyConfigurations,
    size: 'medium'
  },
  {
    id: 'company',
    title: 'Company',
    icon: Business,
    color: '#4caf50', // Green
    bgColor: 'rgba(76, 175, 80, 0.1)',
    component: Company,
    size: 'small'
  },
  {
    id: 'incentive-configuration',
    title: 'Incentive Configuration',
    icon: TrendingUp,
    color: '#2196f3', // Blue
    bgColor: 'rgba(33, 150, 243, 0.1)',
    component: IncentiveConfiguration,
    size: 'small'
  },
  {
    id: 'user-management',
    title: 'User Management',
    icon: People,
    color: '#9c27b0', // Purple
    bgColor: 'rgba(156, 39, 176, 0.1)',
    component: UserManagement,
    size: 'small'
  },
  {
    id: 'number-configuration',
    title: 'Number Configuration',
    icon: FormatListNumbered,
    color: '#ff9800', // Orange
    bgColor: 'rgba(255, 152, 0, 0.1)',
    component: NumberConfiguration,
    size: 'small'
  },
  {
    id: 'application-settings',
    title: 'Application Settings',
    icon: Apps,
    color: '#e91e63', // Pink
    bgColor: 'rgba(233, 30, 99, 0.1)',
    component: ApplicationSettings,
    size: 'small'
  },
  {
    id: 'printing-configuration',
    title: 'Printing Configuration',
    icon: Print,
    color: '#ff5722', // Deep Orange
    bgColor: 'rgba(255, 87, 34, 0.1)',
    component: PrintingConfiguration,
    size: 'small'
  },
  {
    id: 'margin-controller',
    title: 'Margin Controller',
    icon: TrendingDown,
    color: '#607d8b', // Blue Grey
    bgColor: 'rgba(96, 125, 139, 0.1)',
    component: MarginController,
    size: 'small'
  },
  {
    id: 'reorder-configuration',
    title: 'Reorder Configuration',
    icon: Autorenew,
    color: '#795548', // Brown
    bgColor: 'rgba(121, 85, 72, 0.1)',
    component: ReorderConfiguration,
    size: 'small'
  },
  {
    id: 'log-trace',
    title: 'Log Trace',
    icon: ListAlt,
    color: '#ffc107', // Amber
    bgColor: 'rgba(255, 193, 7, 0.1)',
    component: LogTrace,
    size: 'small'
  },
  {
    id: 'scheduler',
    title: 'Scheduler',
    icon: Schedule,
    color: '#9c27b0', // Purple
    bgColor: 'rgba(156, 39, 176, 0.1)',
    component: Scheduler,
    size: 'small'
  },
  {
    id: 'data-migration',
    title: 'Data Migration',
    icon: CloudSync,
    color: '#e91e63', // Pink
    bgColor: 'rgba(233, 30, 99, 0.1)',
    component: DataMigration,
    size: 'small'
  },
  {
    id: 'schema-manager-command-manager',
    title: 'Schema Manager & Command Manager',
    icon: Schema,
    color: '#2196f3', // Blue
    bgColor: 'rgba(33, 150, 243, 0.1)',
    component: SchemaManagerCommandManager,
    size: 'medium'
  },
  {
    id: 'download',
    title: 'Download',
    icon: CloudDownload,
    color: '#4caf50', // Green
    bgColor: 'rgba(76, 175, 80, 0.1)',
    component: Download,
    size: 'small'
  },
  {
    id: 'upload',
    title: 'Upload',
    icon: CloudUpload,
    color: '#4caf50', // Green
    bgColor: 'rgba(76, 175, 80, 0.1)',
    component: Upload,
    size: 'small'
  },
  {
    id: 'offline-manager',
    title: 'Offline Manager',
    icon: CloudOff,
    color: '#607d8b', // Blue Grey
    bgColor: 'rgba(96, 125, 139, 0.1)',
    component: OfflineManager,
    size: 'medium'
  },
  {
    id: 'offline-download',
    title: 'Offline Download',
    icon: CloudDownload,
    color: '#ff9800', // Orange
    bgColor: 'rgba(255, 152, 0, 0.1)',
    component: OfflineDownload,
    size: 'small'
  },
  {
    id: 'offline-upload',
    title: 'Offline Upload',
    icon: CloudUpload,
    color: '#ff9800', // Orange
    bgColor: 'rgba(255, 152, 0, 0.1)',
    component: OfflineUpload,
    size: 'small'
  },
  {
    id: 'schedule',
    title: 'Schedule',
    icon: Schedule,
    color: '#ff5722', // Deep Orange
    bgColor: 'rgba(255, 87, 34, 0.1)',
    component: ScheduleComponent,
    size: 'small'
  },
  {
    id: 'reset-sequence',
    title: 'Reset Sequence',
    icon: RestartAlt,
    color: '#795548', // Brown
    bgColor: 'rgba(121, 85, 72, 0.1)',
    component: ResetSequence,
    size: 'small'
  },
  {
    id: 'sync-offline',
    title: 'Sync Offline',
    icon: Sync,
    color: '#9c27b0', // Purple
    bgColor: 'rgba(156, 39, 176, 0.1)',
    component: SyncOffline,
    size: 'small'
  }
];

export function AdvancedSettings({ themeSettings, onThemeSettingsUpdate, onSubModuleChange, onNavigationChange }) {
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
    // Reset navigation state when going back to main Settings menu
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: [],
        canGoBack: false,
        onBack: null
      });
    }
  }, [onSubModuleChange, onNavigationChange]);

  // If a module is selected, render its component
  if (activeModule) {
    const selectedModule = settingsSubModules.find(module => module.id === activeModule);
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

  // Main Settings page view - Clean grid layout with all 21 function tiles
  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      p: 3,
      position: 'relative'
    }}>
      {/* Settings Function Tiles - Full Width Grid */}
      <Grid container spacing={2.5}>
        {settingsSubModules.map((module, index) => {
          const Icon = module.icon;
          const isHovered = hoveredCard === module.id;
          
          return (
            <Grid 
              item 
              xs={6} 
              sm={4} 
              md={module.size === 'medium' ? 4 : 3} 
              lg={module.size === 'medium' ? 3 : 2.4}
              key={module.id}
            >
              <Fade in={true} timeout={800 + index * 50}>
                <Card
                  sx={{
                    height: 100,
                    cursor: 'pointer',
                    background: isHovered 
                      ? `linear-gradient(135deg, ${module.color} 0%, ${module.color}dd 100%)`
                      : `linear-gradient(135deg, ${module.bgColor} 0%, ${module.color}15 100%)`,
                    border: `2px solid ${isHovered ? module.color : 'transparent'}`,
                    borderRadius: 2,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isHovered ? 'translateY(-4px) scale(1.02)' : 'translateY(0) scale(1)',
                    boxShadow: isHovered 
                      ? `0 8px 20px rgba(0,0,0,0.15), 0 0 0 1px ${module.color}20`
                      : '0 2px 6px rgba(0,0,0,0.08)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -5,
                      right: -5,
                      width: 30,
                      height: 30,
                      background: `${module.color}15`,
                      borderRadius: '50%',
                      transition: 'all 0.3s ease',
                      transform: isHovered ? 'scale(2)' : 'scale(1)',
                    }
                  }}
                  onMouseEnter={() => setHoveredCard(module.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleModuleClick(module.id)}
                >
                  <CardContent sx={{ 
                    p: 2,
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : module.color,
                        borderRadius: 1.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        backdropFilter: isHovered ? 'blur(10px)' : 'none',
                        boxShadow: isHovered ? '0 2px 6px rgba(0,0,0,0.2)' : '0 1px 4px rgba(0,0,0,0.1)',
                        mb: 1,
                        flexShrink: 0
                      }}
                    >
                      <Icon sx={{ 
                        color: '#ffffff', 
                        fontSize: 18,
                        filter: isHovered ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))' : 'none'
                      }} />
                    </Box>
                    
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        color: isHovered ? '#ffffff' : '#2c2c2c',
                        lineHeight: 1.2,
                        textShadow: isHovered ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
                        transition: 'all 0.3s ease',
                        textAlign: 'center',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical'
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