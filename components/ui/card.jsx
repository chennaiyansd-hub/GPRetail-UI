import React from 'react';
import { Card as MuiCard, CardContent as MuiCardContent } from '@mui/material';

export const Card = React.forwardRef(({ className, ...props }, ref) => (
  <MuiCard
    ref={ref}
    className={className}
    {...props}
  />
));

Card.displayName = "Card";

export const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <MuiCardContent
    ref={ref}
    className={className}
    {...props}
  />
));

CardContent.displayName = "CardContent";
