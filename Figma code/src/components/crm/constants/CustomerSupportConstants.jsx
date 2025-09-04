// Table column definitions for support tickets
export const initialTableColumns = [
  { id: 'ticketId', label: 'Ticket ID', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'subject', label: 'Subject', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'customerName', label: 'Customer Name', minWidth: 180, width: 180, sortable: true, filterable: true, visible: true },
  { id: 'status', label: 'Status', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'priority', label: 'Priority', minWidth: 100, width: 100, sortable: true, filterable: true, visible: true },
  { id: 'ticketType', label: 'Type', minWidth: 130, width: 130, sortable: true, filterable: true, visible: true },
  { id: 'assignedAgent', label: 'Assigned Agent', minWidth: 150, width: 150, sortable: true, filterable: true, visible: true },
  { id: 'createdDate', label: 'Created Date', minWidth: 120, width: 120, sortable: true, filterable: false, visible: true },
  { id: 'responseTime', label: 'Response Time', minWidth: 130, width: 130, sortable: true, filterable: false, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 320, width: 320, sortable: false, filterable: false, visible: true }
];

// Filter operators
export const filterOperators = [
  { value: 'contains', label: 'Contains' },
  { value: 'equals', label: 'Equals' },
  { value: 'startsWith', label: 'Starts with' },
  { value: 'endsWith', label: 'Ends with' },
  { value: 'isEmpty', label: 'Is empty' },
  { value: 'isNotEmpty', label: 'Is not empty' }
];

// Support ticket form initial state
export const initialTicketForm = {
  ticketId: '',
  subject: '',
  customerName: '',
  contactPerson: '',
  email: '',
  phone: '',
  ticketType: '',
  status: '',
  priority: '',
  channel: '',
  category: '',
  assignedAgent: '',
  dueDate: '',
  description: '',
  tags: ''
};

// Support ticket types, statuses, and other options
export const ticketTypes = ['Technical Issue', 'Billing Inquiry', 'Product Question', 'Complaint', 'Feature Request', 'Account Issue'];
export const statuses = ['Open', 'In Progress', 'Pending', 'Resolved', 'Closed'];
export const priorities = ['Critical', 'High', 'Medium', 'Low'];
export const channels = ['Phone', 'Email', 'Chat', 'Portal', 'Social Media'];
export const categories = ['Payment', 'Technical', 'General', 'Refund', 'Product', 'Account'];

export const agents = [
  'Sarah Support', 'Mike Helper', 'Lisa Care', 'John Service', 'Emma Assist',
  'David Help', 'Anna Support', 'Tom Care', 'Kate Service', 'Alex Helper',
  'Maria Assist', 'Chris Support', 'Nicole Help', 'Ryan Service', 'Amy Care'
];

export const customers = [
  'Fashion Hub Ltd.', 'Style Boutique', 'Trendy Textiles', 'Elite Fashion', 
  'Modern Wear Co.', 'Classic Clothing', 'Urban Style', 'Fabric World',
  'Textile Empire', 'Cotton Craft', 'Silk Route', 'Fashion Forward',
  'Weave Masters', 'Thread & Needle', 'Garment Gallery', 'Fabric Fantasy'
];

export const subjects = [
  'Payment not processed', 'System access issue', 'Product quality concern',
  'Billing discrepancy', 'Feature not working', 'Account locked',
  'Refund request', 'Product information needed', 'Technical error',
  'Service interruption', 'Login problems', 'Order cancellation'
];