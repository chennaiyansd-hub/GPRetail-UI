import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { MapPin, Search, Package } from 'lucide-react';

export function StockItemLocator() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Stock Item Locator</h2>
          <p className="text-sm text-muted-foreground">
            Find and locate items within the warehouse
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Item Search
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input placeholder="Enter SKU, product name, or barcode..." />
            </div>
            <Button className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Location Map
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-muted-foreground">Warehouse location map</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Item Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="font-medium">Silk Saree Collection</div>
                <div className="text-sm text-muted-foreground">SKU: SS-001</div>
                <div className="mt-2">
                  <div className="text-sm"><strong>Location:</strong> Zone A, Rack 15, Shelf 3</div>
                  <div className="text-sm"><strong>Quantity:</strong> 25 units</div>
                  <div className="text-sm"><strong>Batch:</strong> B2024-001</div>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="font-medium">Cotton Kurti Set</div>
                <div className="text-sm text-muted-foreground">SKU: CK-002</div>
                <div className="mt-2">
                  <div className="text-sm"><strong>Location:</strong> Zone B, Rack 8, Shelf 2</div>
                  <div className="text-sm"><strong>Quantity:</strong> 45 units</div>
                  <div className="text-sm"><strong>Batch:</strong> B2024-002</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}