-- Sample data for 좌석-예매-시스템-4f755b87

-- Users
INSERT INTO users (email, password_hash, name, phone) VALUES
('alice@example.com','hash1','Alice','010-1111-1111'),
('bob@example.com','hash2','Bob','010-2222-2222');

-- Venues
INSERT INTO venues (name, address, city, capacity, venue_type) VALUES
('City Center Cinema','123 Main St','Seoul',300,'cinema'),
('Grand Arena','456 Elm St','Seoul',2000,'sports');

-- Seats for Venue 1
INSERT INTO seats (venue_id, row, seat_number, seat_class, price_modifier, is_accessible) VALUES
(1,'A',1,'standard',0.00,FALSE),
(1,'A',2,'standard',0.00,FALSE),
(1,'A',3,'standard',0.00,FALSE),
(1,'B',1,'premium',8.00,FALSE),
(1,'B',2,'premium',8.00,FALSE),
(1,'B',3,'premium',8.00,FALSE);

-- Events
INSERT INTO events (venue_id, title, event_type, start_time, end_time, status) VALUES
(1,'Interstellar Night','movie','2025-10-01 19:00:00','2025-10-01 21:30:00','scheduled');

-- Event seats (pricing for the event)
INSERT INTO event_seats (event_id, seat_id, price) VALUES
(1,1,12.00),(1,2,12.00),(1,3,12.00),(1,4,20.00),(1,5,20.00),(1,6,20.00);

-- Bookings
INSERT INTO bookings (user_id, event_id, status, total_price) VALUES
(1,1,'pending',24.00);

-- Booking seats
INSERT INTO booking_seats (booking_id, event_seat_id, price) VALUES
(1,1,12.00),(1,2,12.00);

-- Payments
INSERT INTO payments (booking_id, amount, method, status, transaction_id, paid_at) VALUES
(1,24.00,'credit_card','paid','txn_abc123','2025-10-01 19:05:00');
