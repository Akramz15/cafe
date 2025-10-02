-- Seeder for orders table
-- Insert sample orders for testing

INSERT INTO `orders` (`order_number`, `customer_name`, `customer_email`, `customer_phone`, `status`, `total_amount`, `payment_status`, `payment_method`, `notes`, `order_type`, `created_at`, `updated_at`) VALUES
('ORD-2025-001', 'Ahmad Rizki', 'ahmad.rizki@email.com', '08123456789', 'completed', 120000.00, 'paid', 'cash', 'Extra hot coffee please', 'dine_in', '2025-07-20 09:30:00', '2025-07-20 10:15:00'),
('ORD-2025-002', 'Siti Nurhaliza', 'siti.nur@email.com', '08234567890', 'preparing', 85000.00, 'paid', 'card', NULL, 'takeaway', '2025-07-21 14:20:00', '2025-07-21 14:25:00'),
('ORD-2025-003', 'Budi Santoso', 'budi.santoso@email.com', '08345678901', 'ready', 200000.00, 'paid', 'e-wallet', 'No onions please', 'delivery', '2025-07-21 18:45:00', '2025-07-21 19:10:00'),
('ORD-2025-004', 'Maya Sari', 'maya.sari@email.com', '08456789012', 'confirmed', 95000.00, 'pending', NULL, 'Table for 2', 'dine_in', '2025-07-22 11:15:00', '2025-07-22 11:15:00'),
('ORD-2025-005', 'Eko Prasetyo', 'eko.prasetyo@email.com', '08567890123', 'pending', 150000.00, 'pending', NULL, 'Birthday celebration', 'dine_in', '2025-07-22 16:30:00', '2025-07-22 16:30:00'),
('ORD-2025-006', 'Linda Wijaya', 'linda.wijaya@email.com', '08678901234', 'cancelled', 75000.00, 'failed', 'card', 'Customer cancelled', 'takeaway', '2025-07-22 12:00:00', '2025-07-22 12:30:00');
