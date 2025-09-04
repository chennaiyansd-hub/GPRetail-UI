import React from 'react';
import { Typography, Box, Card, CardContent, Button } from '@mui/material';
import { Construction } from '@mui/icons-material';

const PlaceholderPage = ({ title, description, features = [] }) => {
  return (
    <Box style={{ textAlign: 'center', padding: 40 }}>
      <Construction sx={{ fontSize: 80, color: '#bbb', marginBottom: 2 }} />
      
      <Typography variant="h3" style={{ marginBottom: 16, fontWeight: 600, color: '#333' }}>
        {title}
      </Typography>
      
      <Typography variant="h6" style={{ marginBottom: 32, color: '#666', maxWidth: 600, margin: '0 auto 32px' }}>
        {description}
      </Typography>

      {features.length > 0 && (
        <Card style={{ maxWidth: 800, margin: '0 auto', marginBottom: 32 }}>
          <CardContent>
            <Typography variant="h6" style={{ marginBottom: 16, fontWeight: 600 }}>
              Upcoming Features
            </Typography>
            <Box component="ul" style={{ textAlign: 'left', paddingLeft: 20 }}>
              {features.map((feature, index) => (
                <Typography key={index} component="li" style={{ marginBottom: 8, color: '#666' }}>
                  {feature}
                </Typography>
              ))}
            </Box>
          </CardContent>
        </Card>
      )}

      <Typography variant="body1" style={{ marginBottom: 24, color: '#888' }}>
        This module is under development and will be available soon.
      </Typography>

      <Button variant="contained" color="primary" size="large">
        Contact Support for More Info
      </Button>
    </Box>
  );
};

export default PlaceholderPage;
