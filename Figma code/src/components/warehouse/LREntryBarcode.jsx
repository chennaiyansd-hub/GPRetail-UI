import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card.jsx';
import { Button } from '../ui/button.jsx';
import { Input } from '../ui/input.jsx';
import { Label } from '../ui/label.jsx';
import { QrCode, Download, Search, Plus, TrendingUp, Package, Clock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs.jsx';
import { Badge } from '../ui/badge.jsx';
import { LREntryForm } from './LREntryForm.jsx';

export function LREntryBarcode({ showForm = false, onShowForm } = {}) {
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
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Transport Entry</h2>
          <p className="text-sm text-muted-foreground">
            Transport documentation and barcode generation system
          </p>
        </div>
        <Button 
          className="flex items-center gap-2 bg-primary hover:bg-primary/90"
          onClick={handleNewLREntry}
        >
          <Plus className="h-4 w-4" />
          New LR Entry
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total LR Entries</p>
                <p className="text-2xl font-semibold text-foreground">124</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-semibold text-foreground">45</p>
              </div>
              <TrendingUp className="h-8 w-8 text-chart-3" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-semibold text-foreground">8</p>
              </div>
              <Clock className="h-8 w-8 text-chart-4" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Generated Barcodes</p>
                <p className="text-2xl font-semibold text-foreground">112</p>
              </div>
              <QrCode className="h-8 w-8 text-chart-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="entry" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="entry">LR Entry</TabsTrigger>
          <TabsTrigger value="barcode">Barcode Generation</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="entry" className="space-y-4">
          <Card className="bg-card border border-border">
            <CardHeader className="bg-muted/30 border-b border-border">
              <CardTitle className="text-foreground">Quick LR Entry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">LR Number</Label>
                  <Input 
                    placeholder="Enter LR number" 
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Date</Label>
                  <Input 
                    type="date" 
                    className="bg-background border-border text-foreground"
                  />
                </div>
              </div>
              
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-foreground">From Location</Label>
                  <Input 
                    placeholder="Enter from location" 
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">To Location</Label>
                  <Input 
                    placeholder="Enter to location" 
                    className="bg-background border-border text-foreground"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" className="border-border text-foreground">
                  Save Draft
                </Button>
                <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90">
                  <QrCode className="h-4 w-4" />
                  Generate Barcode
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="barcode" className="space-y-4">
          <Card className="bg-card border border-border">
            <CardHeader className="bg-muted/30 border-b border-border">
              <CardTitle className="flex items-center gap-2 text-foreground">
                <QrCode className="h-5 w-5" />
                Barcode Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto bg-muted border-2 border-dashed border-border rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">Generated barcode will appear here</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center gap-3">
                <Button variant="outline" className="border-border text-foreground">
                  <Download className="h-4 w-4 mr-2" />
                  Download PNG
                </Button>
                <Button variant="outline" className="border-border text-foreground">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card className="bg-card border border-border">
            <CardHeader className="bg-muted/30 border-b border-border">
              <CardTitle className="text-foreground">Recent LR Entries</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {[
                  { lr: 'LR001', date: '2024-01-15', barcode: 'BC001', status: 'Active', from: 'Mumbai', to: 'Delhi' },
                  { lr: 'LR002', date: '2024-01-14', barcode: 'BC002', status: 'Active', from: 'Chennai', to: 'Bangalore' },
                  { lr: 'LR003', date: '2024-01-13', barcode: 'BC003', status: 'Pending', from: 'Kolkata', to: 'Hyderabad' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg bg-background">
                    <div className="space-y-1">
                      <div className="font-medium text-foreground">LR: {item.lr}</div>
                      <div className="text-sm text-muted-foreground">{item.date}</div>
                      <div className="text-sm text-muted-foreground">{item.from} → {item.to}</div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="font-medium text-foreground">{item.barcode}</div>
                      <Badge variant={item.status === 'Active' ? 'default' : 'secondary'}>
                        {item.status}
                      </Badge>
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