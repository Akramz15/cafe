# Database Setup Guide for Cafe Management System

## Overview
This guide will help you set up the MySQL database for the Cafe Management System, including creating all necessary tables and populating them with sample data.

## Prerequisites
- MySQL Server installed and running
- Database named `caffe` created in MySQL
- Node.js installed (for the automated setup script)

## Database Structure
The system uses the following tables:
- **menus** - Menu items with categories, prices, and ingredients
- **orders** - Customer orders with status tracking
- **order_items** - Individual items within each order
- **reservations** - Table reservations with customer details

## Setup Options

### Option 1: Automated Setup (Recommended)
Run the Node.js setup script:
```bash
cd backend
node setup_database.js
```

### Option 2: Batch File (Windows)
Double-click the `setup_database.bat` file in the project root.

### Option 3: Manual MySQL Import
```bash
mysql -u root -p caffe < backend/database/complete_setup.sql
```

## Sample Data Included

### Menus (18 items)
- **Beverages**: Americano, Cappuccino, Latte, Mocha, Iced Coffee, Green Tea Latte
- **Main Course**: Avocado Toast, Club Sandwich, Pasta Carbonara
- **Pastries**: Croissant, Chocolate Muffin
- **Salads**: Caesar Salad
- **Desserts**: Cheesecake, Tiramisu, Chocolate Brownie
- **Snacks**: French Fries, Nachos, Chicken Wings

### Orders (6 sample orders)
- Various order statuses: pending, confirmed, preparing, ready, completed, cancelled
- Different payment methods: cash, card, e-wallet
- Multiple order types: dine_in, takeaway, delivery

### Reservations (10 sample reservations)
- Different party sizes and time slots
- Various statuses: pending, confirmed, seated, completed, cancelled
- Special requests and table preferences

## Verification
After setup, you can verify the installation by checking:
```sql
USE caffe;
SELECT COUNT(*) FROM menus; -- Should return 18
SELECT COUNT(*) FROM orders; -- Should return 6
SELECT COUNT(*) FROM reservations; -- Should return 10
```

## Troubleshooting

### Database Connection Issues
1. Ensure MySQL server is running
2. Check if database "caffe" exists: `CREATE DATABASE caffe;`
3. Verify MySQL credentials in setup script

### Permission Issues
1. Ensure MySQL user has CREATE, INSERT, and SELECT permissions
2. Check if foreign key constraints are enabled

### Data Loading Issues
1. Clear existing data with: `DROP DATABASE caffe; CREATE DATABASE caffe;`
2. Re-run the setup script

## Next Steps
After successful database setup:
1. Start the backend server: `npm start`
2. Start the frontend: `npm start` (in frontend directory)
3. Access the admin panel to manage data
4. Test CRUD operations through the web interface

## File Structure
```
backend/
├── database/
│   ├── complete_setup.sql      # Complete setup script
│   ├── create_tables.sql       # Table creation only
│   └── seeders/
│       ├── MenuSeeder.sql      # Menu sample data
│       ├── OrderSeeder.sql     # Order sample data
│       ├── OrderItemSeeder.sql # Order items data
│       └── ReservationSeeder.sql # Reservation data
├── setup_database.js           # Node.js setup script
└── package.json
```
