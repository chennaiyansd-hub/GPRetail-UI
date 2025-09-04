import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  PictureAsPdf,
  TableChart,
  Description,
} from '@mui/icons-material';

export function ExportMenu({ anchorEl, open, onClose, onExport }) {
  const handleExport = (format) => {
    onExport(format);
    onClose();
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
    >
      <MenuItem onClick={() => handleExport('pdf')}>
        <ListItemIcon><PictureAsPdf /></ListItemIcon>
        <ListItemText>Export as PDF</ListItemText>
      </MenuItem>
      <MenuItem onClick={() => handleExport('excel')}>
        <ListItemIcon><TableChart /></ListItemIcon>
        <ListItemText>Export as Excel</ListItemText>
      </MenuItem>
      <MenuItem onClick={() => handleExport('csv')}>
        <ListItemIcon><Description /></ListItemIcon>
        <ListItemText>Export as CSV</ListItemText>
      </MenuItem>
      <MenuItem onClick={() => handleExport('json')}>
        <ListItemIcon><Description /></ListItemIcon>
        <ListItemText>Export as JSON</ListItemText>
      </MenuItem>
    </Menu>
  );
}