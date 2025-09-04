import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  ArrowLeft,
  Plus,
  Save,
  Search,
  Upload,
  Image,
  Trash2,
  Eye,
  CalendarIcon
} from 'lucide-react';

interface LREntryFormProps {
  onBack: () => void;
}

export function LREntryForm({ onBack }: LREntryFormProps) {
  const [formData, setFormData] = useState({
    company: 'QUANTO TEXTILES',
    lrMode: 'Hand Delivery',
    lrNo: '651',
    lrDate: '2021-12-15',
    receivedDate: '2021-12-15',
    supplier: 'SPEEDY',
    agentCommission: 'RANJITH AGENCIES',
    commissionValue: '5144',
    transport: 'MAT',
    fromCity: 'AHMEDABAD',
    receivingCity: 'ERODE',
    autoTransferLocation: 'CHENNAI',
    purchaseManager: 'DHIVYA',
    stockHoldingPeriod: '0',
    margin: '',
    bundles: '',
    boxes: '',
    pieces: '',
    totalAmount: '',
    chargedWeight: '',
    lrEntryDate: '2021-12-15',
    lrEntryNo: '',
    dueDate: '2021-12-15',
    payMode: '',
    invoiceNo: '',
    invDate: '2021-12-15',
    packageSlipNo: '',
    slipDate: '',
    frightCharge: true,
    loadingCharge: false,
    remarks: '',
    attachmentType: '',
  });

  const [attachments, setAttachments] = useState([
    { id: 1, image: 'Invoice_001.pdf', type: 'Invoice', action: 'View' },
    { id: 2, image: 'LR_Copy.jpg', type: 'LR Copy', action: 'View' }
  ]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBackClick = () => {
    console.log('Back button clicked');
    onBack();
  };

  const companies = ['QUANTO TEXTILES', 'ABC TEXTILES', 'XYZ FABRICS'];
  const lrModes = ['Hand Delivery', 'By Transport', 'Courier', 'Self Pickup'];
  const suppliers = ['SPEEDY', 'QUICK LOGISTICS', 'FAST TRANSPORT', 'RELIABLE CARGO'];
  const agents = ['RANJITH AGENCIES', 'KUMAR ASSOCIATES', 'SHARMA ENTERPRISES'];
  const transports = ['MAT', 'DTDC', 'BLUE DART', 'FEDEX'];
  const cities = ['AHMEDABAD', 'ERODE', 'CHENNAI', 'MUMBAI', 'DELHI', 'BANGALORE'];
  const locations = ['CHENNAI', 'MUMBAI', 'DELHI', 'BANGALORE', 'KOLKATA'];
  const managers = ['DHIVYA', 'RAVI', 'PRIYA', 'SURESH', 'MEERA'];
  const payModes = ['Cash', 'Credit', 'Bank Transfer', 'Cheque'];
  const attachmentTypes = ['Invoice', 'LR Copy', 'Receipt', 'Other'];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Full Width Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex-shrink-0 shadow-sm">
        <div className="flex items-center justify-between max-w-none">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={handleBackClick} className="p-2 hover:bg-gray-100">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>Warehouse</span>
                <span>/</span>
                <span>LR Entry to Barcode Generation</span>
                <span>/</span>
                <span className="text-gray-900 font-medium">New LR Entry</span>
              </div>
              <h1 className="text-lg font-semibold text-gray-900 mt-0.5">
                Transport Entry Form
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-white border-gray-300 hover:bg-gray-50">
              <Plus className="h-4 w-4 mr-1" />
              New
            </Button>
            <Button variant="outline" size="sm" className="bg-white border-gray-300 hover:bg-gray-50">
              <Save className="h-4 w-4 mr-1" />
              Save
            </Button>
            <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white">
              <Save className="h-4 w-4 mr-1" />
              Save & Next
            </Button>
            <Button variant="outline" size="sm" className="bg-white border-gray-300 hover:bg-gray-50">
              <Search className="h-4 w-4 mr-1" />
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Full Width Form Content - Optimized for screen fit */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-4">
          <Card className="shadow-sm border border-gray-200 h-full">
            <CardContent className="p-6 h-full">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 h-full">
                {/* Left Column */}
                <div className="space-y-4 overflow-y-auto pr-2">
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-sm font-semibold text-gray-700 flex items-center">
                      <span className="text-red-500 mr-1">*</span>
                      Company
                    </Label>
                    <Select value={formData.company} onValueChange={(value) => handleInputChange('company', value)}>
                      <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                        <SelectValue className="text-gray-900" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-300 shadow-lg">
                        {companies.map((company) => (
                          <SelectItem 
                            key={company} 
                            value={company}
                            className="hover:bg-gray-50 cursor-pointer"
                          >
                            {company}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700 flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        LR Mode / No
                      </Label>
                      <Select value={formData.lrMode} onValueChange={(value) => handleInputChange('lrMode', value)}>
                        <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                          <SelectValue className="text-gray-900" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-gray-300 shadow-lg">
                          {lrModes.map((mode) => (
                            <SelectItem 
                              key={mode} 
                              value={mode}
                              className="hover:bg-gray-50 cursor-pointer"
                            >
                              {mode}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">&nbsp;</Label>
                      <Input
                        value={formData.lrNo}
                        onChange={(e) => handleInputChange('lrNo', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="LR Number"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700 flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        LR Date
                      </Label>
                      <div className="relative">
                        <Input
                          type="date"
                          value={formData.lrDate}
                          onChange={(e) => handleInputChange('lrDate', e.target.value)}
                          className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors pr-10"
                        />
                        <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Received Date</Label>
                      <div className="relative">
                        <Input
                          type="date"
                          value={formData.receivedDate}
                          onChange={(e) => handleInputChange('receivedDate', e.target.value)}
                          className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors pr-10"
                        />
                        <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700 flex items-center">
                      <span className="text-red-500 mr-1">*</span>
                      Supplier
                    </Label>
                    <Select value={formData.supplier} onValueChange={(value) => handleInputChange('supplier', value)}>
                      <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                        <SelectValue className="text-gray-900" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-300 shadow-lg">
                        {suppliers.map((supplier) => (
                          <SelectItem 
                            key={supplier} 
                            value={supplier}
                            className="hover:bg-gray-50 cursor-pointer"
                          >
                            {supplier}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Agent/Commission</Label>
                      <Select value={formData.agentCommission} onValueChange={(value) => handleInputChange('agentCommission', value)}>
                        <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                          <SelectValue className="text-gray-900" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-gray-300 shadow-lg">
                          {agents.map((agent) => (
                            <SelectItem 
                              key={agent} 
                              value={agent}
                              className="hover:bg-gray-50 cursor-pointer"
                            >
                              {agent}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Value</Label>
                      <Input
                        value={formData.commissionValue}
                        onChange={(e) => handleInputChange('commissionValue', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Commission value"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Transport</Label>
                    <Select value={formData.transport} onValueChange={(value) => handleInputChange('transport', value)}>
                      <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                        <SelectValue className="text-gray-900" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-300 shadow-lg">
                        {transports.map((transport) => (
                          <SelectItem 
                            key={transport} 
                            value={transport}
                            className="hover:bg-gray-50 cursor-pointer"
                          >
                            {transport}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">From City</Label>
                      <Select value={formData.fromCity} onValueChange={(value) => handleInputChange('fromCity', value)}>
                        <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                          <SelectValue className="text-gray-900" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-gray-300 shadow-lg">
                          {cities.map((city) => (
                            <SelectItem 
                              key={city} 
                              value={city}
                              className="hover:bg-gray-50 cursor-pointer"
                            >
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Receiving City</Label>
                      <Select value={formData.receivingCity} onValueChange={(value) => handleInputChange('receivingCity', value)}>
                        <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                          <SelectValue className="text-gray-900" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-gray-300 shadow-lg">
                          {cities.map((city) => (
                            <SelectItem 
                              key={city} 
                              value={city}
                              className="hover:bg-gray-50 cursor-pointer"
                            >
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Auto transfer Location</Label>
                    <Select value={formData.autoTransferLocation} onValueChange={(value) => handleInputChange('autoTransferLocation', value)}>
                      <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                        <SelectValue className="text-gray-900" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-300 shadow-lg">
                        {locations.map((location) => (
                          <SelectItem 
                            key={location} 
                            value={location}
                            className="hover:bg-gray-50 cursor-pointer"
                          >
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Purchase Manager</Label>
                    <Select value={formData.purchaseManager} onValueChange={(value) => handleInputChange('purchaseManager', value)}>
                      <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                        <SelectValue className="text-gray-900" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border border-gray-300 shadow-lg">
                        {managers.map((manager) => (
                          <SelectItem 
                            key={manager} 
                            value={manager}
                            className="hover:bg-gray-50 cursor-pointer"
                          >
                            {manager}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Stock Holding Period (days)</Label>
                      <Input
                        type="number"
                        value={formData.stockHoldingPeriod}
                        onChange={(e) => handleInputChange('stockHoldingPeriod', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Margin</Label>
                      <Input
                        value={formData.margin}
                        onChange={(e) => handleInputChange('margin', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Enter margin"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700 flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        # of Bundles
                      </Label>
                      <Input
                        type="number"
                        value={formData.bundles}
                        onChange={(e) => handleInputChange('bundles', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Number of bundles"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700 flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        # of Boxes
                      </Label>
                      <Input
                        type="number"
                        value={formData.boxes}
                        onChange={(e) => handleInputChange('boxes', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Number of boxes"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700 flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        # of Pieces
                      </Label>
                      <Input
                        type="number"
                        value={formData.pieces}
                        onChange={(e) => handleInputChange('pieces', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Number of pieces"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Actual Weight</Label>
                      <Input
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Enter actual weight"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Total Amount</Label>
                      <Input
                        type="number"
                        value={formData.totalAmount}
                        onChange={(e) => handleInputChange('totalAmount', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Total amount"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Charged Weight</Label>
                      <Input
                        type="number"
                        value={formData.chargedWeight}
                        onChange={(e) => handleInputChange('chargedWeight', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Charged weight"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4 overflow-y-auto pr-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700 flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        LR Entry Date
                      </Label>
                      <div className="relative">
                        <Input
                          type="date"
                          value={formData.lrEntryDate}
                          onChange={(e) => handleInputChange('lrEntryDate', e.target.value)}
                          className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors pr-10"
                        />
                        <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">LR Entry No</Label>
                      <Input
                        value={formData.lrEntryNo}
                        onChange={(e) => handleInputChange('lrEntryNo', e.target.value)}
                        className="h-10 bg-gray-50 border border-gray-300 text-gray-500 cursor-not-allowed"
                        placeholder="Auto-generated"
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Due Date</Label>
                      <div className="relative">
                        <Input
                          type="date"
                          value={formData.dueDate}
                          onChange={(e) => handleInputChange('dueDate', e.target.value)}
                          className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors pr-10"
                        />
                        <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Pay Mode</Label>
                      <Select value={formData.payMode} onValueChange={(value) => handleInputChange('payMode', value)}>
                        <SelectTrigger className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                          <SelectValue placeholder="Select pay mode" className="text-gray-500" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-gray-300 shadow-lg">
                          {payModes.map((mode) => (
                            <SelectItem 
                              key={mode} 
                              value={mode}
                              className="hover:bg-gray-50 cursor-pointer"
                            >
                              {mode}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Invoice No</Label>
                      <Input
                        value={formData.invoiceNo}
                        onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Invoice number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Inv Date</Label>
                      <div className="relative">
                        <Input
                          type="date"
                          value={formData.invDate}
                          onChange={(e) => handleInputChange('invDate', e.target.value)}
                          className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors pr-10"
                        />
                        <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Package Slip No</Label>
                      <Input
                        value={formData.packageSlipNo}
                        onChange={(e) => handleInputChange('packageSlipNo', e.target.value)}
                        className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder="Package slip number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-gray-700">Slip Date</Label>
                      <div className="relative">
                        <Input
                          type="date"
                          value={formData.slipDate}
                          onChange={(e) => handleInputChange('slipDate', e.target.value)}
                          className="h-10 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors pr-10"
                        />
                        <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="frightCharge"
                          checked={formData.frightCharge}
                          onCheckedChange={(checked) => handleInputChange('frightCharge', checked as boolean)}
                          className="w-5 h-5 border-2 border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                        />
                        <Label htmlFor="frightCharge" className="text-sm font-semibold text-gray-700 cursor-pointer">
                          Fright Charge
                        </Label>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="loadingCharge"
                          checked={formData.loadingCharge}
                          onCheckedChange={(checked) => handleInputChange('loadingCharge', checked as boolean)}
                          className="w-5 h-5 border-2 border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                        />
                        <Label htmlFor="loadingCharge" className="text-sm font-semibold text-gray-700 cursor-pointer">
                          Loading Charge
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-gray-700">Remarks</Label>
                    <Textarea
                      value={formData.remarks}
                      onChange={(e) => handleInputChange('remarks', e.target.value)}
                      rows={2}
                      className="bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors resize-none"
                      placeholder="Enter remarks"
                    />
                  </div>

                  {/* File Attachments Section - Compact */}
                  <div className="space-y-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900">File Attachments</h3>
                    
                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs font-semibold text-gray-700">Type</Label>
                        <Select value={formData.attachmentType} onValueChange={(value) => handleInputChange('attachmentType', value)}>
                          <SelectTrigger className="h-9 bg-white border border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors">
                            <SelectValue placeholder="Select type" className="text-gray-500" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border border-gray-300 shadow-lg">
                            {attachmentTypes.map((type) => (
                              <SelectItem 
                                key={type} 
                                value={type}
                                className="hover:bg-gray-50 cursor-pointer"
                              >
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-semibold text-gray-700">Upload Files</Label>
                        <Button variant="outline" className="w-full h-9 bg-white border border-gray-300 hover:bg-gray-50">
                          <Upload className="h-3 w-3 mr-1" />
                          Upload
                        </Button>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-semibold text-gray-700">&nbsp;</Label>
                        <Button className="w-full h-9 bg-gray-900 hover:bg-gray-800 text-white font-semibold">
                          ADD
                        </Button>
                      </div>
                    </div>

                    {/* Compact Attachments Table */}
                    <div className="border rounded-lg overflow-hidden bg-white shadow-sm max-h-32 overflow-y-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50 border-b border-gray-200">
                            <TableHead className="text-xs font-semibold text-gray-700 py-2">Image</TableHead>
                            <TableHead className="text-xs font-semibold text-gray-700 py-2">Type</TableHead>
                            <TableHead className="text-xs font-semibold text-gray-700 py-2">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {attachments.map((attachment) => (
                            <TableRow key={attachment.id} className="hover:bg-gray-50 transition-colors">
                              <TableCell className="text-xs text-gray-900 py-2">{attachment.image}</TableCell>
                              <TableCell className="text-xs text-gray-700 py-2">{attachment.type}</TableCell>
                              <TableCell className="py-2">
                                <div className="flex gap-1">
                                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-gray-100">
                                    <Eye className="h-3 w-3 text-gray-600" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-red-50">
                                    <Trash2 className="h-3 w-3 text-red-600" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}