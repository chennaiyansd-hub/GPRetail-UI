import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Paper,
  Tab,
  Tabs,
  LinearProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  TrendingUp as TrendingUpIcon,
  Assignment as AssignmentIcon,
  Star as StarIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

// Mock data for sales team
const salesTeam = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@gpretail.com',
    phone: '+91 98765 43210',
    designation: 'Sales Manager',
    territory: 'North India',
    target: 1000000,
    achieved: 850000,
    achievement: 85,
    status: 'Active',
    joinDate: '2023-01-15',
    experience: '5 years',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@gpretail.com',
    phone: '+91 98765 43211',
    designation: 'Senior Sales Executive',
    territory: 'West India',
    target: 800000,
    achieved: 720000,
    achievement: 90,
    status: 'Active',
    joinDate: '2023-03-10',
    experience: '3 years',
  },
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit.patel@gpretail.com',
    phone: '+91 98765 43212',
    designation: 'Sales Executive',
    territory: 'South India',
    target: 600000,
    achieved: 558000,
    achievement: 93,
    status: 'Active',
    joinDate: '2023-06-01',
    experience: '2 years',
  },
  {
    id: 4,
    name: 'Sunita Singh',
    email: 'sunita.singh@gpretail.com',
    phone: '+91 98765 43213',
    designation: 'Sales Executive',
    territory: 'East India',
    target: 500000,
    achieved: 485000,
    achievement: 97,
    status: 'Active',
    joinDate: '2023-08-15',
    experience: '1.5 years',
  },
];

const territories = [
  { id: 'north', name: 'North India', manager: 'Rajesh Kumar' },
  { id: 'south', name: 'South India', manager: 'Amit Patel' },
  { id: 'east', name: 'East India', manager: 'Sunita Singh' },
  { id: 'west', name: 'West India', manager: 'Priya Sharma' },
];

export function SalesTeamManagement() {
  const [activeTab, setActiveTab] = useState(0);
  const [openMemberDialog, setOpenMemberDialog] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [memberForm, setMemberForm] = useState({
    name: '',
    email: '',
    phone: '',
    designation: '',
    territory: '',
    target: '',
    experience: '',
  });

  const columns = [
    {
      field: 'name',
      headerName: 'Name',
      width: 180,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar sx={{ width: 32, height: 32 }}>
            {params.value.split(' ').map(n => n[0]).join('')}
          </Avatar>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
        </Box>
      ),
    },
    { field: 'designation', headerName: 'Designation', width: 160 },
    { field: 'territory', headerName: 'Territory', width: 120 },
    {
      field: 'target',
      headerName: 'Target',
      width: 120,
      renderCell: (params) => `₹${(params.value / 100000).toFixed(1)}L`,
    },
    {
      field: 'achieved',
      headerName: 'Achieved',
      width: 120,
      renderCell: (params) => `₹${(params.value / 100000).toFixed(1)}L`,
    },
    {
      field: 'achievement',
      headerName: 'Achievement %',
      width: 140,
      renderCell: (params) => (
        <Box sx={{ width: '100%' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {params.value}%
            </Typography>
            {params.value >= 95 && <StarIcon sx={{ fontSize: 16, color: '#gold' }} />}
          </Box>
          <LinearProgress
            variant="determinate"
            value={params.value}
            sx={{
              height: 6,
              borderRadius: 3,
              backgroundColor: '#f0f0f0',
              '& .MuiLinearProgress-bar': {
                backgroundColor: params.value >= 90 ? '#4caf50' : params.value >= 70 ? '#ff9800' : '#f44336',
                borderRadius: 3,
              },
            }}
          />
        </Box>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={params.value === 'Active' ? 'success' : 'default'}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <Box>
          <IconButton
            size="small"
            color="primary"
            onClick={() => {
              setSelectedMember(params.row);
              setMemberForm({
                name: params.row.name,
                email: params.row.email,
                phone: params.row.phone,
                designation: params.row.designation,
                territory: params.row.territory,
                target: params.row.target.toString(),
                experience: params.row.experience,
              });
              setOpenMemberDialog(true);
            }}
          >
            <EditIcon />
          </IconButton>
          <IconButton size="small" color="info">
            <AssignmentIcon />
          </IconButton>
          <IconButton size="small" color="error">
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const handleSaveMember = () => {
    console.log('Saving team member:', memberForm);
    setOpenMemberDialog(false);
    // Reset form
    setMemberForm({
      name: '',
      email: '',
      phone: '',
      designation: '',
      territory: '',
      target: '',
      experience: '',
    });
    setSelectedMember(null);
  };

  const renderTeamPerformance = () => (
    <Grid container spacing={3}>
      {/* Performance Summary */}
      <Grid item xs={12}>
        <Grid container spacing={2}>
          {salesTeam.map((member) => (
            <Grid item xs={12} sm={6} md={3} key={member.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ mr: 2 }}>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {member.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {member.designation}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Target Achievement</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {member.achievement}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={member.achievement}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: '#f0f0f0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: 
                            member.achievement >= 90 ? '#4caf50' : 
                            member.achievement >= 70 ? '#ff9800' : '#f44336',
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                      ₹{(member.achieved / 100000).toFixed(1)}L / ₹{(member.target / 100000).toFixed(1)}L
                    </Typography>
                    {member.achievement >= 95 && (
                      <StarIcon sx={{ fontSize: 16, color: '#ffd700' }} />
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Grid>

      {/* Territory Performance */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Territory Performance
            </Typography>
            <Grid container spacing={2}>
              {territories.map((territory) => {
                const territoryMembers = salesTeam.filter(member => member.territory === territory.name);
                const totalTarget = territoryMembers.reduce((sum, member) => sum + member.target, 0);
                const totalAchieved = territoryMembers.reduce((sum, member) => sum + member.achieved, 0);
                const territoryAchievement = totalTarget > 0 ? (totalAchieved / totalTarget) * 100 : 0;

                return (
                  <Grid item xs={12} sm={6} md={3} key={territory.id}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                        {territory.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Manager: {territory.manager}
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                        {territoryAchievement.toFixed(1)}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ₹{(totalAchieved / 100000).toFixed(1)}L / ₹{(totalTarget / 100000).toFixed(1)}L
                      </Typography>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderTeamDirectory = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Sales Team Directory
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setOpenMemberDialog(true)}
              >
                Add Team Member
              </Button>
            </Box>
            <Box sx={{ height: 500, width: '100%' }}>
              <DataGrid
                rows={salesTeam}
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[10, 25, 50]}
                checkboxSelection
                disableSelectionOnClick
                sx={{
                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#f5f5f5',
                    fontWeight: 600,
                  },
                }}
              />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const tabContent = () => {
    switch (activeTab) {
      case 0:
        return renderTeamPerformance();
      case 1:
        return renderTeamDirectory();
      default:
        return renderTeamPerformance();
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Sales Team Management
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage your sales team, track performance, and assign territories
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Tabs */}
        <Grid item xs={12}>
          <Card>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TrendingUpIcon sx={{ fontSize: 20 }} />
                      Performance
                    </Box>
                  }
                  sx={{ textTransform: 'none' }}
                />
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PersonIcon sx={{ fontSize: 20 }} />
                      Team Directory
                    </Box>
                  }
                  sx={{ textTransform: 'none' }}
                />
              </Tabs>
            </Box>
            <CardContent sx={{ p: 3 }}>
              {tabContent()}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add/Edit Team Member Dialog */}
      <Dialog open={openMemberDialog} onClose={() => setOpenMemberDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedMember ? 'Edit Team Member' : 'Add New Team Member'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Full Name"
                value={memberForm.name}
                onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={memberForm.email}
                onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone Number"
                value={memberForm.phone}
                onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Designation</InputLabel>
                <Select
                  value={memberForm.designation}
                  onChange={(e) => setMemberForm({ ...memberForm, designation: e.target.value })}
                >
                  <MenuItem value="Sales Manager">Sales Manager</MenuItem>
                  <MenuItem value="Senior Sales Executive">Senior Sales Executive</MenuItem>
                  <MenuItem value="Sales Executive">Sales Executive</MenuItem>
                  <MenuItem value="Sales Associate">Sales Associate</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Territory</InputLabel>
                <Select
                  value={memberForm.territory}
                  onChange={(e) => setMemberForm({ ...memberForm, territory: e.target.value })}
                >
                  <MenuItem value="North India">North India</MenuItem>
                  <MenuItem value="South India">South India</MenuItem>
                  <MenuItem value="East India">East India</MenuItem>
                  <MenuItem value="West India">West India</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Sales Target (₹)"
                type="number"
                value={memberForm.target}
                onChange={(e) => setMemberForm({ ...memberForm, target: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Experience"
                value={memberForm.experience}
                onChange={(e) => setMemberForm({ ...memberForm, experience: e.target.value })}
                placeholder="e.g., 3 years"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenMemberDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveMember}>
            {selectedMember ? 'Update' : 'Add'} Member
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}