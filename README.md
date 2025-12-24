# Supplier Management Dashboard

A comprehensive standalone supplier management system for furniture companies, built with Next.js 16, React 19, and TypeScript.

## Features

### Complete Supplier Management
- **Dashboard**: View all suppliers grouped by furniture category
- **Detailed Profiles**: Professional layout displaying all supplier information
- **Add/Edit/Delete**: Full CRUD operations for supplier management
- **Search & Filter**: Search by name and filter by category and status
- **Print-Friendly**: Supplier profiles optimized for printing

### Data Model
Each supplier includes:
- **Basic Information**: Company name, category, status, timestamps
- **Contact Information**: Phone numbers, emails, website, physical address, contact person
- **Fiscal Information**: Tax ID, registration numbers, banking details, payment terms
- **Additional Information**: Certifications, contract dates, notes

### Furniture Categories
- Wood
- Fabric
- Hardware
- Metal
- Glass
- Upholstery
- Leather
- Foam
- Paint
- Adhesives

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Data Storage**: JSON file-based storage (ready for database migration)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
/app
  /api
    /suppliers          # API routes for supplier CRUD
  /suppliers            # Main supplier pages
    /[id]              # Supplier detail and edit pages
    /new               # Create new supplier page
/components            # React components
  SupplierCard.tsx     # Supplier card component
  SupplierProfile.tsx  # Detailed supplier profile
  SupplierForm.tsx     # Add/Edit supplier form
  CategorySection.tsx  # Category grouping component
/lib
  supplierStorage.ts   # Data storage layer
/types
  supplier.ts          # TypeScript type definitions
/data
  suppliers.json       # JSON data storage
```

## Routes

- `/` - Redirects to suppliers dashboard
- `/suppliers` - Main dashboard with all suppliers grouped by category
- `/suppliers/new` - Create new supplier form
- `/suppliers/[id]` - View supplier profile
- `/suppliers/[id]/edit` - Edit supplier form

## API Endpoints

- `GET /api/suppliers` - Get all suppliers (supports query params: search, category, status)
- `POST /api/suppliers` - Create new supplier
- `GET /api/suppliers/[id]` - Get supplier by ID
- `PUT /api/suppliers/[id]` - Update supplier
- `DELETE /api/suppliers/[id]` - Delete supplier

## Features Implemented

✅ Complete supplier data model with all required fields  
✅ Dashboard with suppliers grouped by furniture category  
✅ Professional supplier profile pages  
✅ Comprehensive add/edit supplier forms  
✅ Search and filter functionality  
✅ Active/inactive status management  
✅ Responsive design (mobile, tablet, desktop)  
✅ Print-friendly supplier profiles  
✅ Breadcrumb navigation  
✅ Form validation  
✅ Error handling and user feedback  
✅ TypeScript type safety  
✅ Clean, professional B2B design  

## Data Storage

Currently uses JSON file storage for simplicity. The storage layer is abstracted in `/lib/supplierStorage.ts`, making it easy to migrate to a database (PostgreSQL, MongoDB, etc.) in the future by simply updating the storage functions.

## Sample Data

The project includes sample supplier data in `/data/suppliers.json` to help you get started and test the application.

## Design

The application features a professional, clean design suitable for B2B business use:
- Modern card-based layout
- Clear typography and spacing
- Consistent blue color scheme
- Secure-looking fiscal information presentation
- Responsive grid layouts
- Intuitive navigation and breadcrumbs

## License

MIT
