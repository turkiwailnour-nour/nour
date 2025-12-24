# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Application
Navigate to [http://localhost:3000](http://localhost:3000)

The application will automatically redirect you to the Supplier Management Dashboard.

## What You'll See

### Dashboard
- 3 sample suppliers already loaded
- Stats showing total and active suppliers
- Suppliers grouped by category (Wood, Fabric, Metal)
- Search and filter controls

### Sample Data
The application includes 3 pre-loaded suppliers:
1. **Premium Wood Suppliers Inc.** (Wood category)
2. **European Fabrics Ltd.** (Fabric category)
3. **Metal Masters Manufacturing** (Metal category)

## Quick Actions

### View a Supplier
1. Click "View Profile" on any supplier card
2. See all supplier details including fiscal information

### Add a New Supplier
1. Click "Add New Supplier" button (top right)
2. Fill in all required fields
3. Click "Create Supplier"

### Edit a Supplier
1. Click "Edit" on a supplier card OR
2. View supplier profile and click "Edit Supplier"
3. Update fields as needed
4. Click "Update Supplier"

### Search & Filter
- Use the search box to find suppliers by name
- Filter by category using the category dropdown
- Filter by status (Active/Inactive)
- All filters work together

### Delete a Supplier
1. Open supplier profile
2. Click "Delete Supplier" button
3. Confirm deletion in the modal

### Print a Supplier Profile
1. Open supplier profile
2. Click "Print Profile" button
3. Use browser print dialog

## File Structure Overview

```
/app
  /api/suppliers         - API endpoints
  /suppliers            - Main application pages
/components             - Reusable UI components
/lib                    - Business logic and storage
/types                  - TypeScript type definitions
/data                   - JSON data storage
```

## Data Storage

Supplier data is stored in `/data/suppliers.json`. The file is automatically created when you add your first supplier. You can also edit this file directly to add or modify suppliers.

## Production Build

To create a production build:
```bash
npm run build
npm start
```

## Support

For detailed information, see:
- **README.md** - Full documentation
- **FEATURES.md** - Complete feature list

## Common Tasks

### Reset to Sample Data
Replace `/data/suppliers.json` with the original sample data.

### Backup Data
Copy `/data/suppliers.json` to a safe location.

### Migrate to Database
Update functions in `/lib/supplierStorage.ts` to use your database instead of file system.

## Environment

- **Node.js**: 20 or higher recommended
- **npm**: 10 or higher
- **Browser**: Modern browser with ES6 support

## Need Help?

The application includes:
- Form validation with helpful error messages
- Empty state messages with guidance
- Breadcrumb navigation
- Confirmation dialogs for destructive actions

Enjoy managing your suppliers! 🎉
