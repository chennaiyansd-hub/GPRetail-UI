// Shared constants for warehouse modules
export const COURIER_SERVICES = ['Blue Dart', 'FedEx', 'DTDC', 'Ecom Express', 'Delhivery', 'India Post'];

export const STATUS_OPTIONS = {
  courier: ['Booked', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery', 'Returned'],
  invoice: ['Draft', 'Sent', 'Viewed', 'Paid', 'Overdue', 'Cancelled'],
  purchase: ['Draft', 'Ordered', 'Received', 'Partially Received', 'Cancelled'],
  transport: ['Booked', 'In Transit', 'Delivered', 'Pending', 'Cancelled'],
  general: ['Active', 'Inactive', 'Pending', 'Completed', 'Cancelled']
};

export const PRIORITY_LEVELS = ['High', 'Medium', 'Low'];

export const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'Credit Card', 'Cheque', 'UPI'];

export const SUPPLIERS = ['ABC Textiles', 'Fashion Suppliers Ltd', 'Cloth Mart', 'Textile World', 'Premium Fabrics'];

export const CUSTOMERS = ['Fashion Hub', 'Style Store', 'Trendy Boutique', 'Elite Fashion', 'Modern Wear'];

export const DESTINATIONS = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'];

export const FABRIC_CATEGORIES = ['Cotton', 'Silk', 'Polyester', 'Wool', 'Linen'];

export const TRANSPORT_TYPES = ['Self Transport', 'Third Party', 'Courier Service', 'Customer Pickup'];

export const VEHICLE_TYPES = [
  'Truck - 6 Wheeler', 
  'Truck - 10 Wheeler', 
  'Tempo - 407', 
  'Mini Truck', 
  'Container - 20ft', 
  'Container - 40ft', 
  'Pickup Van', 
  'Car',
  'Two Wheeler'
];

export const TRANSPORT_COMPANIES = [
  'ABC Transport', 
  'Speed Logistics', 
  'Safe Cargo', 
  'Express Movers', 
  'Reliable Transport',
  'Fast Track Logistics',
  'City Transport',
  'Highway Carriers'
];

export const SAMPLE_ITEMS = {
  invoice: [
    { id: 1, name: 'BABA SUIT - Blue', quantity: 2, unitPrice: 1500, total: 3000 },
    { id: 2, name: 'DESIGNER SUIT - Red', quantity: 1, unitPrice: 2500, total: 2500 },
    { id: 3, name: 'COTTON SUIT - White', quantity: 3, unitPrice: 1200, total: 3600 },
  ],
  purchase: [
    { id: 1, name: 'Cotton Fabric - White', quantity: 100, unit: 'Meters', unitPrice: 85, total: 8500 },
    { id: 2, name: 'Silk Fabric - Red', quantity: 50, unit: 'Meters', unitPrice: 450, total: 22500 },
    { id: 3, name: 'Polyester Fabric - Blue', quantity: 75, unit: 'Meters', unitPrice: 120, total: 9000 },
  ]
};

export const CREATED_BY_OPTIONS = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Admin User', 'Dispatch Manager', 'Warehouse Staff'];

export const PAYMENT_TERMS = ['15 Days', '30 Days', '45 Days', '60 Days', 'Advance Payment'];

export const DRIVER_NAMES = ['Rajesh Kumar', 'Suresh Singh', 'Amit Sharma', 'Vijay Yadav', 'Ramesh Gupta', 'Prakash Joshi'];