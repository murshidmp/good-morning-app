const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/users - Create a new user
app.post('/api/users', async (req, res) => {
    try {
        const { name, phone, email } = req.body;

        // Validation
        const errors = [];

        if (!name || name.trim() === '') {
            errors.push('Name is required');
        }

        if (!phone || phone.trim() === '') {
            errors.push('Phone number is required');
        }

        if (!email || email.trim() === '') {
            errors.push('Email is required');
        } else if (!emailRegex.test(email)) {
            errors.push('Invalid email format');
        }

        if (errors.length > 0) {
            return res.status(400).json({ error: errors.join(', ') });
        }

        // Insert into database
        const query = `
            INSERT INTO users (name, phone, email)
            VALUES ($1, $2, $3)
            RETURNING id, name, phone, email, created_at
        `;

        const result = await pool.query(query, [name.trim(), phone.trim(), email.trim()]);

        console.log('✅ User created:', result.rows[0]);

        res.status(201).json({
            message: 'Data saved successfully',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('❌ Error saving user:', error.message);
        res.status(500).json({ error: 'Failed to save data. Please try again.' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API endpoint: POST http://localhost:${PORT}/api/users`);
});
