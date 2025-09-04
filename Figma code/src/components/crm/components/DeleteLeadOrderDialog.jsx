import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Typography,
  Button,
  Paper,
  Grid,
  Box
} from '@mui/material';
import { Warning } from '@mui/icons-material';

export function DeleteLeadOrderDialog({ open, leadOrder, onClose, onConfirm }) {
  if (!leadOrder) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }
      }}
    >
      <DialogTitle sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        pb: 1,
        borderBottom: '1px solid #e0e0e0'
      }}>
        <Warning sx={{ color: '#f57c00', fontSize: 28 }} />
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
            Delete Lead Order
          </Typography>
          <Typography variant="body2" sx={{ color: '#666666', mt: 0.5 }}>
            This action cannot be undone
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 2 }}>
        <DialogContentText sx={{ mb: 3, fontSize: '0.95rem', color: '#444444' }}>
          Are you sure you want to delete this lead order? All associated data will be permanently removed.
        </DialogContentText>

        {/* Lead Order Details Card */}
        <Paper sx={{ 
          p: 2, 
          bgcolor: '#fafafa', 
          border: '1px solid #e0e0e0',
          borderRadius: 2 
        }}>
          <Typography variant="subtitle2" sx={{ 
            color: '#42a5f5', 
            fontWeight: 600, 
            mb: 2,
            fontSize: '0.875rem'
          }}>
            Lead Order Details
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Lead Code
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {leadOrder.leadCode}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Company Name
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {leadOrder.companyName}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Contact Person
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {leadOrder.contactPerson}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Lead Source
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {leadOrder.leadSource}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Priority
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                {leadOrder.priority}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#666666', display: 'block' }}>
                Estimated Value
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: '#2e7d32' }}>
                ₹{Number(leadOrder.estimatedValue).toLocaleString()}
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 1, justifyContent: 'flex-end' }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderColor: '#e0e0e0',
            color: '#666666',
            textTransform: 'none',
            px: 3,
            '&:hover': {
              borderColor: '#42a5f5',
              bgcolor: 'rgba(66, 165, 245, 0.04)'
            }
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            onConfirm(leadOrder);
            onClose();
          }}
          variant="contained"
          sx={{
            bgcolor: '#f44336',
            color: 'white',
            textTransform: 'none',
            px: 3,
            '&:hover': {
              bgcolor: '#d32f2f'
            }
          }}
        >
          Delete Lead Order
        </Button>
      </DialogActions>
    </Dialog>
  );
}