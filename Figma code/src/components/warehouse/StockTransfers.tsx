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
  ArrowLeftRight, 
  Package,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Building,
  Truck
} from 'lucide-react';

// Mock data for stock transfers
const stockTransfers = [
  {
    id: 'ST001',
    transferNumber: 'TRF-2024-001',
    fromLocation: 'Central Warehouse',
    toLocation: 'Chennai Store',
    productName: 'Silk Saree Collection',
    sku: 'SKU-SS-001',
    quantity: 50,
    transferDate: '2024-01-15',
    expectedDate: '2024-01-16',
    status: 'completed',
    transferType: 'warehouse-to-store',
    value: '₹2,50,000',
    requestedBy: 'Priya Sharma',
    approvedBy: 'Rajesh Kumar'
  },
  {
    id: 'ST002',
    transferNumber: 'TRF-2024-002',
    fromLocation: 'Chennai Store',
    toLocation: 'Madurai Store',
    productName: 'Cotton Kurti Set',
    sku: 'SKU-CK-002',
    quantity: 25,
    transferDate: '2024-01-15',
    expectedDate: '2024-01-17',
    status: 'in-transit',
    transferType: 'store-to-store',
    value: '₹87,500',
    requestedBy: 'Ahmed Ali',
    approvedBy: 'Sneha Patel'
  },
  {
    id: 'ST003',
    transferNumber: 'TRF-2024-003',
    fromLocation: 'Central Warehouse',
    toLocation: 'South Regional Warehouse',
    productName: 'Designer Lehenga',
    sku: 'SKU-DL-003',
    quantity: 30,
    transferDate: '2024-01-14',
    expectedDate: '2024-01-16',
    status: 'pending',
    transferType: 'warehouse-to-warehouse',
    value: '₹4,50,000',
    requestedBy: 'Vikram Singh',
    approvedBy: 'Pending'
  },
  {
    id: 'ST004',
    transferNumber: 'TRF-2024-004',
    fromLocation: 'Madurai Store',
    toLocation: 'Central Warehouse',
    productName: 'Dupatta Collection',
    sku: 'SKU-DC-004',
    quantity: 100,
    transferDate: '2024-01-13',
    expectedDate: '2024-01-15',
    status: 'received',
    transferType: 'store-to-warehouse',
    value: '₹1,25,000',
    requestedBy: 'Meera Krishnan',
    approvedBy: 'Suresh Reddy'
  }
];

const locations = [
  { id: 'central-warehouse', name: 'Central Warehouse', type: 'warehouse' },
  { id: 'south-warehouse', name: 'South Regional Warehouse', type: 'warehouse' },
  { id: 'west-warehouse', name: 'West Coast Depot', type: 'warehouse' },
  { id: 'chennai-store', name: 'Chennai Store', type: 'store' },
  { id: 'madurai-store', name: 'Madurai Store', type: 'store' },
  { id: 'coimbatore-store', name: 'Coimbatore Store', type: 'store' }
];

const products = [
  { sku: 'SKU-SS-001', name: 'Silk Saree Collection', stock: 120 },
  { sku: 'SKU-CK-002', name: 'Cotton Kurti Set', stock: 85 },
  { sku: 'SKU-DL-003', name: 'Designer Lehenga', stock: 45 },
  { sku: 'SKU-DC-004', name: 'Dupatta Collection', stock: 200 },
  { sku: 'SKU-PW-005', name: 'Party Wear Collection', stock: 60 }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    case 'approved': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'in-transit': return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'received': return 'bg-green-100 text-green-700 border-green-200';
    case 'completed': return 'bg-green-100 text-green-700 border-green-200';
    case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'pending': return <Clock className="h-4 w-4" />;
    case 'approved': return <CheckCircle2 className="h-4 w-4" />;
    case 'in-transit': return <Truck className="h-4 w-4" />;
    case 'received': return <Package className="h-4 w-4" />;
    case 'completed': return <CheckCircle2 className="h-4 w-4" />;
    case 'cancelled': return <AlertCircle className="h-4 w-4" />;
    default: return <AlertCircle className="h-4 w-4" />;
  }
};

const getTransferTypeIcon = (type: string) => {
  switch (type) {
    case 'warehouse-to-store': return <ArrowLeftRight className="h-4 w-4 text-blue-600" />;
    case 'store-to-store': return <ArrowLeftRight className="h-4 w-4 text-green-600" />;
    case 'warehouse-to-warehouse': return <ArrowLeftRight className="h-4 w-4 text-purple-600" />;
    case 'store-to-warehouse': return <ArrowLeftRight className="h-4 w-4 text-orange-600" />;
    default: return <ArrowLeftRight className="h-4 w-4" />;
  }
};

export function StockTransfers() {
  const [selectedTab, setSelectedTab] = useState('transfers');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const filteredTransfers = stockTransfers.filter(transfer => {
    const matchesSearch = transfer.transferNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || transfer.status === selectedStatus;
    const matchesType = selectedType === 'all' || transfer.transferType === selectedType;
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Stock Transfers</h2>
          <p className="text-sm text-muted-foreground">
            Manage inter-location stock transfers and movements
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Transfer
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="transfers">Transfer List</TabsTrigger>
          <TabsTrigger value="new-transfer">New Transfer</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Transfer List Tab */}
        <TabsContent value="transfers" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by transfer number, product name, or SKU..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="in-transit">In Transit</SelectItem>
                    <SelectItem value="received">Received</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="warehouse-to-store">Warehouse to Store</SelectItem>
                    <SelectItem value="store-to-store">Store to Store</SelectItem>
                    <SelectItem value="warehouse-to-warehouse">Warehouse to Warehouse</SelectItem>
                    <SelectItem value="store-to-warehouse">Store to Warehouse</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Transfer Statistics */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">23</div>
                <div className="text-sm text-muted-foreground">Active Transfers</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">156</div>
                <div className="text-sm text-muted-foreground">Total This Month</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">₹8.9L</div>
                <div className="text-sm text-muted-foreground">Total Value</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </CardContent>
            </Card>
          </div>

          {/* Transfers Table */}
          <Card>
            <CardHeader>
              <CardTitle>Stock Transfer Records</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transfer #</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>From → To</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransfers.map((transfer) => (
                    <TableRow key={transfer.id}>
                      <TableCell className="font-medium">{transfer.transferNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{transfer.productName}</div>
                          <div className="text-sm text-muted-foreground">{transfer.sku}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="text-sm">
                            <div className="font-medium">{transfer.fromLocation}</div>
                            <div className="text-muted-foreground">↓ {transfer.toLocation}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{transfer.quantity}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTransferTypeIcon(transfer.transferType)}
                          <span className="text-sm capitalize">
                            {transfer.transferType.replace('-', ' ')}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{transfer.transferDate}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(transfer.status)}>
                          {getStatusIcon(transfer.status)}
                          <span className="ml-1 capitalize">{transfer.status}</span>
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{transfer.value}</TableCell>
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

        {/* New Transfer Tab */}
        <TabsContent value="new-transfer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Stock Transfer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fromLocation">From Location *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select source location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location.id} value={location.id}>
                          <div className="flex items-center gap-2">
                            {location.type === 'warehouse' ? 
                              <Building className="h-4 w-4" /> : 
                              <Package className="h-4 w-4" />
                            }
                            {location.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="toLocation">To Location *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location.id} value={location.id}>
                          <div className="flex items-center gap-2">
                            {location.type === 'warehouse' ? 
                              <Building className="h-4 w-4" /> : 
                              <Package className="h-4 w-4" />
                            }
                            {location.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="product">Product *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select product" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map((product) => (
                        <SelectItem key={product.sku} value={product.sku}>
                          <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {product.sku} • Stock: {product.stock}
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity *</Label>
                  <Input id="quantity" type="number" placeholder="Enter quantity" />
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="transferDate">Transfer Date</Label>
                  <Input id="transferDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedDate">Expected Arrival Date</Label>
                  <Input id="expectedDate" type="date" />
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transportMode">Transport Mode</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select transport mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="road">Road Transport</SelectItem>
                      <SelectItem value="rail">Rail Transport</SelectItem>
                      <SelectItem value="air">Air Transport</SelectItem>
                      <SelectItem value="courier">Courier Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Transfer Reason *</Label>
                <Textarea 
                  id="reason" 
                  placeholder="Enter reason for transfer"
                  rows={3}
                />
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
                <Button variant="outline">Save as Draft</Button>
                <Button variant="outline">Submit for Approval</Button>
                <Button>Create Transfer</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {/* Transfer Volume by Location */}
            <Card>
              <CardHeader>
                <CardTitle>Transfer Volume by Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {locations.slice(0, 6).map((location, index) => (
                    <div key={location.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          location.type === 'warehouse' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                        }`}>
                          {location.type === 'warehouse' ? 
                            <Building className="h-4 w-4" /> : 
                            <Package className="h-4 w-4" />
                          }
                        </div>
                        <div>
                          <div className="font-medium">{location.name}</div>
                          <div className="text-sm text-muted-foreground capitalize">{location.type}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{Math.floor(Math.random() * 50) + 10}</div>
                        <div className="text-sm text-muted-foreground">Transfers</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Transfer Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Average Transit Time</span>
                      <span className="text-sm">2.3 days</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">On-Time Delivery Rate</span>
                      <span className="text-sm">94%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Approval Rate</span>
                      <span className="text-sm">98%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Cost Efficiency</span>
                      <span className="text-sm">87%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}