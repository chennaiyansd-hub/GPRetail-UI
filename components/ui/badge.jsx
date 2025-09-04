import React from 'react';
import { Chip } from '@mui/material';

export const Badge = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const getColor = () => {
    switch (variant) {
      case "destructive":
        return "error";
      case "outline":
        return "default";
      case "secondary":
        return "secondary";
      default:
        return "primary";
    }
  };

  return (
    <Chip
      ref={ref}
      color={getColor()}
      size="small"
      className={className}
      {...props}
    />
  );
});

Badge.displayName = "Badge";
