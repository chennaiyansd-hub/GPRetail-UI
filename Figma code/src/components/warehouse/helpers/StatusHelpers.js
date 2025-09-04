// Status color helpers
export const getStatusColor = (status, type = 'general') => {
  switch (type) {
    case 'courier':
      switch (status) {
        case 'Booked': return 'info';
        case 'In Transit': return 'primary';
        case 'Out for Delivery': return 'warning';
        case 'Delivered': return 'success';
        case 'Failed Delivery': return 'error';
        case 'Returned': return 'error';
        default: return 'default';
      }
    case 'invoice':
      switch (status) {
        case 'Draft': return 'default';
        case 'Sent': return 'info';
        case 'Viewed': return 'primary';
        case 'Paid': return 'success';
        case 'Overdue': return 'error';
        case 'Cancelled': return 'error';
        default: return 'default';
      }
    case 'purchase':
      switch (status) {
        case 'Draft': return 'default';
        case 'Ordered': return 'info';
        case 'Received': return 'success';
        case 'Partially Received': return 'warning';
        case 'Cancelled': return 'error';
        default: return 'default';
      }
    default:
      return 'default';
  }
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'High': return 'error';
    case 'Medium': return 'warning';
    case 'Low': return 'success';
    default: return 'default';
  }
};