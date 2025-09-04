import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  Avatar,
  useTheme,
  alpha,
} from '@mui/material';

const StatsCard = ({ 
  title, 
  value, 
  change, 
  changeType = 'neutral',
  icon: Icon,
  color = 'primary',
  description,
  actionButton 
}) => {
  const theme = useTheme();
  
  const getChangeColor = () => {
    switch (changeType) {
      case 'positive':
        return theme.palette.success.main;
      case 'negative':
        return theme.palette.error.main;
      default:
        return theme.palette.text.secondary;
    }
  };
  
  const getChangeBackground = () => {
    switch (changeType) {
      case 'positive':
        return alpha(theme.palette.success.main, 0.1);
      case 'negative':
        return alpha(theme.palette.error.main, 0.1);
      default:
        return alpha(theme.palette.grey[500], 0.1);
    }
  };
  
  return (
    <Card
      elevation={3}
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette[color].main, 0.02)} 100%)`,
        border: `1px solid ${alpha(theme.palette[color].main, 0.1)}`,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(theme.palette[color].main, 0.15)}`,
          borderColor: alpha(theme.palette[color].main, 0.3),
        },
      }}
    >
      <CardHeader
        avatar={
          Icon && (
            <Avatar
              sx={{
                backgroundColor: alpha(theme.palette[color].main, 0.1),
                color: theme.palette[color].main,
                width: 48,
                height: 48,
              }}
            >
              <Icon fontSize="medium" />
            </Avatar>
          )
        }
        title={
          <Typography 
            variant="h6" 
            component="h3"
            sx={{ 
              fontWeight: 600,
              fontSize: '1rem',
              color: theme.palette.text.primary,
            }}
          >
            {title}
          </Typography>
        }
        subheader={description}
        action={actionButton}
        sx={{ pb: 1 }}
      />
      
      <CardContent sx={{ pt: 0 }}>
        <Box display="flex" alignItems="baseline" gap={1} mb={2}>
          <Typography 
            variant="h3" 
            component="div"
            sx={{
              fontWeight: 700,
              color: theme.palette.text.primary,
              lineHeight: 1.2,
            }}
          >
            {value}
          </Typography>
        </Box>
        
        {change && (
          <Box
            display="inline-flex"
            alignItems="center"
            px={1.5}
            py={0.5}
            borderRadius={2}
            sx={{
              backgroundColor: getChangeBackground(),
              color: getChangeColor(),
            }}
          >
            <Typography 
              variant="body2" 
              fontWeight={600}
              fontSize="0.8125rem"
            >
              {change}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StatsCard;
