import React, { useState } from 'react';
import { Box } from '@mui/material';
import { ComprehensiveFigmaDashboard } from './dashboards/ComprehensiveFigmaDashboard';

export default function Dashboard() {
  const [showLRForm, setShowLRForm] = useState(false);

  return (
    <Box sx={{ width: '100%', minHeight: '100vh' }}>
      <ComprehensiveFigmaDashboard 
        onShowLRForm={setShowLRForm}
      />
    </Box>
  );
}