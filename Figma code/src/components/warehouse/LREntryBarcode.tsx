import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { QrCode, Download, Search, Plus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { LREntryForm } from './LREntryForm';

interface LREntryBarcodeProps {
  showForm?: boolean;
  onShowForm?: (show: boolean) => void;
}

export function LREntryBarcode({ showForm = false, onShowForm }: LREntryBarcodeProps = {}) {
  const handleNewLREntry = () => {
    console.log('New LR Entry button clicked');
    if (onShowForm) {
      onShowForm(true);
    }
  };

  const handleBackFromForm = () => {
    if (onShowForm) {
      onShowForm(false);
    }
  };

  // Show form when showForm prop is true
  if (showForm) {
    return <LREntryForm onBack={handleBackFromForm} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Transport Entry</h2>
          <p className="text-sm text-muted-foreground">
            Transport documentation and barcode generation system
          </p>
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={handleNewLREntry}
        >
          <Plus className="h-4 w-4" />
          New LR Entry
        </Button>
      </div>

      <Tabs defaultValue="entry" className="space-y-4">
        <TabsList>
          <TabsTrigger value="entry">LR Entry</TabsTrigger>
          <TabsTrigger value="barcode">Barcode Generation</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="entry" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>LR Entry Form</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>LR Number</Label>
                  <Input placeholder="Enter LR number" />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
              </div>
              
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>From Location</Label>
                  <Input placeholder="Enter from location" />
                </div>
                <div className="space-y-2">
                  <Label>To Location</Label>
                  <Input placeholder="Enter to location" />
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline">Save</Button>
                <Button className="flex items-center gap-2">
                  <QrCode className="h-4 w-4" />
                  Generate Barcode
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="barcode" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5" />
                Barcode Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto bg-gray-100 border-2 border-dashed rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-muted-foreground">Generated barcode will appear here</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center gap-3">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download PNG
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generated Barcodes History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { lr: 'LR001', date: '2024-01-15', barcode: 'BC001', status: 'Active' },
                  { lr: 'LR002', date: '2024-01-14', barcode: 'BC002', status: 'Active' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">LR: {item.lr}</div>
                      <div className="text-sm text-muted-foreground">{item.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{item.barcode}</div>
                      <div className="text-sm text-green-600">{item.status}</div>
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