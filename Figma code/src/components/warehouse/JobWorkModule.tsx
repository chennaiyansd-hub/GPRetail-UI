import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Briefcase, Plus, Eye, Edit } from 'lucide-react';

export function JobWorkModule() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Job Work Module</h2>
          <p className="text-sm text-muted-foreground">
            Manage job work and outsourcing operations
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Job Work
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">8</div>
            <div className="text-sm text-muted-foreground">Active Jobs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">25</div>
            <div className="text-sm text-muted-foreground">This Month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">₹1.8L</div>
            <div className="text-sm text-muted-foreground">Total Value</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">92%</div>
            <div className="text-sm text-muted-foreground">Completion Rate</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Job Work Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                id: 'JW001',
                vendor: 'ABC Embroidery',
                product: 'Designer Saree',
                quantity: 50,
                status: 'in-progress',
                deadline: '2024-01-20',
                value: '₹75,000'
              },
              {
                id: 'JW002',
                vendor: 'XYZ Tailoring',
                product: 'Cotton Kurti',
                quantity: 100,
                status: 'completed',
                deadline: '2024-01-15',
                value: '₹45,000'
              }
            ].map((job, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <div className="font-medium">{job.id} - {job.product}</div>
                  <div className="text-sm text-muted-foreground">
                    Vendor: {job.vendor} • Qty: {job.quantity} • Due: {job.deadline}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{job.value}</div>
                  <Badge className={
                    job.status === 'in-progress' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-green-100 text-green-700'
                  }>
                    {job.status}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}