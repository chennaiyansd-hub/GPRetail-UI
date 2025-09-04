import { 
  COURIER_SERVICES, 
  STATUS_OPTIONS, 
  PRIORITY_LEVELS, 
  CUSTOMERS, 
  DESTINATIONS, 
  SUPPLIERS, 
  FABRIC_CATEGORIES,
  CREATED_BY_OPTIONS,
  PAYMENT_METHODS,
  TRANSPORT_COMPANIES,
  VEHICLE_TYPES,
  DRIVER_NAMES
} from '../constants/WarehouseConstants.js';

// Generate random courier data
export const generateCourierData = (count = 50) => {
  return Array.from({ length: count }, (_, index) => ({
    id: `CE${String(index + 1).padStart(4, '0')}`,
    entryNo: `CE-2024-${String(index + 1).padStart(4, '0')}`,
    bookingDate: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000),
    courierService: COURIER_SERVICES[Math.floor(Math.random() * COURIER_SERVICES.length)],
    trackingNumber: 'TN' + Math.floor(Math.random() * 1000000000),
    customerName: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
    destination: DESTINATIONS[Math.floor(Math.random() * DESTINATIONS.length)],
    weight: (Math.random() * 10 + 0.5).toFixed(2),
    dimensions: `${Math.floor(Math.random() * 50 + 10)}x${Math.floor(Math.random() * 40 + 10)}x${Math.floor(Math.random() * 30 + 5)}`,
    courierCharges: (Math.random() * 500 + 50).toFixed(2),
    codAmount: Math.random() > 0.5 ? (Math.random() * 5000 + 500).toFixed(2) : '0.00',
    status: STATUS_OPTIONS.courier[Math.floor(Math.random() * STATUS_OPTIONS.courier.length)],
    priority: PRIORITY_LEVELS[Math.floor(Math.random() * PRIORITY_LEVELS.length)],
    expectedDelivery: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000),
    recipientName: ['John Doe', 'Jane Smith', 'Mike Johnson'][Math.floor(Math.random() * 3)],
    recipientPhone: '+91 ' + Math.floor(Math.random() * 9000000000 + 1000000000),
    address: '123 Sample Street, Sample Area, Sample City',
    notes: 'Handle with care',
    createdBy: CREATED_BY_OPTIONS[Math.floor(Math.random() * CREATED_BY_OPTIONS.length)],
    createdDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    updatedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
  }));
};

// Generate random transport data
export const generateTransportData = (count = 50) => {
  return Array.from({ length: count }, (_, index) => ({
    id: `LR${String(index + 1).padStart(4, '0')}`,
    lrNumber: `LR-2024-${String(index + 1).padStart(4, '0')}`,
    lrNo: `LR-2024-${String(index + 1).padStart(4, '0')}`,
    bookingDate: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    date: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    transportName: TRANSPORT_COMPANIES[Math.floor(Math.random() * TRANSPORT_COMPANIES.length)],
    consignor: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
    consignorAddress: '123 Consignor Street, Business District',
    consignorPhone: '+91 ' + Math.floor(Math.random() * 9000000000 + 1000000000),
    consignee: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
    consigneeAddress: '456 Consignee Avenue, Commercial Area',
    consigneePhone: '+91 ' + Math.floor(Math.random() * 9000000000 + 1000000000),
    vehicleNumber: 'MH' + (Math.floor(Math.random() * 99) + 1) + 'AB' + (Math.floor(Math.random() * 9999) + 1000),
    vehicleNo: 'MH' + (Math.floor(Math.random() * 99) + 1) + 'AB' + (Math.floor(Math.random() * 9999) + 1000),
    vehicleType: VEHICLE_TYPES[Math.floor(Math.random() * VEHICLE_TYPES.length)],
    driverName: DRIVER_NAMES[Math.floor(Math.random() * DRIVER_NAMES.length)],
    driverPhone: '+91 ' + Math.floor(Math.random() * 9000000000 + 1000000000),
    from: DESTINATIONS[Math.floor(Math.random() * DESTINATIONS.length)],
    to: DESTINATIONS[Math.floor(Math.random() * DESTINATIONS.length)],
    freight: (Math.random() * 5000 + 500).toFixed(2),
    advance: (Math.random() * 2000 + 200).toFixed(2),
    balance: 0,
    packageCount: Math.floor(Math.random() * 50) + 1,
    packages: Math.floor(Math.random() * 50) + 1,
    weight: (Math.random() * 1000 + 100).toFixed(2),
    description: 'Textile goods and fabric materials',
    remarks: 'Handle with care - fragile items',
    status: STATUS_OPTIONS.transport[Math.floor(Math.random() * STATUS_OPTIONS.transport.length)],
    priority: PRIORITY_LEVELS[Math.floor(Math.random() * PRIORITY_LEVELS.length)],
    expectedDelivery: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    deliveryDate: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    createdBy: CREATED_BY_OPTIONS[Math.floor(Math.random() * CREATED_BY_OPTIONS.length)],
    createdDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
  })).map(item => {
    item.balance = (parseFloat(item.freight) - parseFloat(item.advance)).toFixed(2);
    return item;
  });
};

// Generate random invoice data
export const generateInvoiceData = (count = 50) => {
  return Array.from({ length: count }, (_, index) => ({
    id: `INV${String(index + 1).padStart(4, '0')}`,
    invoiceNo: `INV-2024-${String(index + 1).padStart(4, '0')}`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    dueDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    customerName: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
    customerEmail: 'customer@example.com',
    totalAmount: (Math.random() * 50000 + 5000).toFixed(2),
    paidAmount: Math.random() > 0.5 ? (Math.random() * 30000 + 2000).toFixed(2) : '0.00',
    balanceAmount: 0,
    status: STATUS_OPTIONS.invoice[Math.floor(Math.random() * STATUS_OPTIONS.invoice.length)],
    paymentMethod: PAYMENT_METHODS[Math.floor(Math.random() * PAYMENT_METHODS.length)],
    items: Math.floor(Math.random() * 10) + 1,
    taxAmount: 0,
    discountAmount: (Math.random() * 1000).toFixed(2),
    notes: 'Thank you for your business',
    createdBy: CREATED_BY_OPTIONS[Math.floor(Math.random() * CREATED_BY_OPTIONS.length)],
  })).map(item => {
    item.taxAmount = (parseFloat(item.totalAmount) * 0.18).toFixed(2);
    item.balanceAmount = (parseFloat(item.totalAmount) - parseFloat(item.paidAmount)).toFixed(2);
    return item;
  });
};

// Generate random purchase data
export const generatePurchaseData = (count = 50) => {
  return Array.from({ length: count }, (_, index) => ({
    id: `PO${String(index + 1).padStart(4, '0')}`,
    purchaseNo: `PO-2024-${String(index + 1).padStart(4, '0')}`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    expectedDate: new Date(Date.now() + Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    supplierName: SUPPLIERS[Math.floor(Math.random() * SUPPLIERS.length)],
    supplierContact: '+91 ' + Math.floor(Math.random() * 9000000000 + 1000000000),
    totalAmount: (Math.random() * 100000 + 10000).toFixed(2),
    paidAmount: Math.random() > 0.5 ? (Math.random() * 50000 + 5000).toFixed(2) : '0.00',
    balanceAmount: 0,
    status: STATUS_OPTIONS.purchase[Math.floor(Math.random() * STATUS_OPTIONS.purchase.length)],
    category: FABRIC_CATEGORIES[Math.floor(Math.random() * FABRIC_CATEGORIES.length)],
    items: Math.floor(Math.random() * 10) + 1,
    taxAmount: 0,
    discountAmount: (Math.random() * 2000).toFixed(2),
    notes: 'Standard purchase order terms apply',
    createdBy: CREATED_BY_OPTIONS[Math.floor(Math.random() * CREATED_BY_OPTIONS.length)],
    deliveryLocation: 'Main Warehouse',
  })).map(item => {
    item.taxAmount = (parseFloat(item.totalAmount) * 0.18).toFixed(2);
    item.balanceAmount = (parseFloat(item.totalAmount) - parseFloat(item.paidAmount)).toFixed(2);
    return item;
  });
};