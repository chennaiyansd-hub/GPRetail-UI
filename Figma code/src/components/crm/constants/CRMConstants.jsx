// Filter operators for CRM components
export const filterOperators = [
  { value: 'contains', label: 'contains' },
  { value: 'equals', label: 'equals' },
  { value: 'startsWith', label: 'starts with' },
  { value: 'endsWith', label: 'ends with' },
  { value: 'isEmpty', label: 'is empty' },
  { value: 'isNotEmpty', label: 'is not empty' }
];

// Common status color configurations
export const statusColors = {
  // Customer statuses
  customer: {
    'Active': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
    'Inactive': { bg: '#f5f5f5', color: '#757575', border: '#bdbdbd' },
    'VIP': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Blocked': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' }
  },
  // Lead statuses
  lead: {
    'New': { bg: '#e3f2fd', color: '#1976d2', border: '#90caf9' },
    'Contacted': { bg: '#f3e5f5', color: '#7b1fa2', border: '#ce93d8' },
    'Qualified': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' },
    'Proposal': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Negotiation': { bg: '#fce4ec', color: '#c2185b', border: '#f48fb1' },
    'Closed Won': { bg: '#e8f5e8', color: '#388e3c', border: '#4caf50' },
    'Closed Lost': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' }
  },
  // Priority colors
  priority: {
    'High': { bg: '#ffebee', color: '#d32f2f', border: '#f8bbd9' },
    'Medium': { bg: '#fff3e0', color: '#f57c00', border: '#ffb74d' },
    'Low': { bg: '#e8f5e8', color: '#2e7d32', border: '#81c784' }
  }
};

// Common form field options
export const formOptions = {
  customerTypes: ['Wholesale', 'Retail', 'Distributor', 'Corporate'],
  leadSources: ['Website', 'Social Media', 'Email Campaign', 'Referral', 'Trade Show', 'Cold Call', 'Advertisement'],
  leadStatuses: ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'],
  priorities: ['High', 'Medium', 'Low'],
  productInterests: ['Cotton Fabric', 'Silk Fabric', 'Polyester Blend', 'Woolen Fabric', 'Linen', 'Denim', 'Synthetic Fabric'],
  cities: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Surat'],
  salesReps: ['Suresh Patel', 'Kavita Sharma', 'Ramesh Kumar', 'Deepika Singh', 'Anil Gupta']
};

// Common table configuration
export const tableConfig = {
  defaultPageSizes: [10, 25, 50, 100, 200],
  defaultPageSize: 100,
  minColumnWidth: 80
};