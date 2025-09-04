import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  useTheme,
  alpha,
} from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

const MetricCard = ({ 
  title, 
  value, 
  unit = '', 
  trend, 
  trendValue, 
  progress, 
  color = 'primary',
  icon: Icon,
  subtitle 
}) => {
  const theme = useTheme();
  const isPositiveTrend = trend === 'up';
  
  return (
    <Card
      elevation={2}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(135deg, ${theme.palette[color].main}08 0%, ${theme.palette[color].main}04 100%)`,
        borderLeft: `4px solid ${theme.palette[color].main}`,
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8],
        },
      }}
    >
      <CardContent sx={{ pb: 2 }}>
        <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={2}>
          <Box>
            <Typography 
              variant="overline" 
              color="textSecondary"
              sx={{ 
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="textSecondary" display="block">
                {subtitle}
              </Typography>
            )}
          </Box>
          {Icon && (
            <Box
              sx={{
                p: 1.5,
                borderRadius: 1,
                backgroundColor: alpha(theme.palette[color].main, 0.1),
                color: theme.palette[color].main,
              }}
            >
              <Icon fontSize="small" />
            </Box>
          )}
        </Box>
        
        <Box display="flex" alignItems="baseline" gap={1} mb={1}>
          <Typography 
            variant="h3" 
            component="div" 
            sx={{ 
              fontWeight: 700,
              color: theme.palette.text.primary,
              lineHeight: 1,
            }}
          >
            {value}
          </Typography>
          {unit && (
            <Typography variant="body2" color="textSecondary">
              {unit}
            </Typography>
          )}
        </Box>
        
        {(trend || trendValue) && (
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            {trend && (
              <Chip
                size="small"
                icon={isPositiveTrend ? <TrendingUp /> : <TrendingDown />}
                label={trendValue}
                color={isPositiveTrend ? 'success' : 'error'}
                variant="outlined"
                sx={{
                  height: 24,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  '& .MuiChip-icon': {
                    fontSize: '1rem',
                  },
                }}
              />
            )}
          </Box>
        )}
        
        {progress !== undefined && (
          <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
              <Typography variant="caption" color="textSecondary">
                Progress
              </Typography>
              <Typography variant="caption" fontWeight={600}>
                {Math.round(progress)}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 6,
                borderRadius: 3,
                backgroundColor: alpha(theme.palette[color].main, 0.1),
                '& .MuiLinearProgress-bar': {
                  borderRadius: 3,
                  backgroundColor: theme.palette[color].main,
                },
              }}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default MetricCard;
