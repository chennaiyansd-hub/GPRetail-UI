import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Professional Theme
import simpleTheme from './theme/simpleTheme';

// Layout
import MainLayout from './layouts/MainLayout';

// Pages
import DashboardsPage from './pages/dashboards/DashboardsPage';
import EnhancedDashboard from './pages/dashboards/EnhancedDashboard';
import SimpleDashboard from './pages/dashboards/SimpleDashboard';
import WorkingDashboard from './pages/dashboards/WorkingDashboard';
import TestApp from './TestApp';
import WarehousePage from './pages/warehouse/WarehousePage';
import SimpleWarehouse from './pages/warehouse/SimpleWarehouse';
import CRMPage from './pages/crm/CRMPage';
import SimpleCRM from './pages/crm/SimpleCRM';
import SalesPage from './pages/sales/SalesPage';
import SimpleSales from './pages/sales/SimpleSales';
import FinancePage from './pages/finance/FinancePage';
import StorePage from './pages/store/StorePage';
import HRPage from './pages/hr/HRPage';
import AnalyticalPage from './pages/analytical/AnalyticalPage';
import MasterPage from './pages/master/MasterPage';
import SettingsPage from './pages/settings/SettingsPage';
import ProductionPage from './pages/production/ProductionPage';
import ComponentPO from './pages/production/ComponentPO';
import ModuleSelector from './pages/ModuleSelector';
import CourierPage from './pages/warehouse/CourierPage';
import TransportEntryPage from './pages/warehouse/TransportEntryPage';
import InvoiceEntryPage from './pages/warehouse/InvoiceEntryPage';
import DirectPurchase from './pages/warehouse/DirectPurchase';


// Placeholder Component
import PlaceholderPage from './components/PlaceholderPage';
import InventoryEntryPage from './pages/warehouse/InventoryEntryPage';

function App() {
  return (
    <ThemeProvider theme={simpleTheme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            {/* Default redirect to dashboards */}
            <Route index element={<Navigate to="/dashboards" replace />} />
            
            {/* Main module routes */}
            <Route path="dashboards" element={<EnhancedDashboard />} />
            <Route path="warehouse" element={<WarehousePage />} />
            <Route path="production" element={<ProductionPage />} />
            <Route path="production/component-po" element={<ComponentPO />} />
            <Route path="crm" element={<CRMPage />} />
            <Route path="sales" element={<SalesPage />} />
            <Route path="finance" element={<FinancePage />} />
            <Route path="store" element={<StorePage />} />
            <Route path="hr" element={<HRPage />} />
            
            {/* Placeholder routes for modules under development */}
            
            <Route path="analytical" element={<AnalyticalPage />} />
            
            <Route path="master" element={<MasterPage />} />
            
            <Route path="settings" element={<SettingsPage />} />
            <Route path="modules" element={<ModuleSelector />} />
            <Route path="warehouse/courier" element={<CourierPage />} />
            <Route path="warehouse/transport-entry" element={<TransportEntryPage />} />
            <Route path="warehouse/invoice-entry" element={<InvoiceEntryPage />} />
            <Route path="warehouse/inventory-entry" element={<InventoryEntryPage />} />
            <Route path="warehouse/direct-purchase" element={<DirectPurchase />} />

            
            {/* Catch-all route */}
            <Route path="*" element={<Navigate to="/dashboards" replace />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;