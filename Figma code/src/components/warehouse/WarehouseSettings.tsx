import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Settings, 
  Save, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Clock,
  Zap,
  Workflow
} from 'lucide-react';

export function WarehouseSettings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Warehouse Settings</h2>
          <p className="text-sm text-muted-foreground">
            Configure warehouse parameters, automation flows, and preferences
          </p>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
          <TabsTrigger value="operational">Operational</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  General Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Warehouse Name</Label>
                  <Input defaultValue="Central Warehouse" />
                </div>
                
                <div className="space-y-2">
                  <Label>Location Code</Label>
                  <Input defaultValue="WH-001" />
                </div>

                <div className="space-y-2">
                  <Label>Default Currency</Label>
                  <Input defaultValue="INR (₹)" />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-generate Barcodes</Label>
                    <p className="text-sm text-muted-foreground">Automatically generate barcodes for new items</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send email alerts for low stock</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Company Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input defaultValue="QUANTO TEXTILES" />
                </div>

                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input defaultValue="admin@quantotextiles.com" />
                </div>

                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input defaultValue="+91 9876543210" />
                </div>

                <div className="space-y-2">
                  <Label>Address</Label>
                  <Input defaultValue="123 Textile Street, Chennai" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Stock Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Low Stock Threshold (%)</Label>
                  <Input type="number" defaultValue="20" />
                </div>

                <div className="space-y-2">
                  <Label>Reorder Point (days)</Label>
                  <Input type="number" defaultValue="7" />
                </div>

                <div className="space-y-2">
                  <Label>Maximum Stock Level</Label>
                  <Input type="number" defaultValue="1000" />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Track Batch Numbers</Label>
                    <p className="text-sm text-muted-foreground">Enable batch tracking for inventory</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Serial Number Tracking</Label>
                    <p className="text-sm text-muted-foreground">Enable serial number tracking</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pricing & Valuation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Valuation Method</Label>
                  <Select defaultValue="fifo">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fifo">FIFO (First In, First Out)</SelectItem>
                      <SelectItem value="lifo">LIFO (Last In, First Out)</SelectItem>
                      <SelectItem value="weighted">Weighted Average</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Default Tax Rate (%)</Label>
                  <Input type="number" defaultValue="18" />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Include Tax in Pricing</Label>
                    <p className="text-sm text-muted-foreground">Include tax in item pricing display</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          {/* GRN to Purchase Order Auto Flow Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Workflow className="h-5 w-5" />
                GRN to Purchase Order Auto Flow
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Configure automated workflow from GRN to Purchase Order processing
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Auto Flow Configuration */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Auto Flow</Label>
                    <p className="text-sm text-muted-foreground">Automatically generate Purchase Orders from approved GRNs</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Auto Processing Delay (minutes)</Label>
                    <Input type="number" defaultValue="5" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Minimum GRN Value for Auto Flow</Label>
                    <Input type="number" defaultValue="10000" placeholder="₹10,000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Default PO Approval Workflow</Label>
                  <Select defaultValue="manager">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto Approve</SelectItem>
                      <SelectItem value="manager">Manager Approval</SelectItem>
                      <SelectItem value="finance">Finance Team Approval</SelectItem>
                      <SelectItem value="multi">Multi-level Approval</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Workflow Visualization */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-medium mb-4">Current Workflow</h4>
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                        <FileText className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="font-medium text-sm">GRN Entry</div>
                      <div className="text-xs text-muted-foreground">Manual/Auto</div>
                    </div>
                    <ArrowRight className="h-6 w-6 text-gray-400" />
                    <div className="text-center">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                        <Zap className="h-8 w-8 text-orange-600" />
                      </div>
                      <div className="font-medium text-sm">Auto Processing</div>
                      <div className="text-xs text-muted-foreground">5 min delay</div>
                    </div>
                    <ArrowRight className="h-6 w-6 text-gray-400" />
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="font-medium text-sm">PO Generated</div>
                      <div className="text-xs text-muted-foreground">Auto/Approval</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-medium">Pending GRNs</h4>
                  <div className="space-y-2">
                    {[
                      { grn: 'GRN-001', supplier: 'ABC Textiles', value: '₹2,50,000', status: 'pending' },
                      { grn: 'GRN-002', supplier: 'XYZ Fabrics', value: '₹1,80,000', status: 'processing' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                        <div>
                          <div className="font-medium text-sm">{item.grn}</div>
                          <div className="text-xs text-muted-foreground">{item.supplier}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-sm">{item.value}</div>
                          <Badge variant="outline" className={item.status === 'pending' ? 'text-yellow-700 border-yellow-200' : 'text-blue-700 border-blue-200'}>
                            {item.status === 'pending' ? <Clock className="h-3 w-3 mr-1" /> : <ArrowRight className="h-3 w-3 mr-1" />}
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Generated Purchase Orders</h4>
                  <div className="space-y-2">
                    {[
                      { po: 'PO-001', grn: 'GRN-003', value: '₹3,25,000', status: 'completed' },
                      { po: 'PO-002', grn: 'GRN-004', value: '₹2,15,000', status: 'completed' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                        <div>
                          <div className="font-medium text-sm">{item.po}</div>
                          <div className="text-xs text-muted-foreground">From: {item.grn}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-sm">{item.value}</div>
                          <Badge variant="outline" className="text-green-700 border-green-200">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Other Automation Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Other Automation Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto Stock Replenishment</Label>
                  <p className="text-sm text-muted-foreground">Automatically create purchase requests when stock is low</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto Invoice Generation</Label>
                  <p className="text-sm text-muted-foreground">Generate invoices automatically on order completion</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto Barcode Generation</Label>
                  <p className="text-sm text-muted-foreground">Generate barcodes for new inventory items</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="operational" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Operational Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Working Hours Start</Label>
                  <Input type="time" defaultValue="08:00" />
                </div>
                
                <div className="space-y-2">
                  <Label>Working Hours End</Label>
                  <Input type="time" defaultValue="18:00" />
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Default Weight Unit</Label>
                  <Select defaultValue="kg">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Kilograms (KG)</SelectItem>
                      <SelectItem value="g">Grams (G)</SelectItem>
                      <SelectItem value="ton">Tons</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Default Length Unit</Label>
                  <Select defaultValue="m">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="m">Meters</SelectItem>
                      <SelectItem value="cm">Centimeters</SelectItem>
                      <SelectItem value="ft">Feet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Default Location</Label>
                  <Select defaultValue="main">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">Main Warehouse</SelectItem>
                      <SelectItem value="sec">Secondary Warehouse</SelectItem>
                      <SelectItem value="outlet">Store Outlet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Default Manager</Label>
                  <Select defaultValue="dhivya">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dhivya">DHIVYA</SelectItem>
                      <SelectItem value="ravi">RAVI</SelectItem>
                      <SelectItem value="priya">PRIYA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save All Settings
        </Button>
      </div>
    </div>
  );
}