-- Seeder for reservations table
-- Insert sample reservations for testing

INSERT INTO `reservations` (`reservation_number`, `customer_name`, `customer_email`, `customer_phone`, `reservation_date`, `reservation_time`, `party_size`, `status`, `special_requests`, `table_preference`, `created_at`, `updated_at`) VALUES
('RSV-2025-001', 'Dimas Kurniawan', 'dimas.k@email.com', '08111222333', '2025-07-25', '19:00:00', 4, 'confirmed', 'Birthday celebration, need birthday cake', 'Window table', '2025-07-22 10:30:00', '2025-07-22 10:35:00'),
('RSV-2025-002', 'Rina Maharani', 'rina.maharani@email.com', '08222333444', '2025-07-23', '12:30:00', 2, 'pending', 'Vegetarian options preferred', 'Quiet corner', '2025-07-22 09:15:00', '2025-07-22 09:15:00'),
('RSV-2025-003', 'Fajar Nugroho', 'fajar.nugroho@email.com', '08333444555', '2025-07-24', '18:30:00', 6, 'confirmed', 'Business dinner, need private area', 'Private dining', '2025-07-21 16:45:00', '2025-07-21 17:00:00'),
('RSV-2025-004', 'Sari Indah', 'sari.indah@email.com', '08444555666', '2025-07-26', '20:00:00', 2, 'seated', 'Anniversary dinner', 'Romantic table', '2025-07-20 14:20:00', '2025-07-26 19:55:00'),
('RSV-2025-005', 'Bambang Sutrisno', 'bambang.s@email.com', '08555666777', '2025-07-27', '11:00:00', 8, 'pending', 'Family gathering, high chairs needed', 'Large table', '2025-07-22 08:30:00', '2025-07-22 08:30:00'),
('RSV-2025-006', 'Indira Sari', 'indira.sari@email.com', '08666777888', '2025-07-23', '15:00:00', 3, 'cancelled', 'Cancelled due to emergency', 'Any table', '2025-07-22 11:00:00', '2025-07-22 14:30:00'),
('RSV-2025-007', 'Rizki Maulana', 'rizki.maulana@email.com', '08777888999', '2025-07-28', '13:00:00', 5, 'confirmed', 'Lunch meeting, need WiFi', 'Business area', '2025-07-22 07:45:00', '2025-07-22 08:00:00'),
('RSV-2025-008', 'Dewi Lestari', 'dewi.lestari@email.com', '08888999000', '2025-07-29', '17:30:00', 2, 'pending', 'First date, romantic atmosphere', 'Cozy table', '2025-07-22 12:15:00', '2025-07-22 12:15:00'),
('RSV-2025-009', 'Agus Setiawan', 'agus.setiawan@email.com', '08999000111', '2025-07-30', '19:30:00', 10, 'confirmed', 'Wedding anniversary party', 'Party area', '2025-07-21 20:00:00', '2025-07-21 20:15:00'),
('RSV-2025-010', 'Nina Kartika', 'nina.kartika@email.com', '08000111222', '2025-07-25', '14:00:00', 4, 'completed', 'Ladies lunch', 'Garden table', '2025-07-20 13:30:00', '2025-07-25 16:00:00');
