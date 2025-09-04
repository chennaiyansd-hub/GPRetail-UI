import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Paper,
  Fade,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  LocalShipping,
  QrCode,
  Receipt,
  Inventory,
  ShoppingBag,
  Transform,
  CheckCircle,
  Autorenew,
  Assignment,
  LocationOn,
  Work,
  Assessment,
  Backup,
  PlayArrow,
  Settings,
  Tune,
} from '@mui/icons-material'

const WarehousePage = () => {
  const [hoveredCard, setHoveredCard] = useState(null)

  const warehouseModules = [
    {
      id: 'dashboard-wh',
      title: 'Dashboard (WH)',
      icon: DashboardIcon,
      color: '#00b894',
      bgColor: 'rgba(0, 184, 148, 0.1)',
    },
    {
      id: 'courier',
      title: 'Courier',
      icon: LocalShipping,
      color: '#fd79a8',
      bgColor: 'rgba(253, 121, 168, 0.1)',
    },
    {
      id: 'transport-entry',
      title: 'Transport Entry',
      icon: PlayArrow,
      color: '#0984e3',
      bgColor: 'rgba(9, 132, 227, 0.1)',
    },
    {
      id: 'invoice',
      title: 'Invoice',
      icon: Receipt,
      color: '#a29bfe',
      bgColor: 'rgba(162, 155, 254, 0.1)',
    },
    {
      id: 'inventory-entry',
      title: 'Inventory Entry (GRN)',
      icon: Inventory,
      color: '#6c5ce7',
      bgColor: 'rgba(108, 92, 231, 0.1)',
    },
    {
      id: 'direct-purchase',
      title: 'Direct Purchase Entry',
      icon: ShoppingBag,
      color: '#00b894',
      bgColor: 'rgba(0, 184, 148, 0.1)',
    },
    {
      id: 'barcode-generation',
      title: 'Barcode Generation',
      icon: QrCode,
      color: '#fdcb6e',
      bgColor: 'rgba(253, 203, 110, 0.1)',
    },
    {
      id: 'good-received',
      title: 'Good Received',
      icon: CheckCircle,
      color: '#00b894',
      bgColor: 'rgba(0, 184, 148, 0.1)',
    },
    {
      id: 'stock-collected',
      title: 'Stock Collected',
      icon: Backup,
      color: '#55a3ff',
      bgColor: 'rgba(85, 163, 255, 0.1)',
    },
    {
      id: 'receive-goods',
      title: 'Receive Goods',
      icon: Transform,
      color: '#fd79a8',
      bgColor: 'rgba(253, 121, 168, 0.1)',
    },
    {
      id: 'transport-issue-entry',
      title: 'Transport Issue Entry',
      icon: Assignment,
      color: '#0984e3',
      bgColor: 'rgba(9, 132, 227, 0.1)',
    },
    {
      id: 'purchase-return',
      title: 'Purchase Return',
      icon: Autorenew,
      color: '#a29bfe',
      bgColor: 'rgba(162, 155, 254, 0.1)',
    },
    {
      id: 'stock-locator',
      title: 'Stock Item Locator',
      icon: LocationOn,
      color: '#636e72',
      bgColor: 'rgba(99, 110, 114, 0.1)',
    },
    {
      id: 'jobwork-sample',
      title: 'Jobwork Sample',
      icon: Work,
      color: '#e17055',
      bgColor: 'rgba(225, 112, 85, 0.1)',
    },
    {
      id: 'physical-audit',
      title: 'Physical Stock Audit',
      icon: Assignment,
      color: '#0984e3',
      bgColor: 'rgba(9, 132, 227, 0.1)',
    },
    {
      id: 'reports',
      title: 'Reports',
      icon: Assessment,
      color: '#55a3ff',
      bgColor: 'rgba(85, 163, 255, 0.1)',
    },
    {
      id: 'warehouse-settings',
      title: 'Warehouse Settings',
      icon: Settings,
      color: '#74b9ff',
      bgColor: 'rgba(116, 185, 255, 0.1)',
    },
    {
      id: 'warehouse-personalization',
      title: 'Warehouse Personalization',
      icon: Tune,
      color: '#e84393',
      bgColor: 'rgba(232, 67, 147, 0.1)',
    }
  ]

  return (
    <Box style={{ 
      minHeight: 'calc(100vh - 120px)', 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      padding: 24
    }}>
      <Fade in={true} timeout={600}>
        <Paper
          elevation={0}
          style={{
            background: 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)',
            borderRadius: 8,
            marginBottom: 32,
            padding: 32,
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box style={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 150,
            height: 150,
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
          }} />
          <Box style={{ display: 'flex', alignItems: 'center', gap: 24, position: 'relative', zIndex: 1 }}>
            <Box style={{
              width: 80,
              height: 80,
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255, 255, 255, 0.3)'
            }}>
              <Inventory style={{ color: '#ffffff', fontSize: 40 }} />
            </Box>
            <Box style={{ flex: 1 }}>
              <Typography variant="h3" style={{ 
                fontWeight: 700,
                marginBottom: 8,
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                Warehouse Management
              </Typography>
              <Typography variant="h6" style={{ 
                fontWeight: 400,
                opacity: 0.9,
                fontSize: '1.1rem'
              }}>
                Advanced Warehouse Management System
              </Typography>
              <Typography variant="body2" style={{ 
                marginTop: 8,
                opacity: 0.8,
                fontSize: '0.95rem'
              }}>
                Complete inventory control, stock management, and logistics operations for GPRetail
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Fade>

      <Grid container spacing={3}>
        {warehouseModules.map((module, index) => {
          const Icon = module.icon
          const isHovered = hoveredCard === module.id
          
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={module.id}>
              <Fade in={true} timeout={800 + index * 100}>
                <Card
                  style={{
                    height: 160,
                    cursor: 'pointer',
                    background: isHovered 
                      ? `linear-gradient(135deg, ${module.color} 0%, ${module.color}dd 100%)`
                      : `linear-gradient(135deg, ${module.bgColor} 0%, ${module.color}15 100%)`,
                    border: `2px solid ${isHovered ? module.color : 'transparent'}`,
                    borderRadius: 12,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                    boxShadow: isHovered 
                      ? `0 20px 40px rgba(0,0,0,0.12), 0 0 0 1px ${module.color}20`
                      : '0 4px 12px rgba(0,0,0,0.05)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={() => setHoveredCard(module.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <Box style={{
                    position: 'absolute',
                    top: -10,
                    right: -10,
                    width: 60,
                    height: 60,
                    background: `${module.color}20`,
                    borderRadius: '50%',
                    transition: 'all 0.3s ease',
                    transform: isHovered ? 'scale(3)' : 'scale(1)',
                  }} />
                  <CardContent style={{ 
                    padding: 24, 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    <Box style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      marginBottom: 16
                    }}>
                      <Box style={{
                        width: 48,
                        height: 48,
                        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : module.color,
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        backdropFilter: isHovered ? 'blur(10px)' : 'none',
                        boxShadow: isHovered ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.1)'
                      }}>
                        <Icon style={{ 
                          color: '#ffffff', 
                          fontSize: 24,
                          filter: isHovered ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none'
                        }} />
                      </Box>
                    </Box>
                    
                    <Typography 
                      variant="h6" 
                      style={{ 
                        fontWeight: 600,
                        fontSize: '1rem',
                        color: isHovered ? '#ffffff' : '#2c2c2c',
                        lineHeight: 1.3,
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
          )
        })}
      </Grid>

      <Fade in={true} timeout={1200}>
        <Paper
          elevation={0}
          style={{
            marginTop: 32,
            padding: 24,
            backgroundColor: '#ffffff',
            borderRadius: 8,
            border: '1px solid #e0e0e0'
          }}
        >
          <Typography variant="h6" style={{ 
            color: '#2c2c2c',
            fontWeight: 600,
            marginBottom: 16
          }}>
            Warehouse Management Features
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6} md={4}>
              <Typography variant="body2" style={{ color: '#666666', fontWeight: 500, marginBottom: 8 }}>
                📊 Real-time Inventory Tracking
              </Typography>
              <Typography variant="body2" style={{ color: '#999999', fontSize: '0.8rem' }}>
                Monitor stock levels, movements, and locations in real-time
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" style={{ color: '#666666', fontWeight: 500, marginBottom: 8 }}>
                🚚 Transport & Logistics
              </Typography>
              <Typography variant="body2" style={{ color: '#999999', fontSize: '0.8rem' }}>
                Complete transport entry, tracking, and documentation
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" style={{ color: '#666666', fontWeight: 500, marginBottom: 8 }}>
                📋 Audit & Compliance
              </Typography>
              <Typography variant="body2" style={{ color: '#999999', fontSize: '0.8rem' }}>
                Physical stock audits and compliance reporting
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Fade>
    </Box>
  )
}

export default WarehousePage