const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Food Delivery Backend is Running!');
});

app.get('/api/test', (req, res) => {
    res.json({
        message: 'Backend API is Working Successfully!'
    });
});

// MySQL Connection Test
app.get('/api/db-test', (req, res) => {
    db.query('SELECT 1 AS result', (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: 'MySQL Database Connected Successfully!',
            result
        });
    });
});

// Place Customer Order API
app.post('/api/orders', (req, res) => {

    const { customer_name, phone, address, total_amount } = req.body;

    if (!customer_name || !phone || !address || total_amount == null) {
        return res.status(400).json({
            message: 'Please provide all order details'
        });
    }

    const sql = `
        INSERT INTO orders
        (customer_name, phone, address, total_amount)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [customer_name, phone, address, total_amount],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: 'Order failed',
                    error: err.message
                });
            }

            res.status(201).json({
                message: 'Order placed successfully!',
                order_id: result.insertId
            });
        }
    );
});



const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});