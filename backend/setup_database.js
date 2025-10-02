const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');

async function setupDatabase() {
  try {
    console.log('🚀 Starting Cafe Database Setup...\n');

    // Database connection configuration
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '', // Add your MySQL root password here if needed
      database: 'caffe'
    });

    console.log('✅ Connected to MySQL database "caffe"');

    // Disable foreign key checks
    await connection.execute('SET FOREIGN_KEY_CHECKS = 0');

    // Drop tables if they exist
    console.log('🗑️  Dropping existing tables...');
    await connection.execute('DROP TABLE IF EXISTS order_items');
    await connection.execute('DROP TABLE IF EXISTS orders');
    await connection.execute('DROP TABLE IF EXISTS reservations');
    await connection.execute('DROP TABLE IF EXISTS menus');

    // Re-enable foreign key checks
    await connection.execute('SET FOREIGN_KEY_CHECKS = 1');

    console.log('📄 Creating database tables...');

    // Create menus table
    await connection.execute(`
      CREATE TABLE menus (
        id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
        name varchar(255) NOT NULL,
        description text NOT NULL,
        price decimal(10,2) NOT NULL,
        category varchar(255) NOT NULL,
        image varchar(255) DEFAULT NULL,
        is_popular tinyint(1) NOT NULL DEFAULT 0,
        is_available tinyint(1) NOT NULL DEFAULT 1,
        ingredients json DEFAULT NULL,
        allergens json DEFAULT NULL,
        created_at timestamp NULL DEFAULT NULL,
        updated_at timestamp NULL DEFAULT NULL,
        PRIMARY KEY (id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Create orders table
    await connection.execute(`
      CREATE TABLE orders (
        id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
        order_number varchar(255) NOT NULL UNIQUE,
        customer_name varchar(255) NOT NULL,
        customer_email varchar(255) NOT NULL,
        customer_phone varchar(255) NOT NULL,
        status enum('pending','confirmed','preparing','ready','completed','cancelled') NOT NULL DEFAULT 'pending',
        total_amount decimal(10,2) NOT NULL,
        payment_status enum('pending','paid','failed') NOT NULL DEFAULT 'pending',
        payment_method varchar(255) DEFAULT NULL,
        notes text DEFAULT NULL,
        order_type enum('dine_in','takeaway','delivery') NOT NULL DEFAULT 'dine_in',
        created_at timestamp NULL DEFAULT NULL,
        updated_at timestamp NULL DEFAULT NULL,
        PRIMARY KEY (id),
        UNIQUE KEY orders_order_number_unique (order_number)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Create reservations table
    await connection.execute(`
      CREATE TABLE reservations (
        id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
        reservation_number varchar(255) NOT NULL UNIQUE,
        customer_name varchar(255) NOT NULL,
        customer_email varchar(255) NOT NULL,
        customer_phone varchar(255) NOT NULL,
        reservation_date date NOT NULL,
        reservation_time time NOT NULL,
        party_size int(11) NOT NULL,
        status enum('pending','confirmed','seated','completed','cancelled') NOT NULL DEFAULT 'pending',
        special_requests text DEFAULT NULL,
        table_preference varchar(255) DEFAULT NULL,
        created_at timestamp NULL DEFAULT NULL,
        updated_at timestamp NULL DEFAULT NULL,
        PRIMARY KEY (id),
        UNIQUE KEY reservations_reservation_number_unique (reservation_number)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Create order_items table
    await connection.execute(`
      CREATE TABLE order_items (
        id bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
        order_id bigint(20) UNSIGNED NOT NULL,
        menu_id bigint(20) UNSIGNED NOT NULL,
        quantity int(11) NOT NULL,
        unit_price decimal(10,2) NOT NULL,
        total_price decimal(10,2) NOT NULL,
        notes text DEFAULT NULL,
        created_at timestamp NULL DEFAULT NULL,
        updated_at timestamp NULL DEFAULT NULL,
        PRIMARY KEY (id),
        KEY order_items_order_id_foreign (order_id),
        KEY order_items_menu_id_foreign (menu_id),
        CONSTRAINT order_items_order_id_foreign FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
        CONSTRAINT order_items_menu_id_foreign FOREIGN KEY (menu_id) REFERENCES menus (id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log('✅ Database tables created successfully!');
    console.log('📊 Inserting sample data...');

    // Insert menu data
    await connection.execute(`
      INSERT INTO menus (name, description, price, category, image, is_popular, is_available, ingredients, allergens, created_at, updated_at) VALUES
      ('Americano', 'Classic black coffee with rich, bold flavor', 25000.00, 'Beverages', 'americano.jpg', 1, 1, '["Coffee beans", "Water"]', '["Caffeine"]', NOW(), NOW()),
      ('Cappuccino', 'Espresso with steamed milk and foam', 35000.00, 'Beverages', 'cappuccino.jpg', 1, 1, '["Coffee beans", "Milk", "Water"]', '["Caffeine", "Dairy"]', NOW(), NOW()),
      ('Latte', 'Smooth espresso with steamed milk', 40000.00, 'Beverages', 'latte.jpg', 1, 1, '["Coffee beans", "Milk", "Water"]', '["Caffeine", "Dairy"]', NOW(), NOW()),
      ('Mocha', 'Rich chocolate coffee with whipped cream', 45000.00, 'Beverages', 'mocha.jpg', 0, 1, '["Coffee beans", "Chocolate", "Milk", "Whipped cream"]', '["Caffeine", "Dairy", "Chocolate"]', NOW(), NOW()),
      ('Iced Coffee', 'Refreshing cold brew coffee', 30000.00, 'Beverages', 'iced_coffee.jpg', 1, 1, '["Coffee beans", "Water", "Ice"]', '["Caffeine"]', NOW(), NOW()),
      ('Green Tea Latte', 'Matcha green tea with steamed milk', 38000.00, 'Beverages', 'green_tea_latte.jpg', 0, 1, '["Matcha powder", "Milk", "Sugar"]', '["Dairy"]', NOW(), NOW()),
      ('Croissant', 'Buttery, flaky French pastry', 20000.00, 'Pastries', 'croissant.jpg', 1, 1, '["Flour", "Butter", "Eggs", "Yeast"]', '["Gluten", "Dairy", "Eggs"]', NOW(), NOW()),
      ('Chocolate Muffin', 'Moist chocolate chip muffin', 25000.00, 'Pastries', 'chocolate_muffin.jpg', 1, 1, '["Flour", "Chocolate chips", "Eggs", "Butter", "Sugar"]', '["Gluten", "Dairy", "Eggs", "Chocolate"]', NOW(), NOW()),
      ('Avocado Toast', 'Fresh avocado on sourdough bread', 55000.00, 'Main Course', 'avocado_toast.jpg', 1, 1, '["Sourdough bread", "Avocado", "Olive oil", "Salt", "Pepper"]', '["Gluten"]', NOW(), NOW()),
      ('Club Sandwich', 'Triple-layered sandwich with chicken, bacon, and vegetables', 75000.00, 'Main Course', 'club_sandwich.jpg', 1, 1, '["Bread", "Chicken", "Bacon", "Lettuce", "Tomato", "Mayo"]', '["Gluten", "Dairy", "Eggs"]', NOW(), NOW()),
      ('Caesar Salad', 'Fresh romaine lettuce with caesar dressing and croutons', 65000.00, 'Salads', 'caesar_salad.jpg', 0, 1, '["Romaine lettuce", "Parmesan cheese", "Croutons", "Caesar dressing"]', '["Dairy", "Gluten", "Eggs"]', NOW(), NOW()),
      ('Pasta Carbonara', 'Creamy pasta with bacon and parmesan', 85000.00, 'Main Course', 'pasta_carbonara.jpg', 1, 1, '["Pasta", "Bacon", "Eggs", "Parmesan cheese", "Cream"]', '["Gluten", "Dairy", "Eggs"]', NOW(), NOW()),
      ('Cheesecake', 'Rich and creamy New York style cheesecake', 45000.00, 'Desserts', 'cheesecake.jpg', 1, 1, '["Cream cheese", "Graham crackers", "Sugar", "Eggs"]', '["Dairy", "Gluten", "Eggs"]', NOW(), NOW()),
      ('Tiramisu', 'Classic Italian coffee-flavored dessert', 50000.00, 'Desserts', 'tiramisu.jpg', 1, 1, '["Mascarpone", "Coffee", "Ladyfingers", "Cocoa"]', '["Dairy", "Gluten", "Eggs", "Caffeine"]', NOW(), NOW()),
      ('Chocolate Brownie', 'Fudgy chocolate brownie with vanilla ice cream', 40000.00, 'Desserts', 'chocolate_brownie.jpg', 0, 1, '["Chocolate", "Flour", "Butter", "Eggs", "Sugar", "Ice cream"]', '["Chocolate", "Gluten", "Dairy", "Eggs"]', NOW(), NOW()),
      ('French Fries', 'Crispy golden potato fries', 30000.00, 'Snacks', 'french_fries.jpg', 1, 1, '["Potatoes", "Salt", "Oil"]', '[]', NOW(), NOW()),
      ('Nachos', 'Tortilla chips with cheese and jalapeños', 45000.00, 'Snacks', 'nachos.jpg', 0, 1, '["Tortilla chips", "Cheese", "Jalapeños", "Sour cream"]', '["Dairy", "Gluten"]', NOW(), NOW()),
      ('Chicken Wings', 'Spicy buffalo chicken wings', 60000.00, 'Snacks', 'chicken_wings.jpg', 1, 1, '["Chicken wings", "Buffalo sauce", "Celery"]', '["Dairy"]', NOW(), NOW())
    `);

    // Insert order data
    await connection.execute(`
      INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, status, total_amount, payment_status, payment_method, notes, order_type, created_at, updated_at) VALUES
      ('ORD-2025-001', 'Ahmad Rizki', 'ahmad.rizki@email.com', '08123456789', 'completed', 115000.00, 'paid', 'cash', 'Extra hot coffee please', 'dine_in', '2025-07-20 09:30:00', '2025-07-20 10:15:00'),
      ('ORD-2025-002', 'Siti Nurhaliza', 'siti.nur@email.com', '08234567890', 'preparing', 85000.00, 'paid', 'card', NULL, 'takeaway', '2025-07-21 14:20:00', '2025-07-21 14:25:00'),
      ('ORD-2025-003', 'Budi Santoso', 'budi.santoso@email.com', '08345678901', 'ready', 195000.00, 'paid', 'e-wallet', 'No onions please', 'delivery', '2025-07-21 18:45:00', '2025-07-21 19:10:00'),
      ('ORD-2025-004', 'Maya Sari', 'maya.sari@email.com', '08456789012', 'confirmed', 105000.00, 'pending', NULL, 'Table for 2', 'dine_in', '2025-07-22 11:15:00', '2025-07-22 11:15:00'),
      ('ORD-2025-005', 'Eko Prasetyo', 'eko.prasetyo@email.com', '08567890123', 'pending', 150000.00, 'pending', NULL, 'Birthday celebration', 'dine_in', '2025-07-22 16:30:00', '2025-07-22 16:30:00'),
      ('ORD-2025-006', 'Linda Wijaya', 'linda.wijaya@email.com', '08678901234', 'cancelled', 95000.00, 'failed', 'card', 'Customer cancelled', 'takeaway', '2025-07-22 12:00:00', '2025-07-22 12:30:00')
    `);

    // Insert reservation data
    await connection.execute(`
      INSERT INTO reservations (reservation_number, customer_name, customer_email, customer_phone, reservation_date, reservation_time, party_size, status, special_requests, table_preference, created_at, updated_at) VALUES
      ('RSV-2025-001', 'Dimas Kurniawan', 'dimas.k@email.com', '08111222333', '2025-07-25', '19:00:00', 4, 'confirmed', 'Birthday celebration, need birthday cake', 'Window table', '2025-07-22 10:30:00', '2025-07-22 10:35:00'),
      ('RSV-2025-002', 'Rina Maharani', 'rina.maharani@email.com', '08222333444', '2025-07-23', '12:30:00', 2, 'pending', 'Vegetarian options preferred', 'Quiet corner', '2025-07-22 09:15:00', '2025-07-22 09:15:00'),
      ('RSV-2025-003', 'Fajar Nugroho', 'fajar.nugroho@email.com', '08333444555', '2025-07-24', '18:30:00', 6, 'confirmed', 'Business dinner, need private area', 'Private dining', '2025-07-21 16:45:00', '2025-07-21 17:00:00'),
      ('RSV-2025-004', 'Sari Indah', 'sari.indah@email.com', '08444555666', '2025-07-26', '20:00:00', 2, 'seated', 'Anniversary dinner', 'Romantic table', '2025-07-20 14:20:00', '2025-07-26 19:55:00'),
      ('RSV-2025-005', 'Bambang Sutrisno', 'bambang.s@email.com', '08555666777', '2025-07-27', '11:00:00', 8, 'pending', 'Family gathering, high chairs needed', 'Large table', '2025-07-22 08:30:00', '2025-07-22 08:30:00'),
      ('RSV-2025-006', 'Indira Sari', 'indira.sari@email.com', '08666777888', '2025-07-23', '15:00:00', 3, 'cancelled', 'Cancelled due to emergency', 'Any table', '2025-07-22 11:00:00', '2025-07-22 14:30:00'),
      ('RSV-2025-007', 'Rizki Maulana', 'rizki.maulana@email.com', '08777888999', '2025-07-28', '13:00:00', 5, 'confirmed', 'Lunch meeting, need WiFi', 'Business area', '2025-07-22 07:45:00', '2025-07-22 08:00:00'),
      ('RSV-2025-008', 'Dewi Lestari', 'dewi.lestari@email.com', '08888999000', '2025-07-29', '17:30:00', 2, 'pending', 'First date, romantic atmosphere', 'Cozy table', '2025-07-22 12:15:00', '2025-07-22 12:15:00'),
      ('RSV-2025-009', 'Agus Setiawan', 'agus.setiawan@email.com', '08999000111', '2025-07-30', '19:30:00', 10, 'confirmed', 'Wedding anniversary party', 'Party area', '2025-07-21 20:00:00', '2025-07-21 20:15:00'),
      ('RSV-2025-010', 'Nina Kartika', 'nina.kartika@email.com', '08000111222', '2025-07-25', '14:00:00', 4, 'completed', 'Ladies lunch', 'Garden table', '2025-07-20 13:30:00', '2025-07-25 16:00:00')
    `);

    // Insert order items data
    await connection.execute(`
      INSERT INTO order_items (order_id, menu_id, quantity, unit_price, total_price, notes, created_at, updated_at) VALUES
      (1, 1, 2, 25000.00, 50000.00, 'Extra hot', '2025-07-20 09:30:00', '2025-07-20 09:30:00'),
      (1, 7, 1, 20000.00, 20000.00, NULL, '2025-07-20 09:30:00', '2025-07-20 09:30:00'),
      (1, 13, 1, 45000.00, 45000.00, NULL, '2025-07-20 09:30:00', '2025-07-20 09:30:00'),
      (2, 3, 1, 40000.00, 40000.00, NULL, '2025-07-21 14:20:00', '2025-07-21 14:20:00'),
      (2, 8, 1, 25000.00, 25000.00, NULL, '2025-07-21 14:20:00', '2025-07-21 14:20:00'),
      (2, 7, 1, 20000.00, 20000.00, NULL, '2025-07-21 14:20:00', '2025-07-21 14:20:00'),
      (3, 10, 1, 75000.00, 75000.00, 'No onions', '2025-07-21 18:45:00', '2025-07-21 18:45:00'),
      (3, 12, 1, 85000.00, 85000.00, NULL, '2025-07-21 18:45:00', '2025-07-21 18:45:00'),
      (3, 2, 1, 35000.00, 35000.00, NULL, '2025-07-21 18:45:00', '2025-07-21 18:45:00'),
      (4, 9, 1, 55000.00, 55000.00, NULL, '2025-07-22 11:15:00', '2025-07-22 11:15:00'),
      (4, 5, 1, 30000.00, 30000.00, NULL, '2025-07-22 11:15:00', '2025-07-22 11:15:00'),
      (4, 7, 1, 20000.00, 20000.00, NULL, '2025-07-22 11:15:00', '2025-07-22 11:15:00'),
      (5, 14, 1, 50000.00, 50000.00, NULL, '2025-07-22 16:30:00', '2025-07-22 16:30:00'),
      (5, 13, 1, 45000.00, 45000.00, NULL, '2025-07-22 16:30:00', '2025-07-22 16:30:00'),
      (5, 2, 1, 35000.00, 35000.00, NULL, '2025-07-22 16:30:00', '2025-07-22 16:30:00'),
      (5, 7, 1, 20000.00, 20000.00, NULL, '2025-07-22 16:30:00', '2025-07-22 16:30:00'),
      (6, 11, 1, 65000.00, 65000.00, NULL, '2025-07-22 12:00:00', '2025-07-22 12:00:00'),
      (6, 16, 1, 30000.00, 30000.00, NULL, '2025-07-22 12:00:00', '2025-07-22 12:00:00')
    `);

    console.log('✅ Sample data inserted successfully!');

    // Verify the setup by counting records
    const [menuCount] = await connection.execute('SELECT COUNT(*) as count FROM menus');
    const [orderCount] = await connection.execute('SELECT COUNT(*) as count FROM orders');
    const [reservationCount] = await connection.execute('SELECT COUNT(*) as count FROM reservations');
    const [orderItemCount] = await connection.execute('SELECT COUNT(*) as count FROM order_items');

    console.log('\n📊 Database Setup Summary:');
    console.log(`   - Menu items: ${menuCount[0].count}`);
    console.log(`   - Orders: ${orderCount[0].count}`);
    console.log(`   - Order items: ${orderItemCount[0].count}`);
    console.log(`   - Reservations: ${reservationCount[0].count}`);

    await connection.end();
    console.log('\n🎉 Database setup completed successfully!');
    console.log('   You can now start your backend server with: npm start');

  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    
    if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('\n💡 Please create the "caffe" database first:');
      console.log('   1. Open MySQL command line or phpMyAdmin');
      console.log('   2. Run: CREATE DATABASE caffe;');
      console.log('   3. Then run this script again');
    }
    
    process.exit(1);
  }
}

// Run the setup
setupDatabase();
