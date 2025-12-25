// server/routes/landmarks.js
const express = require('express');
const router = express.Router();
const Landmark = require('../models/landmark.js');

// Создать достопримечательность
router.post('/', async (req, res) => {
  try {
    const landmark = await Landmark.create(req.body);
    res.status(201).json(landmark);
  } catch (error) {
    console.error('Error creating landmark:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Получить все достопримечательности
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT l.*, c.name as city_name 
      FROM landmarks l 
      JOIN cities c ON l.city_id = c.id 
      ORDER BY c.name, l.name
    `);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching landmarks:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;