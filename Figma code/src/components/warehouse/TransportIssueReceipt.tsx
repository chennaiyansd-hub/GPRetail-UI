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
  FileText, 
  Truck, 
  Package,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  Edit,
  Download
} from 'lucide-react';

export function TransportIssueReceipt() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Transport Issue & Receipt Entry</h2>
          <p className="text-sm text-muted-foreground">
            Manage transport documentation and receipt processing
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Entry
        </Button>
      </div>

      <Tabs defaultValue="issues" className="space-y-4">
        <TabsList>
          <TabsTrigger value="issues">Transport Issues</TabsTrigger>
          <TabsTrigger value="receipts">Receipt Entry</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="issues" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">45</div>
                <div className="text-sm text-muted-foreground">Pending Issues</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">123</div>
                <div className="text-sm text-muted-foreground">Completed Today</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">₹2.8L</div>
                <div className="text-sm text-muted-foreground">Total Value</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold">98%</div>
                <div className="text-sm text-muted-foreground">Processing Rate</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Transport Issue Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Input placeholder="Search transport issues..." />
                  </div>
                  <Button variant="outline">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Issue ID</TableHead>
                      <TableHead>Transport Mode</TableHead>
                      <TableHead>Vehicle/Vessel</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Issue Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        id: 'TI001',
                        mode: 'Road',
                        vehicle: 'TN-01-AB-1234',
                        destination: 'Chennai',
                        date: '2024-01-15',
                        status: 'pending'
                      },
                      {
                        id: 'TI002',
                        mode: 'Rail',
                        vehicle: 'Train-12345',
                        destination: 'Mumbai',
                        date: '2024-01-14',
                        status: 'completed'
                      }
                    ].map((issue) => (
                      <TableRow key={issue.id}>
                        <TableCell className="font-medium">{issue.id}</TableCell>
                        <TableCell>{issue.mode}</TableCell>
                        <TableCell>{issue.vehicle}</TableCell>
                        <TableCell>{issue.destination}</TableCell>
                        <TableCell>{issue.date}</TableCell>
                        <TableCell>
                          <Badge className={
                            issue.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                          }>
                            {issue.status === 'pending' ? <Clock className="h-3 w-3 mr-1" /> : <CheckCircle2 className="h-3 w-3 mr-1" />}
                            {issue.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="receipts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Receipt Entry Form</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Receipt Number</Label>
                  <Input placeholder="Auto-generated" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Receipt Date</Label>
                  <Input type="date" />
                </div>
              </div>
              
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Vehicle Number</Label>
                  <Input placeholder="Enter vehicle number" />
                </div>
                <div className="space-y-2">
                  <Label>Driver Name</Label>
                  <Input placeholder="Enter driver name" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Items Received</Label>
                <Textarea placeholder="Enter details of items received" rows={4} />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline">Save Draft</Button>
                <Button>Submit Receipt</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Document Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Transport Documents</h3>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download All
                  </Button>
                </div>
                
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    { name: 'Bill of Lading', type: 'PDF', size: '2.4 MB', date: '2024-01-15' },
                    { name: 'Transport Receipt', type: 'PDF', size: '1.8 MB', date: '2024-01-15' },
                    { name: 'Delivery Challan', type: 'PDF', size: '1.2 MB', date: '2024-01-14' },
                    { name: 'Invoice Copy', type: 'PDF', size: '987 KB', date: '2024-01-14' }
                  ].map((doc, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <div className="flex-1">
                          <div className="font-medium">{doc.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {doc.type} • {doc.size} • {doc.date}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}