import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Separator } from './ui/separator';
import { 
  Store, 
  Warehouse, 
  MapPin, 
  Building2, 
  ChevronDown,
  CheckCircle2,
  Users,
  Package,
  TrendingUp
} from 'lucide-react';

export interface Location {
  id: string;
  name: string;
  type: 'store' | 'warehouse';
  address: string;
  city: string;
  state: string;
  manager: string;
  status: 'active' | 'inactive';
  employees: number;
  revenue?: number; // for stores
  capacity?: number; // for warehouses
  utilization?: number; // for warehouses
}

// Enhanced mock locations with realistic Tamil Nadu textile business data
export const mockLocations: Location[] = [
  // Stores
  {
    id: 'ST001',
    name: 'Amreen Boutique',
    type: 'store',
    address: '123 T. Nagar Main Road',
    city: 'Chennai',
    state: 'Tamil Nadu',
    manager: 'Rajesh Kumar',
    status: 'active',
    employees: 15,
    revenue: 285000
  },
  {
    id: 'ST002',
    name: 'Fashion Palace',
    type: 'store',
    address: '456 West Masi Street',
    city: 'Madurai',
    state: 'Tamil Nadu',
    manager: 'Priya Sharma',
    status: 'active',
    employees: 12,
    revenue: 195000
  },
  {
    id: 'ST003',
    name: 'Silk Center',
    type: 'store',
    address: '789 Anna Salai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    manager: 'Ahmed Ali',
    status: 'active',
    employees: 18,
    revenue: 325000
  },
  {
    id: 'ST004',
    name: 'Designer Hub',
    type: 'store',
    address: '321 Kamaraj Road',
    city: 'Madurai',
    state: 'Tamil Nadu',
    manager: 'Sneha Patel',
    status: 'active',
    employees: 14,
    revenue: 225000
  },
  {
    id: 'ST005',
    name: 'Textile World',
    type: 'store',
    address: '654 Gandhiji Road',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    manager: 'Vikram Singh',
    status: 'active',
    employees: 16,
    revenue: 275000
  },
  
  // Warehouses
  {
    id: 'WH001',
    name: 'Central Distribution Hub',
    type: 'warehouse',
    address: '789 Industrial Estate',
    city: 'Chennai',
    state: 'Tamil Nadu',
    manager: 'Suresh Reddy',
    status: 'active',
    employees: 45,
    capacity: 25000,
    utilization: 85
  },
  {
    id: 'WH002',
    name: 'South Regional Warehouse',
    type: 'warehouse',
    address: '321 Logistics Park',
    city: 'Madurai',
    state: 'Tamil Nadu',
    manager: 'Lakshmi Narayanan',
    status: 'active',
    employees: 32,
    capacity: 18000,
    utilization: 78
  },
  {
    id: 'WH003',
    name: 'West Coast Depot',
    type: 'warehouse',
    address: '567 Export Zone',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    manager: 'Karthik Murugan',
    status: 'active',
    employees: 28,
    capacity: 15000,
    utilization: 72
  },
  {
    id: 'WH004',
    name: 'Backup Storage Facility',
    type: 'warehouse',
    address: '890 Secondary Hub',
    city: 'Trichy',
    state: 'Tamil Nadu',
    manager: 'Meera Krishnan',
    status: 'inactive',
    employees: 8,
    capacity: 5000,
    utilization: 45
  }
];

interface LocationSelectorProps {
  selectedLocation: Location | null;
  onLocationChange: (location: Location | null) => void;
  showAll?: boolean;
}

export function LocationSelector({ selectedLocation, onLocationChange, showAll = true }: LocationSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const stores = mockLocations.filter(loc => loc.type === 'store');
  const warehouses = mockLocations.filter(loc => loc.type === 'warehouse');
  const activeLocations = mockLocations.filter(loc => loc.status === 'active');

  const handleLocationSelect = (location: Location | null) => {
    onLocationChange(location);
    setIsOpen(false);
  };

  const LocationCard = ({ location }: { location: Location }) => (
    <div 
      className="p-3 hover:bg-muted/50 cursor-pointer rounded-lg border border-transparent hover:border-border transition-all"
      onClick={() => handleLocationSelect(location)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${
            location.type === 'store' 
              ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400' 
              : 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
          }`}>
            {location.type === 'store' ? <Store className="w-4 h-4" /> : <Warehouse className="w-4 h-4" />}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="font-medium">{location.name}</h4>
              <Badge variant={location.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                {location.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{location.id}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{location.city}, {location.state}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>{location.employees} employees</span>
            </div>
          </div>
        </div>
        <div className="text-right text-sm">
          {location.type === 'store' && location.revenue && (
            <div>
              <div className="font-medium">₹{location.revenue.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Monthly Revenue</div>
            </div>
          )}
          {location.type === 'warehouse' && location.capacity && (
            <div>
              <div className="font-medium">{location.utilization}%</div>
              <div className="text-xs text-muted-foreground">Utilization</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="justify-between min-w-[280px]">
          <div className="flex items-center gap-2">
            {selectedLocation ? (
              <>
                {selectedLocation.type === 'store' ? <Store className="w-4 h-4" /> : <Warehouse className="w-4 h-4" />}
                <span>{selectedLocation.name}</span>
                <Badge variant="outline" className="text-xs">
                  {selectedLocation.id}
                </Badge>
              </>
            ) : (
              <>
                <Building2 className="w-4 h-4" />
                <span>All Locations</span>
              </>
            )}
          </div>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[500px] p-0" align="start">
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Select Location</h3>
            <div className="flex gap-2">
              <Badge variant="outline" className="text-xs">
                {stores.length} Stores
              </Badge>
              <Badge variant="outline" className="text-xs">
                {warehouses.length} Warehouses
              </Badge>
            </div>
          </div>

          {showAll && (
            <>
              <div 
                className="flex items-center gap-3 p-3 hover:bg-muted/50 cursor-pointer rounded-lg border border-transparent hover:border-border transition-all"
                onClick={() => handleLocationSelect(null)}
              >
                <div className="p-2 rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">All Locations</h4>
                  <p className="text-sm text-muted-foreground">View consolidated data across all stores and warehouses</p>
                </div>
                {!selectedLocation && <CheckCircle2 className="w-4 h-4 text-green-600 ml-auto" />}
              </div>
              <Separator />
            </>
          )}

          <div className="space-y-4">
            {stores.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                  <Store className="w-4 h-4" />
                  Stores ({stores.length})
                </h4>
                <div className="space-y-2">
                  {stores.map(location => (
                    <div key={location.id} className="relative">
                      <LocationCard location={location} />
                      {selectedLocation?.id === location.id && (
                        <CheckCircle2 className="w-4 h-4 text-green-600 absolute top-3 right-3" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {warehouses.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                  <Warehouse className="w-4 h-4" />
                  Warehouses ({warehouses.length})
                </h4>
                <div className="space-y-2">
                  {warehouses.map(location => (
                    <div key={location.id} className="relative">
                      <LocationCard location={location} />
                      {selectedLocation?.id === location.id && (
                        <CheckCircle2 className="w-4 h-4 text-green-600 absolute top-3 right-3" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}