import React from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
} from '@mui/material'
import {
  CheckCircle,
  Build,
  Timeline,
  Settings,
} from '@mui/icons-material'

const PlaceholderPage = ({ title = 'Feature Coming Soon' }) => {
  const getFeaturesByTitle = (title) => {
    switch (title) {
      case 'Sales Management':
        return [
          'Lead management and opportunity tracking',
          'Sales pipeline and forecasting',
          'Quotation and proposal generation',
          'Order processing and fulfillment',
          'Sales performance analytics',
          'Customer relationship tracking'
        ]
      case 'Finance Management':
        return [
          'Accounts receivable and payable tracking',
          'Invoice generation and payment processing',
          'Financial reporting and statements',
          'Tax calculation and compliance',
          'Budget planning and expense tracking',
          'Cash flow management and forecasting'
        ]
      case 'Human Resources':
        return [
          'Employee records and profile management',
          'Attendance tracking and leave management',
          'Payroll processing and salary management',
          'Performance evaluation and appraisals',
          'Recruitment and onboarding processes',
          'Training and development tracking'
        ]
      case 'Analytics & Reporting':
        return [
          'Real-time business performance dashboards',
          'Sales and revenue trend analysis',
          'Inventory turnover and stock analytics',
          'Customer behavior and purchase patterns',
          'Profit margin analysis by product/category',
          'Customizable reports and data exports'
        ]
      case 'Master Data Management':
        return [
          'Product master data and catalog management',
          'Customer and vendor master records',
          'Price lists and discount management',
          'Tax configuration and rate management',
          'User roles and permission management',
          'System configuration and parameters'
        ]
      case 'System Settings':
        return [
          'Company profile and branding settings',
          'User management and access control',
          'System integration and API settings',
          'Notification preferences and templates',
          'Data backup and security settings',
          'Audit logs and system monitoring'
        ]
      default:
        return [
          'Feature planning and development',
          'User interface design',
          'Backend integration',
          'Testing and quality assurance',
          'Documentation and training',
          'Deployment and maintenance'
        ]
    }
  }

  const features = getFeaturesByTitle(title)

  const getIcon = (title) => {
    switch (title) {
      case 'Sales Management':
        return <Timeline style={{ fontSize: 48, color: '#1976d2' }} />
      case 'Finance Management':
        return <Timeline style={{ fontSize: 48, color: '#1976d2' }} />
      case 'Human Resources':
        return <Timeline style={{ fontSize: 48, color: '#1976d2' }} />
      case 'Analytics & Reporting':
        return <Timeline style={{ fontSize: 48, color: '#1976d2' }} />
      case 'Master Data Management':
        return <Settings style={{ fontSize: 48, color: '#1976d2' }} />
      case 'System Settings':
        return <Settings style={{ fontSize: 48, color: '#1976d2' }} />
      default:
        return <Build style={{ fontSize: 48, color: '#1976d2' }} />
    }
  }

  return (
    <Box style={{ maxWidth: 1200, margin: '0 auto' }}>
      <Card style={{ marginBottom: 32, background: 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)' }}>
        <CardContent style={{ padding: 48, textAlign: 'center', color: 'white' }}>
          <Box style={{ marginBottom: 24 }}>
            {getIcon(title)}
          </Box>
          <Typography variant="h3" style={{ fontWeight: 600, marginBottom: 16 }}>
            {title}
          </Typography>
          <Typography variant="h6" style={{ opacity: 0.9, fontWeight: 400 }}>
            This feature is currently under development and will be available soon
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent style={{ padding: 32 }}>
              <Typography variant="h5" style={{ fontWeight: 500, marginBottom: 24 }}>
                Planned Features
              </Typography>
              <List>
                {features.map((feature, index) => (
                  <ListItem key={index} style={{ paddingLeft: 0 }}>
                    <ListItemIcon>
                      <CheckCircle style={{ color: '#4caf50' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={feature}
                      primaryTypographyProps={{
                        style: { fontSize: '1rem', fontWeight: 400 }
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card style={{ marginBottom: 24 }}>
            <CardContent style={{ padding: 24 }}>
              <Typography variant="h6" style={{ fontWeight: 500, marginBottom: 16 }}>
                Development Status
              </Typography>
              <Box style={{ marginBottom: 16 }}>
                <Typography variant="body2" style={{ marginBottom: 8 }}>
                  Planning Phase
                </Typography>
                <Box style={{
                  width: '100%',
                  height: 8,
                  backgroundColor: '#e0e0e0',
                  borderRadius: 4,
                  overflow: 'hidden'
                }}>
                  <Box style={{
                    width: '25%',
                    height: '100%',
                    backgroundColor: '#4caf50',
                    borderRadius: 4
                  }} />
                </Box>
              </Box>
              <Typography variant="body2" style={{ color: '#757575' }}>
                We're currently in the planning and design phase for this feature.
              </Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent style={{ padding: 24 }}>
              <Typography variant="h6" style={{ fontWeight: 500, marginBottom: 16 }}>
                Get Notified
              </Typography>
              <Typography variant="body2" style={{ marginBottom: 16, color: '#757575' }}>
                Want to be notified when this feature becomes available?
              </Typography>
              <Button
                variant="contained"
                fullWidth
                style={{ textTransform: 'none' }}
              >
                Notify Me
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper style={{ padding: 32, marginTop: 32, textAlign: 'center', backgroundColor: '#f5f5f5' }}>
        <Typography variant="h6" style={{ fontWeight: 500, marginBottom: 16 }}>
          Need This Feature Urgently?
        </Typography>
        <Typography variant="body1" style={{ marginBottom: 24, color: '#757575' }}>
          Contact our development team to discuss priority development options
        </Typography>
        <Button
          variant="outlined"
          size="large"
          style={{ textTransform: 'none' }}
        >
          Contact Development Team
        </Button>
      </Paper>
    </Box>
  )
}

export default PlaceholderPage