import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx';

export const mockLocations = [
  {
    id: 'all',
    name: 'All Locations',
    type: 'all',
    city: 'Multiple',
    address: 'All locations',
    manager: 'System Admin',
    employees: 156,
    status: 'active'
  },
  {
    id: 'store-1',
    name: 'GPRetail Central Store',
    type: 'store',
    city: 'Chennai',
    address: '123 Main Street',
    manager: 'Rajesh Kumar',
    employees: 25,
    status: 'active',
    utilization: 85
  },
  {
    id: 'warehouse-1',
    name: 'Main Warehouse',
    type: 'warehouse',
    city: 'Chennai',
    address: '456 Industrial Area',
    manager: 'Priya Sharma',
    employees: 45,
    status: 'active',
    utilization: 78
  },
  {
    id: 'store-2',
    name: 'GPRetail Madurai Branch',
    type: 'store',
    city: 'Madurai',
    address: '789 Commercial Street',
    manager: 'Ahmed Ali',
    employees: 18,
    status: 'active',
    utilization: 92
  }
];

export const LocationSelector = ({ selectedLocation, onLocationChange }) => {
  return (
    <Select 
      value={selectedLocation?.name || 'All Locations'} 
      onValueChange={(value) => {
        const location = mockLocations.find(loc => loc.name === value);
        onLocationChange(location?.id === 'all' ? null : location);
      }}
    >
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select location" />
      </SelectTrigger>
      <SelectContent>
        {mockLocations.map((location) => (
          <SelectItem key={location.id} value={location.name}>
            {location.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};