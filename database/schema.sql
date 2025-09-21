-- Database schema for 좌석-예매-시스템-4f755b87
-- MySQL (InnoDB) schema

CREATE DATABASE IF NOT EXISTS seat_booking DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE seat_booking;

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  phone VARCHAR(20),
  loyalty_points INT UNSIGNED DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE venues (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255),
  city VARCHAR(100),
  capacity INT UNSIGNED,
  venue_type ENUM('cinema','theatre','sports') NOT NULL DEFAULT 'cinema'
) ENGINE=InnoDB;

CREATE TABLE events (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  venue_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(255) NOT NULL,
  event_type ENUM('movie','performance','sports') NOT NULL,
  start_time DATETIME NOT NULL,
  end_time DATETIME,
  status ENUM('scheduled','cancelled','completed') NOT NULL DEFAULT 'scheduled',
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE seats (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  venue_id BIGINT UNSIGNED NOT NULL,
  row VARCHAR(8),
  seat_number INT UNSIGNED NOT NULL,
  seat_class ENUM('standard','premium','VIP') NOT NULL DEFAULT 'standard',
  price_modifier DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  is_accessible BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_venue_seat (venue_id, row, seat_number)
) ENGINE=InnoDB;

CREATE TABLE event_seats (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  event_id BIGINT UNSIGNED NOT NULL,
  seat_id BIGINT UNSIGNED NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  is_reserved BOOLEAN DEFAULT FALSE,
  reserved_at DATETIME,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
  FOREIGN KEY (seat_id) REFERENCES seats(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_event_seat (event_id, seat_id)
) ENGINE=InnoDB;

CREATE TABLE bookings (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  event_id BIGINT UNSIGNED NOT NULL,
  status ENUM('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  total_price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
) ENGINE=InnoDB;

CREATE TABLE booking_seats (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT UNSIGNED NOT NULL,
  event_seat_id BIGINT UNSIGNED NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (event_seat_id) REFERENCES event_seats(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_booking_seat (booking_id, event_seat_id)
) ENGINE=InnoDB;

CREATE TABLE payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT UNSIGNED NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  method ENUM('credit_card','wallet','transfer') NOT NULL,
  status ENUM('paid','pending','failed') NOT NULL DEFAULT 'pending',
  transaction_id VARCHAR(100),
  paid_at DATETIME,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB;
