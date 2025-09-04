import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid
} from '@mui/material';
import { Edit } from '@mui/icons-material';
import { formOptions } from '../constants/CRMConstants.jsx';

export function LeadOrderForm({ 
  currentView, 
  selectedLeadOrder, 
  leadOrderForm, 
  onFormChange, 
  onSave, 
  onCancel, 
  onEdit, 
  onNavigationChange 
}) {
  const isViewMode = currentView === 'view';
  const formTitle = isViewMode ? 'View Lead Order Details' : 
                   currentView === 'add' ? 'Add New Lead Order' : 
                   `Edit Lead Order - ${selectedLeadOrder?.leadCode}`;

  const handleFormChange = (field, value) => {
    onFormChange({ [field]: value });
  };

  const handleEditClick = () => {
    onEdit();
    // Update navigation for edit mode
    if (onNavigationChange) {
      onNavigationChange({
        breadcrumbs: ['CRM Menus', 'Lead Orders', 'Edit Lead Order'],
        canGoBack: true,
        onBack: onCancel
      });
    }
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#fafafa' }}>
      <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
        <Paper sx={{ p: 3, maxWidth: 900, mx: 'auto' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {formTitle}
            </Typography>
            {isViewMode && (
              <Typography variant="caption" sx={{ 
                px: 1, py: 0.5, bgcolor: '#e3f2fd', color: '#1565c0', 
                borderRadius: 1, fontSize: '0.75rem', fontWeight: 500 
              }}>
                Read Only
              </Typography>
            )}
          </Box>
          
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Company Name *"
                value={leadOrderForm.companyName}
                onChange={(e) => handleFormChange('companyName', e.target.value)}
                required
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Contact Person *"
                value={leadOrderForm.contactPerson}
                onChange={(e) => handleFormChange('contactPerson', e.target.value)}
                required
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Email"
                type="email"
                value={leadOrderForm.email}
                onChange={(e) => handleFormChange('email', e.target.value)}
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Phone *"
                value={leadOrderForm.phone}
                onChange={(e) => handleFormChange('phone', e.target.value)}
                required
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Lead Source</InputLabel>
                <Select
                  value={leadOrderForm.leadSource}
                  label="Lead Source"
                  onChange={(e) => handleFormChange('leadSource', e.target.value)}
                  disabled={isViewMode}
                  sx={{ bgcolor: isViewMode ? '#f5f5f5' : 'inherit' }}
                >
                  {formOptions.leadSources.map(source => (
                    <MenuItem key={source} value={source}>{source}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Lead Status</InputLabel>
                <Select
                  value={leadOrderForm.leadStatus}
                  label="Lead Status"
                  onChange={(e) => handleFormChange('leadStatus', e.target.value)}
                  disabled={isViewMode}
                  sx={{ bgcolor: isViewMode ? '#f5f5f5' : 'inherit' }}
                >
                  {formOptions.leadStatuses.map(status => (
                    <MenuItem key={status} value={status}>{status}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={leadOrderForm.priority}
                  label="Priority"
                  onChange={(e) => handleFormChange('priority', e.target.value)}
                  disabled={isViewMode}
                  sx={{ bgcolor: isViewMode ? '#f5f5f5' : 'inherit' }}
                >
                  {formOptions.priorities.map(priority => (
                    <MenuItem key={priority} value={priority}>{priority}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Product Interest</InputLabel>
                <Select
                  value={leadOrderForm.productInterest}
                  label="Product Interest"
                  onChange={(e) => handleFormChange('productInterest', e.target.value)}
                  disabled={isViewMode}
                  sx={{ bgcolor: isViewMode ? '#f5f5f5' : 'inherit' }}
                >
                  {formOptions.productInterests.map(product => (
                    <MenuItem key={product} value={product}>{product}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Estimated Value (₹)"
                type="number"
                value={leadOrderForm.estimatedValue}
                onChange={(e) => handleFormChange('estimatedValue', e.target.value)}
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Expected Close Date"
                type="date"
                value={leadOrderForm.expectedCloseDate}
                onChange={(e) => handleFormChange('expectedCloseDate', e.target.value)}
                InputLabelProps={{ shrink: true }}
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Assigned To</InputLabel>
                <Select
                  value={leadOrderForm.assignedTo}
                  label="Assigned To"
                  onChange={(e) => handleFormChange('assignedTo', e.target.value)}
                  disabled={isViewMode}
                  sx={{ bgcolor: isViewMode ? '#f5f5f5' : 'inherit' }}
                >
                  {formOptions.salesReps.map(rep => (
                    <MenuItem key={rep} value={rep}>{rep}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="City"
                value={leadOrderForm.city}
                onChange={(e) => handleFormChange('city', e.target.value)}
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="State"
                value={leadOrderForm.state}
                onChange={(e) => handleFormChange('state', e.target.value)}
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                size="small"
                label="Notes"
                multiline
                rows={3}
                value={leadOrderForm.notes}
                onChange={(e) => handleFormChange('notes', e.target.value)}
                disabled={isViewMode}
                sx={{ '& .MuiInputBase-input': { bgcolor: isViewMode ? '#f5f5f5' : 'inherit' } }}
              />
            </Grid>

            {/* Additional fields for view mode */}
            {isViewMode && selectedLeadOrder && (
              <>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Lead Code"
                    value={selectedLeadOrder.leadCode}
                    disabled
                    sx={{ '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Lead Score"
                    value={`${selectedLeadOrder.leadScore}/100`}
                    disabled
                    sx={{ '& .MuiInputBase-input': { bgcolor: '#f5f5f5' } }}
                  />
                </Grid>
              </>
            )}
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button 
              onClick={onCancel}
              variant="outlined"
              size="small"
              sx={{ px: 3 }}
            >
              {isViewMode ? 'Close' : 'Cancel'}
            </Button>
            {!isViewMode && (
              <Button 
                onClick={onSave}
                variant="contained"
                size="small"
                sx={{ px: 3, bgcolor: '#42a5f5' }}
              >
                {currentView === 'add' ? 'Save Lead Order' : 'Save Changes'}
              </Button>
            )}
            {isViewMode && (
              <Button 
                onClick={handleEditClick}
                variant="contained"
                size="small"
                startIcon={<Edit />}
                sx={{ px: 3, bgcolor: '#42a5f5' }}
              >
                Edit Lead Order
              </Button>
            )}
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}