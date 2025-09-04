import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { RotateCcw, Plus, Eye, Edit } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

export function PurchaseReturn() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Purchase Return</h2>
          <p className="text-sm text-muted-foreground">
            Handle purchase returns and RTV processes
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Return
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">12</div>
            <div className="text-sm text-muted-foreground">Pending Returns</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">45</div>
            <div className="text-sm text-muted-foreground">This Month</div>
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
            <div className="text-2xl font-semibold">94%</div>
            <div className="text-sm text-muted-foreground">Processing Rate</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5" />
            Recent Returns
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Return ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                {
                  id: 'RET001',
                  product: 'Silk Saree',
                  supplier: 'ABC Textiles',
                  quantity: 5,
                  reason: 'Defective',
                  status: 'pending',
                  value: '₹25,000'
                },
                {
                  id: 'RET002',
                  product: 'Cotton Kurti',
                  supplier: 'XYZ Fabrics',
                  quantity: 10,
                  reason: 'Wrong Size',
                  status: 'approved',
                  value: '₹15,000'
                }
              ].map((return_item) => (
                <TableRow key={return_item.id}>
                  <TableCell className="font-medium">{return_item.id}</TableCell>
                  <TableCell>{return_item.product}</TableCell>
                  <TableCell>{return_item.supplier}</TableCell>
                  <TableCell>{return_item.quantity}</TableCell>
                  <TableCell>{return_item.reason}</TableCell>
                  <TableCell>
                    <Badge className={
                      return_item.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-700' 
                        : 'bg-green-100 text-green-700'
                    }>
                      {return_item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{return_item.value}</TableCell>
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
        </CardContent>
      </Card>
    </div>
  );
}