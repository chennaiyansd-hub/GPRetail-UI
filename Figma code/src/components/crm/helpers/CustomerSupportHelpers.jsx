import { ticketTypes, statuses, priorities, channels, categories, agents, customers, subjects } from '../constants/CustomerSupportConstants.jsx';

// Enhanced support data generator with realistic data
export const generateSupportData = () => {
  return Array.from({ length: 15432 }, (_, index) => ({
    id: index + 1,
    ticketId: `SUP${String(index + 1).padStart(6, '0')}`,
    subject: subjects[Math.floor(Math.random() * subjects.length)],
    customerName: customers[Math.floor(Math.random() * customers.length)],
    contactPerson: `Customer ${index + 1}`,
    email: `customer${index + 1}@company.com`,
    phone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    ticketType: ticketTypes[Math.floor(Math.random() * ticketTypes.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    channel: channels[Math.floor(Math.random() * channels.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    assignedAgent: agents[Math.floor(Math.random() * agents.length)],
    createdDate: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    dueDate: new Date(Date.now() + Math.random() * 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    responseTime: Math.floor(Math.random() * 120) + 5, // 5-125 minutes
    resolutionTime: Math.floor(Math.random() * 480) + 30, // 30-510 minutes
    satisfactionRating: Math.floor(Math.random() * 5) + 1, // 1-5 stars
    escalated: Math.random() > 0.8, // 20% escalated
    tags: ['urgent', 'vip', 'new customer', 'follow-up'][Math.floor(Math.random() * 4)],
    description: `Support ticket for ${ticketTypes[Math.floor(Math.random() * ticketTypes.length)].toLowerCase()} - customer needs assistance`,
    resolution: Math.random() > 0.6 ? 'Issue resolved successfully' : '',
    feedback: Math.random() > 0.7 ? 'Customer satisfied with resolution' : ''
  }));
};

// Status and priority chip functions
export const getStatusChip = (status) => {
  const colors = {
    'Open': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
    'In Progress': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Pending': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ba68c8' },
    'Resolved': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
    'Closed': { bg: '#fafafa', color: '#616161', border: '#bdbdbd' }
  };
  
  const colorConfig = colors[status] || colors['Open'];
  
  return {
    fontSize: '0.75rem',
    fontWeight: 500,
    minWidth: 80,
    bgcolor: colorConfig.bg,
    color: colorConfig.color,
    borderColor: colorConfig.border,
    '& .MuiChip-label': {
      px: 1
    }
  };
};

export const getPriorityChip = (priority) => {
  const colors = {
    'Critical': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' },
    'High': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Medium': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
    'Low': { bg: '#e8f5e8', color: '#388e3c', border: '#81c784' }
  };
  
  const colorConfig = colors[priority] || colors['Medium'];
  
  return {
    fontSize: '0.75rem',
    fontWeight: 500,
    minWidth: 70,
    bgcolor: colorConfig.bg,
    color: colorConfig.color,
    borderColor: colorConfig.border,
    '& .MuiChip-label': {
      px: 1
    }
  };
};

export const getTicketTypeChip = (type) => {
  const colors = {
    'Technical Issue': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
    'Billing Inquiry': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Product Question': { bg: '#e8f5e8', color: '#388e3c', border: '#81c784' },
    'Complaint': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' },
    'Feature Request': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ba68c8' },
    'Account Issue': { bg: '#fce4ec', color: '#c2185b', border: '#f48fb1' }
  };
  
  const colorConfig = colors[type] || colors['Technical Issue'];
  
  return {
    fontSize: '0.75rem',
    fontWeight: 500,
    minWidth: 100,
    bgcolor: colorConfig.bg,
    color: colorConfig.color,
    borderColor: colorConfig.border,
    '& .MuiChip-label': {
      px: 1
    }
  };
};

// Export functionality
export const handleExportData = (filteredData) => {
  const csvContent = "data:text/csv;charset=utf-8," 
    + "Ticket ID,Subject,Customer Name,Status,Priority,Type,Assigned Agent,Created Date,Response Time\n"
    + filteredData.map(ticket => 
        [ticket.ticketId, ticket.subject, ticket.customerName, ticket.status, 
         ticket.priority, ticket.ticketType, ticket.assignedAgent, ticket.createdDate, ticket.responseTime].join(",")
      ).join("\n");
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "customer_support_export.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Filter functions
export const applyFilters = (data, searchTerm, filterConditions) => {
  return data.filter(item => {
    const matchesSearch = 
      item.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.assignedAgent.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilters = filterConditions.every(condition => {
      if (!condition.column || !condition.value) return true;
      
      const itemValue = String(item[condition.column] || '').toLowerCase();
      const filterValue = condition.value.toLowerCase();
      
      switch (condition.operator) {
        case 'contains':
          return itemValue.includes(filterValue);
        case 'equals':
          return itemValue === filterValue;
        case 'startsWith':
          return itemValue.startsWith(filterValue);
        case 'endsWith':
          return itemValue.endsWith(filterValue);
        case 'isEmpty':
          return itemValue === '';
        case 'isNotEmpty':
          return itemValue !== '';
        default:
          return itemValue.includes(filterValue);
      }
    });
    
    return matchesSearch && matchesFilters;
  });
};

// Sorting function
export const applySorting = (data, sortField, sortDirection) => {
  if (!sortField) return data;
  
  return [...data].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    } else {
      return sortDirection === 'asc' 
        ? aValue - bValue
        : bValue - aValue;
    }
  });
};