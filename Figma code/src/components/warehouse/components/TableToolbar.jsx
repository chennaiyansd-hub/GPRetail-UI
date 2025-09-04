import {
  Box,
  Stack,
  TextField,
  Button,
  Typography,
} from '@mui/material';
import {
  Search,
  FilterAlt,
  ViewColumn,
  GetApp as Download,
} from '@mui/icons-material';

export function TableToolbar({ searchTerm, onSearchChange, totalCount, title = "entries" }) {
  return (
    <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0', backgroundColor: '#f8f9fa' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <TextField
          size="small"
          placeholder={`Quick search ${title}...`}
          variant="outlined"
          value={searchTerm}
          onChange={onSearchChange}
          InputProps={{
            startAdornment: <Search sx={{ color: 'action.active', mr: 1 }} />,
          }}
          sx={{ minWidth: 300 }}
        />
        <Button
          startIcon={<FilterAlt />}
          size="small"
          variant="outlined"
        >
          Advanced Filters
        </Button>
        <Button
          startIcon={<ViewColumn />}
          size="small"
          variant="outlined"
        >
          Columns
        </Button>
        <Button
          startIcon={<Download />}
          size="small"
          variant="outlined"
        >
          Export
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        <Typography variant="body2" color="text.secondary">
          {totalCount} total {title}
        </Typography>
      </Stack>
    </Box>
  );
}