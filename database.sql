
--School Management Database Setup


-- 1. Create the database (if it doesn't already exist)
CREATE DATABASE IF NOT EXISTS school_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE school_management;

-- 2. Create the schools table
CREATE TABLE IF NOT EXISTS schools (
  id         INT           NOT NULL AUTO_INCREMENT,
  name       VARCHAR(255)  NOT NULL,
  address    VARCHAR(500)  NOT NULL,
  latitude   FLOAT(10, 6)  NOT NULL,
  longitude  FLOAT(10, 6)  NOT NULL,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
                           ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  -- Prevent duplicate schools at the exact same coordinates
  UNIQUE KEY uq_schools_lat_lng (latitude, longitude)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. (Optional) Seed a few sample rows for quick testing
INSERT IGNORE INTO schools (name, address, latitude, longitude) VALUES
  ('Delhi Public School',   'Mathura Road, New Delhi, Delhi 110003', 28.5562, 77.2410),
  ('Kendriya Vidyalaya',    'IIT Campus, Hauz Khas, New Delhi 110016', 28.5459, 77.1926),
  ('Ryan International',    'Sector 40, Gurugram, Haryana 122003', 28.4595, 77.0266),
  ('St. Columbas School',   'Ashok Place, New Delhi, Delhi 110001', 28.6347, 77.2063),
  ('The Heritage School',   'Rash Behari Connector, Kolkata 700107', 22.5100, 88.3900);

-- Verify
SELECT id, name, address, latitude, longitude FROM schools;
