-- Indexes for seat_booking schema (performance optimization)

CREATE INDEX idx_events_venue_start ON events (venue_id, start_time);
CREATE INDEX idx_events_status ON events (status);
CREATE INDEX idx_event_seats_event_id ON event_seats (event_id);
CREATE INDEX idx_bookings_user_event ON bookings (user_id, event_id);
CREATE INDEX idx_bookings_status ON bookings (status);
CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_seats_venue_class ON seats (venue_id, seat_class);
CREATE INDEX idx_events_start ON events (start_time);
CREATE INDEX idx_payments_booking ON payments (booking_id);
CREATE INDEX idx_booking_seats_booking ON booking_seats (booking_id);
