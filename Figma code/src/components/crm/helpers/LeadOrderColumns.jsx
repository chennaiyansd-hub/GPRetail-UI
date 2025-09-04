// Table column definitions for lead orders
export const initialTableColumns = [
  { id: 'leadCode', label: 'Lead Code', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'companyName', label: 'Company Name', minWidth: 200, width: 200, sortable: true, filterable: true, visible: true },
  { id: 'contactPerson', label: 'Contact Person', minWidth: 150, width: 150, sortable: true, filterable: true, visible: true },
  { id: 'leadSource', label: 'Source', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'leadStatus', label: 'Status', minWidth: 120, width: 120, sortable: true, filterable: true, visible: true },
  { id: 'priority', label: 'Priority', minWidth: 100, width: 100, sortable: true, filterable: true, visible: true },
  { id: 'estimatedValue', label: 'Est. Value', minWidth: 140, width: 140, sortable: true, filterable: false, visible: true },
  { id: 'expectedCloseDate', label: 'Expected Close', minWidth: 130, width: 130, sortable: true, filterable: false, visible: true },
  { id: 'assignedTo', label: 'Assigned To', minWidth: 140, width: 140, sortable: true, filterable: true, visible: true },
  { id: 'actions', label: 'Actions', minWidth: 120, width: 120, sortable: false, filterable: false, visible: true }
];