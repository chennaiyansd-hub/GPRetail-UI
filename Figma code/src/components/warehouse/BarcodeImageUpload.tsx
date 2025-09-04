import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Upload, Image, Download, Eye } from 'lucide-react';

export function BarcodeImageUpload() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Barcode Image Upload</h2>
          <p className="text-sm text-muted-foreground">
            Upload and manage barcode images for products
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Barcode Images
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">Drop barcode images here</h3>
            <p className="text-sm text-muted-foreground mb-4">or click to browse files</p>
            <Button>Choose Files</Button>
          </div>
          
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            {[
              { name: 'barcode_001.png', size: '245 KB', uploaded: '2024-01-15' },
              { name: 'barcode_002.jpg', size: '198 KB', uploaded: '2024-01-15' },
              { name: 'barcode_003.png', size: '167 KB', uploaded: '2024-01-14' }
            ].map((file, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Image className="h-8 w-8 text-blue-600" />
                  <div className="flex-1">
                    <div className="font-medium text-sm">{file.name}</div>
                    <div className="text-xs text-muted-foreground">{file.size} • {file.uploaded}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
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