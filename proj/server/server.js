const express = require('express');
const cors = require('cors');
require('dotenv').config();

const City = require('./models/сity');
const Landmark = require('./models/landmark');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', async (req, res) => {
  try {
    const stats = await City.getStatistics();
    res.json({ 
      status: 'OK', 
      message: 'Server is running with PostgreSQL',
      timestamp: new Date().toISOString(),
      database: 'PostgreSQL',
      data: stats
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'Error', 
      message: 'Database connection issue',
      error: error.message 
    });
  }
});

// Cities
app.get('/api/cities', async (req, res) => {
  try {
    const cities = await City.getAll();
    res.json(cities);
  } catch (error) {
    console.error('Error in /api/cities:', error);
    res.status(500).json({ 
      error: 'Failed to fetch cities',
      details: error.message 
    });
  }
});

app.get('/api/cities/:id', async (req, res) => {
  try {
    const city = await City.getById(req.params.id);
    if (!city) {
      return res.status(404).json({ error: 'City not found' });
    }
    res.json(city);
  } catch (error) {
    console.error(`Error in /api/cities/${req.params.id}:`, error);
    res.status(500).json({ 
      error: 'Failed to fetch city',
      details: error.message 
    });
  }
});

app.post('/api/cities', async (req, res) => {
  try {
    const city = await City.create(req.body);
    res.status(201).json(city);
  } catch (error) {
    console.error('Error in POST /api/cities:', error);
    res.status(500).json({ 
      error: 'Failed to create city',
      details: error.message 
    });
  }
});

// Landmarks
app.get('/api/landmarks', async (req, res) => {
  try {
    const landmarks = await Landmark.getAll();
    res.json(landmarks);
  } catch (error) {
    console.error('Error in /api/landmarks:', error);
    res.status(500).json({ 
      error: 'Failed to fetch landmarks',
      details: error.message 
    });
  }
});

app.get('/api/landmarks/city/:cityId', async (req, res) => {
  try {
    const landmarks = await Landmark.getByCityId(req.params.cityId);
    res.json(landmarks);
  } catch (error) {
    console.error(`Error in /api/landmarks/city/${req.params.cityId}:`, error);
    res.status(500).json({ 
      error: 'Failed to fetch landmarks',
      details: error.message 
    });
  }
});

app.get('/api/landmarks/type/:type', async (req, res) => {
  try {
    const landmarks = await Landmark.getByType(req.params.type);
    res.json(landmarks);
  } catch (error) {
    console.error(`Error in /api/landmarks/type/${req.params.type}:`, error);
    res.status(500).json({ 
      error: 'Failed to fetch landmarks by type',
      details: error.message 
    });
  }
});

// Statistics
app.get('/api/statistics', async (req, res) => {
  try {
    const stats = await City.getStatistics();
    res.json(stats);
  } catch (error) {
    console.error('Error in /api/statistics:', error);
    res.status(500).json({ 
      error: 'Failed to fetch statistics',
      details: error.message 
    });
  }
});

// Search
app.get('/api/search/cities/:term', async (req, res) => {
  try {
    const cities = await City.searchByName(req.params.term);
    res.json(cities);
  } catch (error) {
    console.error(`Error in /api/search/cities/${req.params.term}:`, error);
    res.status(500).json({ 
      error: 'Failed to search cities',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`🗄️  Database: PostgreSQL`);
  console.log(`📊 Endpoints:`);
  console.log(`   http://localhost:${PORT}/api/health`);
  console.log(`   http://localhost:${PORT}/api/cities`);
  console.log(`   http://localhost:${PORT}/api/landmarks`);
  console.log(`   http://localhost:${PORT}/api/statistics`);
});