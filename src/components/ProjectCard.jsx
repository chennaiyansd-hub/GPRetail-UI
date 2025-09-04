import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
  AvatarGroup,
  LinearProgress,
  useTheme,
  alpha,
} from '@mui/material';
import { 
  AccessTime, 
  Flag, 
  Group,
  ArrowForward,
} from '@mui/icons-material';

const ProjectCard = ({ 
  title, 
  description, 
  progress, 
  priority = 'medium',
  status = 'active',
  dueDate,
  team = [],
  tags = [],
  onViewDetails 
}) => {
  const theme = useTheme();
  
  const getPriorityColor = () => {
    switch (priority) {
      case 'high':
        return theme.palette.error.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'low':
        return theme.palette.success.main;
      default:
        return theme.palette.grey[500];
    }
  };
  
  const getStatusColor = () => {
    switch (status) {
      case 'active':
        return theme.palette.primary.main;
      case 'completed':
        return theme.palette.success.main;
      case 'paused':
        return theme.palette.warning.main;
      case 'cancelled':
        return theme.palette.error.main;
      default:
        return theme.palette.grey[500];
    }
  };
  
  return (
    <Card
      elevation={2}
      sx={{
        height: '100%',
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out',
        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: `0 16px 32px ${alpha(theme.palette.primary.main, 0.15)}`,
          borderColor: alpha(theme.palette.primary.main, 0.3),
          '& .project-arrow': {
            transform: 'translateX(4px)',
            opacity: 1,
          },
        },
      }}
      onClick={onViewDetails}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box flex={1}>
            <Typography 
              variant="h6" 
              component="h3"
              sx={{ 
                fontWeight: 600,
                mb: 1,
                fontSize: '1.125rem',
                lineHeight: 1.3,
              }}
            >
              {title}
            </Typography>
            <Typography 
              variant="body2" 
              color="textSecondary"
              sx={{ 
                mb: 2,
                lineHeight: 1.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {description}
            </Typography>
          </Box>
          
          <ArrowForward 
            className="project-arrow"
            sx={{ 
              ml: 1,
              opacity: 0,
              transition: 'all 0.3s ease-in-out',
              color: theme.palette.primary.main,
            }} 
          />
        </Box>
        
        <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
          <Chip
            icon={<Flag />}
            label={priority}
            size="small"
            sx={{
              backgroundColor: alpha(getPriorityColor(), 0.1),
              color: getPriorityColor(),
              fontWeight: 600,
              textTransform: 'capitalize',
            }}
          />
          <Chip
            label={status}
            size="small"
            sx={{
              backgroundColor: alpha(getStatusColor(), 0.1),
              color: getStatusColor(),
              fontWeight: 600,
              textTransform: 'capitalize',
            }}
          />
          {tags.map((tag, index) => (
            <Chip
              key={index}
              label={tag}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
          ))}
        </Box>
        
        {progress !== undefined && (
          <Box mb={2}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
              <Typography variant="caption" color="textSecondary" fontWeight={500}>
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
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                '& .MuiLinearProgress-bar': {
                  borderRadius: 3,
                  background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                },
              }}
            />
          </Box>
        )}
        
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" alignItems="center" gap={1}>
            {team.length > 0 && (
              <>
                <Group sx={{ fontSize: '1rem', color: theme.palette.text.secondary }} />
                <AvatarGroup 
                  max={3} 
                  sx={{
                    '& .MuiAvatar-root': {
                      width: 24,
                      height: 24,
                      fontSize: '0.75rem',
                      border: `2px solid ${theme.palette.background.paper}`,
                    },
                  }}
                >
                  {team.map((member, index) => (
                    <Avatar key={index} sx={{ bgcolor: theme.palette.primary.main }}>
                      {member.name?.charAt(0) || 'U'}
                    </Avatar>
                  ))}
                </AvatarGroup>
              </>
            )}
          </Box>
          
          {dueDate && (
            <Box display="flex" alignItems="center" gap={0.5}>
              <AccessTime sx={{ fontSize: '1rem', color: theme.palette.text.secondary }} />
              <Typography variant="caption" color="textSecondary">
                {dueDate}
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
