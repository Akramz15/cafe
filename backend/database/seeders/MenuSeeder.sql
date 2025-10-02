-- Seeder for menus table
-- Insert sample menu items for the cafe

INSERT INTO `menus` (`name`, `description`, `price`, `category`, `image`, `is_popular`, `is_available`, `ingredients`, `allergens`, `created_at`, `updated_at`) VALUES
-- Coffee & Beverages
('Americano', 'Classic black coffee with rich, bold flavor', 25000.00, 'Beverages', 'americano.jpg', 1, 1, '["Coffee beans", "Water"]', '["Caffeine"]', NOW(), NOW()),
('Cappuccino', 'Espresso with steamed milk and foam', 35000.00, 'Beverages', 'cappuccino.jpg', 1, 1, '["Coffee beans", "Milk", "Water"]', '["Caffeine", "Dairy"]', NOW(), NOW()),
('Latte', 'Smooth espresso with steamed milk', 40000.00, 'Beverages', 'latte.jpg', 1, 1, '["Coffee beans", "Milk", "Water"]', '["Caffeine", "Dairy"]', NOW(), NOW()),
('Mocha', 'Rich chocolate coffee with whipped cream', 45000.00, 'Beverages', 'mocha.jpg', 0, 1, '["Coffee beans", "Chocolate", "Milk", "Whipped cream"]', '["Caffeine", "Dairy", "Chocolate"]', NOW(), NOW()),
('Iced Coffee', 'Refreshing cold brew coffee', 30000.00, 'Beverages', 'iced_coffee.jpg', 1, 1, '["Coffee beans", "Water", "Ice"]', '["Caffeine"]', NOW(), NOW()),
('Green Tea Latte', 'Matcha green tea with steamed milk', 38000.00, 'Beverages', 'green_tea_latte.jpg', 0, 1, '["Matcha powder", "Milk", "Sugar"]', '["Dairy"]', NOW(), NOW()),

-- Food Items
('Croissant', 'Buttery, flaky French pastry', 20000.00, 'Pastries', 'croissant.jpg', 1, 1, '["Flour", "Butter", "Eggs", "Yeast"]', '["Gluten", "Dairy", "Eggs"]', NOW(), NOW()),
('Chocolate Muffin', 'Moist chocolate chip muffin', 25000.00, 'Pastries', 'chocolate_muffin.jpg', 1, 1, '["Flour", "Chocolate chips", "Eggs", "Butter", "Sugar"]', '["Gluten", "Dairy", "Eggs", "Chocolate"]', NOW(), NOW()),
('Avocado Toast', 'Fresh avocado on sourdough bread', 55000.00, 'Main Course', 'avocado_toast.jpg', 1, 1, '["Sourdough bread", "Avocado", "Olive oil", "Salt", "Pepper"]', '["Gluten"]', NOW(), NOW()),
('Club Sandwich', 'Triple-layered sandwich with chicken, bacon, and vegetables', 75000.00, 'Main Course', 'club_sandwich.jpg', 1, 1, '["Bread", "Chicken", "Bacon", "Lettuce", "Tomato", "Mayo"]', '["Gluten", "Dairy", "Eggs"]', NOW(), NOW()),
('Caesar Salad', 'Fresh romaine lettuce with caesar dressing and croutons', 65000.00, 'Salads', 'caesar_salad.jpg', 0, 1, '["Romaine lettuce", "Parmesan cheese", "Croutons", "Caesar dressing"]', '["Dairy", "Gluten", "Eggs"]', NOW(), NOW()),
('Pasta Carbonara', 'Creamy pasta with bacon and parmesan', 85000.00, 'Main Course', 'pasta_carbonara.jpg', 1, 1, '["Pasta", "Bacon", "Eggs", "Parmesan cheese", "Cream"]', '["Gluten", "Dairy", "Eggs"]', NOW(), NOW()),

-- Desserts
('Cheesecake', 'Rich and creamy New York style cheesecake', 45000.00, 'Desserts', 'cheesecake.jpg', 1, 1, '["Cream cheese", "Graham crackers", "Sugar", "Eggs"]', '["Dairy", "Gluten", "Eggs"]', NOW(), NOW()),
('Tiramisu', 'Classic Italian coffee-flavored dessert', 50000.00, 'Desserts', 'tiramisu.jpg', 1, 1, '["Mascarpone", "Coffee", "Ladyfingers", "Cocoa"]', '["Dairy", "Gluten", "Eggs", "Caffeine"]', NOW(), NOW()),
('Chocolate Brownie', 'Fudgy chocolate brownie with vanilla ice cream', 40000.00, 'Desserts', 'chocolate_brownie.jpg', 0, 1, '["Chocolate", "Flour", "Butter", "Eggs", "Sugar", "Ice cream"]', '["Chocolate", "Gluten", "Dairy", "Eggs"]', NOW(), NOW()),

-- Snacks
('French Fries', 'Crispy golden potato fries', 30000.00, 'Snacks', 'french_fries.jpg', 1, 1, '["Potatoes", "Salt", "Oil"]', '[]', NOW(), NOW()),
('Nachos', 'Tortilla chips with cheese and jalapeños', 45000.00, 'Snacks', 'nachos.jpg', 0, 1, '["Tortilla chips", "Cheese", "Jalapeños", "Sour cream"]', '["Dairy", "Gluten"]', NOW(), NOW()),
('Chicken Wings', 'Spicy buffalo chicken wings', 60000.00, 'Snacks', 'chicken_wings.jpg', 1, 1, '["Chicken wings", "Buffalo sauce", "Celery"]', '["Dairy"]', NOW(), NOW());
