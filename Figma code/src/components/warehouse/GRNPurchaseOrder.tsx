import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { FileText, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

export function GRNPurchaseOrder() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">GRN to Purchase Order Auto Flow</h2>
          <p className="text-sm text-muted-foreground">
            Automated workflow from GRN to Purchase Order processing
          </p>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Pending GRNs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { grn: 'GRN-001', supplier: 'ABC Textiles', value: '₹2,50,000', status: 'pending' },
                { grn: 'GRN-002', supplier: 'XYZ Fabrics', value: '₹1,80,000', status: 'processing' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-medium">{item.grn}</div>
                    <div className="text-sm text-muted-foreground">{item.supplier}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{item.value}</div>
                    <Badge className={item.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}>
                      {item.status === 'pending' ? <Clock className="h-3 w-3 mr-1" /> : <ArrowRight className="h-3 w-3 mr-1" />}
                      {item.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              Generated Purchase Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { po: 'PO-001', grn: 'GRN-003', value: '₹3,25,000', status: 'completed' },
                { po: 'PO-002', grn: 'GRN-004', value: '₹2,15,000', status: 'completed' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <div className="font-medium">{item.po}</div>
                    <div className="text-sm text-muted-foreground">From: {item.grn}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{item.value}</div>
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      {item.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Workflow Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <div className="font-medium">GRN Entry</div>
              </div>
              <ArrowRight className="h-6 w-6 text-gray-400" />
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                  <Clock className="h-8 w-8 text-orange-600" />
                </div>
                <div className="font-medium">Auto Processing</div>
              </div>
              <ArrowRight className="h-6 w-6 text-gray-400" />
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
                <div className="font-medium">PO Generated</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <Button>Configure Workflow</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}