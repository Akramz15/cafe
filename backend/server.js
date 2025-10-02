const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const port = 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Add your MySQL password if needed
  database: 'caffe',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database "caffe"');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
}

// Mock data
const menuData = {
    beverages: [
        {
            id: 1,
            name: 'Espresso',
            description: 'Rich, bold espresso with a perfect crema',
            price: 25000,
            category: 'coffee',
            image: '/images/espresso.jpg',
            popular: true
        },
        {
            id: 2,
            name: 'Cappuccino',
            description: 'Creamy cappuccino with steamed milk foam',
            price: 35000,
            category: 'coffee',
            image: '/images/cappuccino.jpg',
            popular: true
        },
        {
            id: 3,
            name: 'Latte',
            description: 'Smooth latte with silky milk and coffee art',
            price: 38000,
            category: 'coffee',
            image: '/images/latte.jpg',
            popular: false
        },
        {
            id: 4,
            name: 'Mocha',
            description: 'Chocolate coffee blend with whipped cream',
            price: 42000,
            category: 'coffee',
            image: '/images/mocha.jpg',
            popular: true
        },
        {
            id: 5,
            name: 'Green Tea Latte',
            description: 'Matcha latte with steamed milk',
            price: 40000,
            category: 'tea',
            image: '/images/green-tea-latte.jpg',
            popular: false
        },
        {
            id: 6,
            name: 'Iced Americano',
            description: 'Refreshing iced coffee with bold flavor',
            price: 30000,
            category: 'coffee',
            image: '/images/iced-americano.jpg',
            popular: true
        }
    ],
    food: [
        {
            id: 7,
            name: 'Croissant',
            description: 'Buttery, flaky pastry perfect with coffee',
            price: 25000,
            category: 'pastry',
            image: '/images/croissant.jpg',
            popular: true
        },
        {
            id: 8,
            name: 'Avocado Toast',
            description: 'Fresh avocado on sourdough bread',
            price: 45000,
            category: 'breakfast',
            image: '/images/avocado-toast.jpg',
            popular: true
        },
        {
            id: 9,
            name: 'Pancakes',
            description: 'Fluffy pancakes with maple syrup',
            price: 55000,
            category: 'breakfast',
            image: '/images/pancakes.jpg',
            popular: false
        },
        {
            id: 10,
            name: 'Caesar Salad',
            description: 'Fresh romaine lettuce with parmesan',
            price: 48000,
            category: 'salad',
            image: '/images/caesar-salad.jpg',
            popular: false
        },
        {
            id: 11,
            name: 'Grilled Sandwich',
            description: 'Toasted sandwich with premium ingredients',
            price: 52000,
            category: 'sandwich',
            image: '/images/grilled-sandwich.jpg',
            popular: true
        }
    ],
    desserts: [
        {
            id: 12,
            name: 'Tiramisu',
            description: 'Classic Italian dessert with coffee',
            price: 35000,
            category: 'dessert',
            image: '/images/tiramisu.jpg',
            popular: true
        },
        {
            id: 13,
            name: 'Cheesecake',
            description: 'Creamy New York style cheesecake',
            price: 32000,
            category: 'dessert',
            image: '/images/cheesecake.jpg',
            popular: false
        }
    ]
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: 'Cafe API',
        timestamp: new Date().toISOString()
    });
});

// Menu routes
app.get('/api/menu', (req, res) => {
    res.json({
        success: true,
        data: menuData,
        message: 'Menu retrieved successfully'
    });
});

app.get('/api/menu/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const allItems = [...menuData.beverages, ...menuData.food, ...menuData.desserts];
    const item = allItems.find(item => item.id === id);
    
    if (!item) {
        return res.status(404).json({
            success: false,
            message: 'Menu item not found'
        });
    }
    
    res.json({
        success: true,
        data: item,
        message: 'Menu item retrieved successfully'
    });
});

// Order routes
app.post('/api/orders', (req, res) => {
    const { customer_name, customer_email, customer_phone, items, total_amount, order_type, table_number, delivery_address } = req.body;
    
    // Generate order number
    const orderNumber = 'ORD-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    
    const order = {
        order_number: orderNumber,
        customer_name,
        customer_email,
        customer_phone,
        items,
        total_amount,
        order_type,
        table_number: table_number || null,
        delivery_address: delivery_address || null,
        status: 'pending',
        created_at: new Date().toISOString(),
        estimated_completion: new Date(Date.now() + 20 * 60000).toISOString()
    };
    
    res.status(201).json({
        success: true,
        data: order,
        message: 'Order placed successfully'
    });
});

app.get('/api/orders/:orderNumber', (req, res) => {
    const orderNumber = req.params.orderNumber;
    
    // Mock order data
    const order = {
        order_number: orderNumber,
        customer_name: 'John Doe',
        customer_email: 'john@example.com',
        customer_phone: '+62812345678',
        status: 'preparing',
        order_type: 'dine_in',
        table_number: 5,
        items: [
            {
                id: 1,
                name: 'Espresso',
                quantity: 2,
                price: 25000
            },
            {
                id: 7,
                name: 'Croissant',
                quantity: 1,
                price: 25000
            }
        ],
        total_amount: 75000,
        created_at: new Date(Date.now() - 10 * 60000).toISOString(),
        estimated_completion: new Date(Date.now() + 10 * 60000).toISOString()
    };
    
    res.json({
        success: true,
        data: order,
        message: 'Order retrieved successfully'
    });
});

// Reservation routes
app.get('/api/reservations', (req, res) => {
    const availableTimes = [
        '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
        '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
        '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
        '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
        '21:00'
    ];
    
    res.json({
        success: true,
        data: {
            available_times: availableTimes,
            max_party_size: 12,
            advance_booking_days: 30
        },
        message: 'Reservation info retrieved successfully'
    });
});

app.post('/api/reservations', (req, res) => {
    const { customer_name, customer_email, customer_phone, reservation_date, reservation_time, party_size, special_requests } = req.body;
    
    // Generate reservation number
    const reservationNumber = 'RES-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    
    const reservation = {
        reservation_number: reservationNumber,
        customer_name,
        customer_email,
        customer_phone,
        reservation_date,
        reservation_time,
        party_size,
        special_requests: special_requests || null,
        status: 'confirmed',
        table_assigned: Math.floor(Math.random() * 20) + 1,
        created_at: new Date().toISOString()
    };
    
    res.status(201).json({
        success: true,
        data: reservation,
        message: 'Reservation created successfully'
    });
});

app.get('/api/reservations/:reservationNumber', (req, res) => {
    const reservationNumber = req.params.reservationNumber;
    
    // Mock reservation data
    const reservation = {
        reservation_number: reservationNumber,
        customer_name: 'Jane Smith',
        customer_email: 'jane@example.com',
        customer_phone: '+62812345679',
        reservation_date: '2025-07-25',
        reservation_time: '19:00',
        party_size: 4,
        special_requests: 'Window seat if available',
        status: 'confirmed',
        table_assigned: 8,
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    };
    
    res.json({
        success: true,
        data: reservation,
        message: 'Reservation retrieved successfully'
    });
});

// Auth middleware (mock)
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token || token !== 'mock-admin-token') {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized'
        });
    }
    next();
};

// Admin Auth routes
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    
    // Mock admin login
    if (email === 'admin@cafe.com' && password === 'password') {
        res.json({
            success: true,
            data: {
                user: {
                    id: 1,
                    name: 'Admin',
                    email: 'admin@cafe.com'
                },
                token: 'mock-admin-token'
            },
            message: 'Login successful'
        });
    } else {
        res.status(401).json({
            success: false,
            message: 'Invalid credentials'
        });
    }
});

app.post('/api/auth/logout', authMiddleware, (req, res) => {
    res.json({
        success: true,
        message: 'Logout successful'
    });
});

app.get('/api/auth/user', authMiddleware, (req, res) => {
    res.json({
        success: true,
        data: {
            id: 1,
            name: 'Admin',
            email: 'admin@cafe.com'
        }
    });
});

// Admin Menu Management
app.get('/api/admin/menu', authMiddleware, (req, res) => {
    const allItems = [...menuData.beverages, ...menuData.food, ...menuData.desserts];
    const formattedItems = allItems.map(item => ({
        ...item,
        is_popular: item.popular,
        is_available: true,
        ingredients: ['Coffee', 'Milk', 'Sugar'],
        allergens: ['Dairy']
    }));
    
    res.json({
        success: true,
        data: formattedItems,
        message: 'Menu items retrieved successfully'
    });
});

app.post('/api/admin/menu', authMiddleware, (req, res) => {
    const newItem = {
        id: Date.now(),
        ...req.body,
        popular: req.body.is_popular || false
    };
    
    // Add to appropriate category
    if (req.body.category === 'coffee' || req.body.category === 'tea') {
        menuData.beverages.push(newItem);
    } else if (req.body.category === 'dessert') {
        menuData.desserts.push(newItem);
    } else {
        menuData.food.push(newItem);
    }
    
    res.status(201).json({
        success: true,
        data: newItem,
        message: 'Menu item created successfully'
    });
});

app.put('/api/admin/menu/:id', authMiddleware, (req, res) => {
    const id = parseInt(req.params.id);
    let found = false;
    
    // Find and update in all categories
    [menuData.beverages, menuData.food, menuData.desserts].forEach(category => {
        const index = category.findIndex(item => item.id === id);
        if (index !== -1) {
            category[index] = { ...category[index], ...req.body, popular: req.body.is_popular || false };
            found = true;
        }
    });
    
    if (!found) {
        return res.status(404).json({
            success: false,
            message: 'Menu item not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Menu item updated successfully'
    });
});

app.delete('/api/admin/menu/:id', authMiddleware, (req, res) => {
    const id = parseInt(req.params.id);
    let found = false;
    
    // Find and remove from all categories
    [menuData.beverages, menuData.food, menuData.desserts].forEach(category => {
        const index = category.findIndex(item => item.id === id);
        if (index !== -1) {
            category.splice(index, 1);
            found = true;
        }
    });
    
    if (!found) {
        return res.status(404).json({
            success: false,
            message: 'Menu item not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Menu item deleted successfully'
    });
});

// Admin Dashboard Stats
app.get('/api/admin/dashboard/stats', authMiddleware, (req, res) => {
    const allMenuItems = [...menuData.beverages, ...menuData.food, ...menuData.desserts];
    
    const stats = {
        total_menu_items: allMenuItems.length,
        total_orders: 45,
        total_reservations: 23,
        pending_orders: 5,
        pending_reservations: 3,
        today_orders: 12,
        today_reservations: 7,
        total_revenue: 2500000,
        popular_items: allMenuItems.filter(item => item.popular).slice(0, 5),
        recent_orders: [
            {
                id: 1,
                order_number: 'ORD-20250719-001',
                customer_name: 'John Doe',
                total_amount: 75000,
                status: 'completed',
                created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 2,
                order_number: 'ORD-20250719-002',
                customer_name: 'Jane Smith',
                total_amount: 125000,
                status: 'preparing',
                created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
            }
        ],
        recent_reservations: [
            {
                id: 1,
                reservation_number: 'RES-20250719-001',
                customer_name: 'Alice Johnson',
                party_size: 4,
                reservation_date: '2025-07-20',
                reservation_time: '19:00',
                status: 'confirmed'
            }
        ]
    };
    
    res.json({
        success: true,
        data: stats,
        message: 'Dashboard stats retrieved successfully'
    });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Cafe backend server running on http://localhost:${port}`);
  testConnection();
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  if (pool) {
    await pool.end();
  }
  process.exit(0);
});
