import { formOptions } from '../constants/CRMConstants.jsx';

// Enhanced lead order data generator with realistic lead data
export const generateLeadOrderData = () => {
  const { leadSources, leadStatuses, priorities, productInterests, cities, salesReps } = formOptions;
  
  const companyNames = [
    'Fashion Hub Ltd.', 'Style Boutique', 'Trendy Textiles', 'Elite Fashion', 
    'Modern Wear Co.', 'Classic Clothing', 'Urban Style', 'Fabric World',
    'Textile Empire', 'Cotton Craft', 'Silk Route', 'Fashion Forward',
    'Weave Masters', 'Thread & Needle', 'Garment Gallery', 'Fabric Fantasy'
  ];
  
  const contactPersons = [
    'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sunita Singh', 'Rohit Gupta',
    'Neha Agarwal', 'Vikram Shah', 'Pooja Jain', 'Arjun Mehta', 'Ritu Das'
  ];

  return Array.from({ length: 85432 }, (_, index) => ({
    id: index + 1,
    leadCode: `L${String(index + 1).padStart(6, '0')}`,
    companyName: companyNames[Math.floor(Math.random() * companyNames.length)],
    contactPerson: contactPersons[Math.floor(Math.random() * contactPersons.length)],
    email: `lead${index + 1}@example.com`,
    phone: `+91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    leadSource: leadSources[Math.floor(Math.random() * leadSources.length)],
    leadStatus: leadStatuses[Math.floor(Math.random() * leadStatuses.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    productInterest: productInterests[Math.floor(Math.random() * productInterests.length)],
    estimatedValue: (Math.random() * 5000000 + 50000).toFixed(2),
    expectedCloseDate: new Date(Date.now() + Math.random() * 180 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    createdDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    lastFollowUp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    nextFollowUp: new Date(Date.now() + Math.random() * 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    assignedTo: salesReps[Math.floor(Math.random() * salesReps.length)],
    leadScore: Math.floor(Math.random() * 100) + 1,
    conversionProbability: Math.floor(Math.random() * 100) + 1,
    city: cities[Math.floor(Math.random() * cities.length)],
    state: 'Maharashtra',
    notes: `Lead notes for ${companyNames[Math.floor(Math.random() * companyNames.length)]}`
  }));
};