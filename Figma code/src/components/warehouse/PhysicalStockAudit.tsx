import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ClipboardList, Plus, Search, Filter } from 'lucide-react';

export function PhysicalStockAudit() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Physical Stock Audit</h2>
          <p className="text-sm text-muted-foreground">
            Conduct and manage physical inventory audits
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Audit
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">3</div>
            <div className="text-sm text-muted-foreground">Active Audits</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">15</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">98.5%</div>
            <div className="text-sm text-muted-foreground">Accuracy Rate</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-semibold">125</div>
            <div className="text-sm text-muted-foreground">Items Audited</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Audit Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                id: 'AUD001',
                zone: 'Zone A',
                date: '2024-01-15',
                auditor: 'John Doe',
                status: 'in-progress',
                items: 85,
                discrepancies: 2
              },
              {
                id: 'AUD002',
                zone: 'Zone B',
                date: '2024-01-14',
                auditor: 'Jane Smith',
                status: 'completed',
                items: 120,
                discrepancies: 1
              }
            ].map((audit, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <div className="font-medium">{audit.id} - {audit.zone}</div>
                  <div className="text-sm text-muted-foreground">
                    Auditor: {audit.auditor} • {audit.date}
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={
                    audit.status === 'in-progress' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-green-100 text-green-700'
                  }>
                    {audit.status}
                  </Badge>
                  <div className="text-sm text-muted-foreground mt-1">
                    {audit.items} items • {audit.discrepancies} discrepancies
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}