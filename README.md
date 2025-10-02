# Cafe Fullstack Application

Modern cafe management system with Laravel backend and React frontend, including admin dashboard.

## Tech Stack

### Backend
- **Laravel 10** - PHP Framework
- **MySQL** - Database
- **Laravel Sanctum** - API Authentication
- **Composer** - Dependency Management

### Frontend
- **React 19** with TypeScript
- **Material-UI (MUI)** - UI Components
- **React Router** - Routing
- **React Hook Form** - Form Management
- **Recharts** - Data Visualization
- **Axios** - HTTP Client

## Features

### Public Features
- 🏠 **Homepage** - Modern landing page
- 📋 **Menu** - Browse cafe menu items
- 🍽️ **Order** - Place food/beverage orders
- 📅 **Reservation** - Book table reservations

### Admin Features
- 📊 **Dashboard** - Analytics and statistics
- 🍕 **Menu Management** - CRUD operations for menu items
- 📦 **Order Management** - View and manage orders
- 🎫 **Reservation Management** - Handle table reservations
- 📸 **Image Upload** - Menu item photos
- 📈 **Analytics** - Charts and reports

## Setup Instructions

### Prerequisites
- PHP 8.0 or higher
- Node.js 16+ and npm
- MySQL
- Composer
- XAMPP/WAMP (recommended for local development)

### Installation

1. **Clone and setup:**
   ```bash
   cd "d:\Project Akram\caffe"
   npm run setup:fresh
   ```

2. **Configure Database:**
   - Create MySQL database named `cafe_db`
   - Update `.env` file in `backend/` folder:
     ```env
     DB_DATABASE=cafe_db
     DB_USERNAME=your_username
     DB_PASSWORD=your_password
     ```

3. **Generate Laravel App Key:**
   ```bash
   npm run key:generate
   ```

4. **Run Migrations:**
   ```bash
   npm run migrate
   ```

### Running the Application

**Development Mode (Both servers):**
```bash
npm run dev
```

**Individual servers:**
```bash
# Frontend only (React)
npm run dev:frontend

# Backend only (Laravel)
npm run dev:backend
```

### Access URLs

- **Frontend (Public):** http://localhost:3000
- **Backend API:** http://localhost:8000/api
- **Admin Login:** http://localhost:3000/admin/login
- **Admin Dashboard:** http://localhost:3000/admin

### Default Admin Login
```
Email: admin@cafe.com
Password: password
```

## Project Structure

```
caffe/
├── backend/                 # Laravel Backend
│   ├── app/
│   │   ├── Http/Controllers/
│   │   └── Models/
│   ├── database/migrations/
│   ├── routes/api.php
│   └── .env
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   └── App.tsx
│   └── package.json
└── package.json           # Root package for scripts
```

## API Endpoints

### Public API
- `GET /api/v1/menu` - Get all menu items
- `POST /api/v1/orders` - Create new order
- `POST /api/v1/reservations` - Create reservation

### Admin API (Requires Authentication)
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/menu` - Get all menu items (admin)
- `POST /api/admin/menu` - Create menu item
- `PUT /api/admin/menu/{id}` - Update menu item
- `DELETE /api/admin/menu/{id}` - Delete menu item

## Development Notes

### Database Models
- **Menu** - Cafe menu items
- **Order** - Customer orders
- **OrderItem** - Individual order line items
- **Reservation** - Table reservations
- **User** - Admin users

### Admin Features
- Dashboard with real-time statistics
- Menu management with image upload
- Order tracking and status updates
- Reservation management
- Analytics charts

## Deployment

### Frontend (React)
```bash
npm run build:frontend
```

### Backend (Laravel)
- Configure production database
- Set `APP_ENV=production` in `.env`
- Run migrations: `php artisan migrate --force`

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

This project is licensed under the MIT License.

## 🌟 Features

### Frontend (React + TypeScript)
- **Modern Design**: Professional UI/UX with coffee shop aesthetics
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Menu**: Browse menu items by category with smooth animations
- **Reservation System**: Easy table booking with date/time selection
- **Order System**: Place orders for dine-in, takeaway, or delivery
- **Shopping Cart**: Add items and manage quantities
- **Material-UI**: Professional component library for consistent design

### Backend (Node.js API)
- **RESTful API**: Clean API endpoints for all operations
- **Menu Management**: Structured menu data with categories
- **Order Processing**: Handle customer orders with validation
- **Reservation System**: Manage table bookings
- **CORS Enabled**: Allow frontend-backend communication

## 🎨 Design System

- **Primary Color**: Coffee Brown (#8B4513)
- **Secondary Color**: Wheat (#F5DEB3)
- **Typography**: Playfair Display (headings) + Roboto (body)
- **Animations**: Framer Motion for smooth interactions
- **Layout**: Modern card-based design with hover effects

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
npm start
```
Backend will run on: http://localhost:8000

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend will run on: http://localhost:3000

## 📱 Pages

1. **Homepage** (`/`)
   - Hero section with call-to-action
   - Features showcase
   - Popular menu items
   - Café information

2. **Menu** (`/menu`)
   - Browse all menu items
   - Filter by category (Beverages, Food, Desserts)
   - Add items to cart
   - View item details

3. **Reservations** (`/reservation`)
   - Book table for specific date/time
   - Select party size
   - Add special requests
   - Confirmation system

4. **Orders** (`/order`)
   - Place orders for dine-in, takeaway, or delivery
   - Customer information form
   - Order summary and total
   - Multiple payment options

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for components
- **React Router** for navigation
- **Framer Motion** for animations
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **CORS** for cross-origin requests
- **Body Parser** for request handling

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/menu` | Get all menu items |
| GET | `/api/menu/:id` | Get specific menu item |
| POST | `/api/orders` | Create new order |
| GET | `/api/orders/:number` | Get order details |
| GET | `/api/reservations` | Get reservation info |
| POST | `/api/reservations` | Create reservation |
| GET | `/api/reservations/:number` | Get reservation details |

## 🎯 Key Features

### Menu System
- Categorized menu items (Beverages, Food, Desserts)
- High-quality placeholder images
- Price formatting in Indonesian Rupiah
- Popular item indicators
- Detailed descriptions

### Reservation System
- Date picker with future date validation
- Time slot selection
- Party size selection (1-12 people)
- Special requests field
- Confirmation with reservation number

### Order System
- Multiple order types (dine-in, takeaway, delivery)
- Shopping cart functionality
- Customer information collection
- Address collection for delivery
- Table selection for dine-in

### Design Features
- Smooth scroll animations
- Hover effects on cards
- Loading states
- Error handling
- Mobile responsive design
- Professional typography
- Consistent color scheme

## 🎨 Customization

The design system is easily customizable through the Material-UI theme in `frontend/src/App.tsx`:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: '#8B4513', // Coffee brown
    },
    secondary: {
      main: '#F5DEB3', // Wheat color
    },
  },
  typography: {
    fontFamily: '"Playfair Display", "Roboto", sans-serif',
  },
});
```

## 📝 Future Enhancements

- User authentication system
- Admin dashboard for menu management
- Real-time order tracking
- Payment gateway integration
- Email notifications
- Customer reviews and ratings
- Loyalty program
- Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ for modern coffee shops
#   c a f e  
 #   c a f e  
 # cafe
