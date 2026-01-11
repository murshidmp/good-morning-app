-- Good Morning App - PostgreSQL Schema
-- Run this after creating the database

-- Create Database (run separately if needed):
-- CREATE DATABASE good_morning_app;

-- Connect to the database first:
-- \c good_morning_app

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Verify table creation
-- SELECT * FROM users;
