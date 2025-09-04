# GpRetail - Textile Billing Solution

A comprehensive textile billing solution built with React.js, Material UI, and Vite.

## Features

- **10 Core Modules**: Dashboards, Warehouse, CRM, Sales, Finance, Store, HR, Analytical, Master, and Settings
- **Modern UI**: Built with Material UI components and clean design
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices
- **Professional Dashboard**: Real-time data visualization and analytics
- **Advanced CRM**: Complete customer relationship management system
- **Sales Management**: Comprehensive sales process management
- **Warehouse Management**: Full inventory and warehouse operations
- **Finance Management**: Complete financial operations and reporting

## Technology Stack

- **React 18.3+** - Latest React with hooks and modern features
- **Vite 6.0+** - Fast build tool and development server
- **Material UI 6.1+** - Modern React UI framework
- **Material Icons** - Complete icon set
- **Recharts** - Charts and data visualization
- **Pure JavaScript** - No TypeScript dependencies

## Prerequisites

- Node.js 18+ 
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd gpretail-textile-billing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The application will automatically open in your browser at `http://localhost:3000`

4. **Build for production** (optional)
   ```bash
   npm run build
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
├── App.js                 # Main application component
├── main.js               # Application entry point
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── components/           # React components
│   ├── CRMManagement.jsx
│   ├── SalesManagement.jsx
│   ├── WarehouseManagement.jsx
│   ├── FinanceManagement.jsx
│   └── ...
├── components/crm/       # CRM specific components
├── components/sales/     # Sales specific components
├── components/warehouse/ # Warehouse specific components
└── components/ui/        # Reusable UI components
```

## Key Features

### Dashboard
- Real-time business metrics
- Interactive charts and graphs
- Quick action buttons
- Recent activity feeds

### CRM Management
- Customer database management
- Lead tracking and conversion
- Sales pipeline visualization
- Contact history and communication logs

### Sales Management
- Order management and processing
- Quotation generation
- Invoice management
- POS sales integration

### Warehouse Management
- Inventory tracking and management
- Goods receipt and dispatch
- Stock transfers and audits
- Barcode integration

### Finance Management
- Accounts receivable/payable
- Financial reporting
- Payment processing
- Tax management

## Customization

The application uses Material UI's theming system for easy customization:

- **Colors**: Primary blue (#42a5f5) with light gray backgrounds
- **Typography**: Inter font family for modern appearance
- **Layout**: Responsive sidebar with hover-to-expand functionality
- **Components**: All styled with inline CSS using Material UI's sx prop

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- **Fast Development**: Vite provides instant hot module replacement
- **Optimized Build**: Tree-shaking and code splitting included
- **Small Bundle Size**: Only Material UI components used in the app are included
- **Modern JavaScript**: Latest ES6+ features supported

## Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your web server

## Support

For support and questions, please contact the development team.

## License

This project is proprietary software for GPRetail company.