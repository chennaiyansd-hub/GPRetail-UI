import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  Package, 
  Truck,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye
} from 'lucide-react';

// Mock data for courier entries
const courierEntries = [
  {
    id: 'COU001',
    courierService: 'BlueDart',
    trackingNumber: 'BD123456789',
    orderNumber: 'ORD-2024-001',
    customerName: 'Priya Sharma',
    destination: 'Mumbai, Maharashtra',
    weight: '2.5 kg',
    status: 'dispatched',
    dispatchDate: '2024-01-15',
    estimatedDelivery: '2024-01-17',
    value: '₹12,500'
  },
  {
    id: 'COU002',
    courierService: 'DTDC',
    trackingNumber: 'DT987654321',
    orderNumber: 'ORD-2024-002',
    customerName: 'Rajesh Kumar',
    destination: 'Delhi, Delhi',
    weight: '1.8 kg',
    status: 'picked',
    dispatchDate: '2024-01-15',
    estimatedDelivery: '2024-01-18',
    value: '₹8,750'
  },
  {
    id: 'COU003',
    courierService: 'FedEx',
    trackingNumber: 'FX456789123',
    orderNumber: 'ORD-2024-003',
    customerName: 'Sneha Patel',
    destination: 'Bangalore, Karnataka',
    weight: '3.2 kg',
    status: 'transit',
    dispatchDate: '2024-01-14',
    estimatedDelivery: '2024-01-16',
    value: '₹15,200'
  },
  {
    id: 'COU004',
    courierService: 'India Post',
    trackingNumber: 'IP789123456',
    orderNumber: 'ORD-2024-004',
    customerName: 'Ahmed Ali',
    destination: 'Hyderabad, Telangana',
    weight: '1.5 kg',
    status: 'delivered',
    dispatchDate: '2024-01-12',
    estimatedDelivery: '2024-01-15',
    value: '₹6,890'
  }
];

const courierServices = [
  'BlueDart',
  'DTDC',
  'FedEx',
  'India Post',
  'Delhivery',
  'Ecom Express',
  'Aramex'
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'dispatched': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'picked': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    case 'transit': return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'dispatched': return <Package className="h-4 w-4" />;
    case 'picked': return <Truck className="h-4 w-4" />;
    case 'transit': return <Clock className="h-4 w-4" />;
    case 'delivered': return <CheckCircle2 className="h-4 w-4" />;
    default: return <AlertCircle className="h-4 w-4" />;
  }
};

export function CourierEntry() {
  const [selectedTab, setSelectedTab] = useState('entries');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredEntries = courierEntries.filter(entry => {
    const matchesSearch = entry.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || entry.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Courier Entry Management</h2>
          <p className="text-sm text-muted-foreground">
            Manage courier services and track shipments
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add New Entry
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="entries">Courier Entries</TabsTrigger>
          <TabsTrigger value="new-entry">New Entry</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Courier Entries Tab */}
        <TabsContent value="entries" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by tracking number, order number, or customer name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="dispatched">Dispatched</SelectItem>
                    <SelectItem value="picked">Picked</SelectItem>
                    <SelectItem value="transit">In Transit</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Entries Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Courier Entries</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Entry ID</TableHead>
                    <TableHead>Courier Service</TableHead>
                    <TableHead>Tracking Number</TableHead>
                    <TableHead>Order Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Destination</TableHead>
                    <TableHead>Weight</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEntries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">{entry.id}</TableCell>
                      <TableCell>{entry.courierService}</TableCell>
                      <TableCell className="font-mono text-sm">{entry.trackingNumber}</TableCell>
                      <TableCell>{entry.orderNumber}</TableCell>
                      <TableCell>{entry.customerName}</TableCell>
                      <TableCell>{entry.destination}</TableCell>
                      <TableCell>{entry.weight}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(entry.status)}>
                          {getStatusIcon(entry.status)}
                          <span className="ml-1 capitalize">{entry.status}</span>
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{entry.value}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* New Entry Tab */}
        <TabsContent value="new-entry" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Courier Entry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="orderNumber">Order Number *</Label>
                  <Input id="orderNumber" placeholder="Enter order number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="courierService">Courier Service *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select courier service" />
                    </SelectTrigger>
                    <SelectContent>
                      {courierServices.map((service) => (
                        <SelectItem key={service} value={service.toLowerCase()}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="trackingNumber">Tracking Number</Label>
                  <Input id="trackingNumber" placeholder="Enter tracking number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Package Weight</Label>
                  <Input id="weight" placeholder="Enter weight (kg)" />
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Customer Name *</Label>
                  <Input id="customerName" placeholder="Enter customer name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerPhone">Customer Phone</Label>
                  <Input id="customerPhone" placeholder="Enter phone number" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination">Destination Address *</Label>
                <Textarea 
                  id="destination" 
                  placeholder="Enter complete destination address"
                  rows={3}
                />
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="dispatchDate">Dispatch Date</Label>
                  <Input id="dispatchDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estimatedDelivery">Estimated Delivery</Label>
                  <Input id="estimatedDelivery" type="date" />
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="packageValue">Package Value (₹)</Label>
                  <Input id="packageValue" placeholder="Enter package value" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="courierCharges">Courier Charges (₹)</Label>
                  <Input id="courierCharges" placeholder="Enter courier charges" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea 
                  id="notes" 
                  placeholder="Enter any additional notes or special instructions"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button>Create Entry</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">156</div>
                <div className="text-sm text-muted-foreground">Total Entries</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">23</div>
                <div className="text-sm text-muted-foreground">In Transit</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">98%</div>
                <div className="text-sm text-muted-foreground">Delivery Rate</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">₹2.45L</div>
                <div className="text-sm text-muted-foreground">Total Value</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Courier Service Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {courierServices.slice(0, 5).map((service, index) => (
                  <div key={service} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Truck className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{service}</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.floor(Math.random() * 50) + 10} shipments
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{95 + Math.floor(Math.random() * 5)}%</div>
                      <div className="text-sm text-muted-foreground">Success Rate</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}