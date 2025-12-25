// server/routes/cities.js
const express = require('express');
const router = express.Router();
const City = require('../models/city.js');

// GET /api/cities - получить все города
router.get('/', async (req, res) => {
  try {
    console.log('📥 GET /api/cities');
    const cities = await City.getAll();
    console.log(`✅ Возвращаем ${cities.length} городов`);
    res.json(cities);
  } catch (error) {
    console.error('❌ Ошибка в GET /api/cities:', error);
    res.status(500).json({ 
      error: 'Ошибка сервера при получении городов',
      details: error.message 
    });
  }
});

// GET /api/cities/:id - получить город по ID
router.get('/:id', async (req, res) => {
  try {
    const cityId = parseInt(req.params.id);
    console.log(`📥 GET /api/cities/${cityId}`);
    
    const city = await City.getById(cityId);
    
    if (!city) {
      return res.status(404).json({ error: 'Город не найден' });
    }

    console.log(`✅ Город найден: ${city.name}`);
    res.json(city);
  } catch (error) {
    console.error(`❌ Ошибка в GET /api/cities/${req.params.id}:`, error);
    res.status(500).json({ 
      error: 'Ошибка сервера при получении города',
      details: error.message 
    });
  }
});

// POST /api/cities - создать новый город
router.post('/', async (req, res) => {
  try {
    console.log('📥 POST /api/cities', req.body);
    const city = await City.create(req.body);
    console.log(`✅ Город создан: ${city.name}`);
    res.status(201).json(city);
  } catch (error) {
    console.error('❌ Ошибка в POST /api/cities:', error);
    res.status(500).json({ 
      error: 'Ошибка сервера при создании города',
      details: error.message 
    });
  }
});

// PUT /api/cities/:id - обновить город
router.put('/:id', async (req, res) => {
  try {
    const cityId = parseInt(req.params.id);
    console.log(`📥 PUT /api/cities/${cityId}`, req.body);
    
    const city = await City.update(cityId, req.body);
    
    if (!city) {
      return res.status(404).json({ error: 'Город не найден' });
    }

    console.log(`✅ Город обновлен: ${city.name}`);
    res.json(city);
  } catch (error) {
    console.error(`❌ Ошибка в PUT /api/cities/${req.params.id}:`, error);
    res.status(500).json({ 
      error: 'Ошибка сервера при обновлении города',
      details: error.message 
    });
  }
});

// DELETE /api/cities/:id - удалить город
router.delete('/:id', async (req, res) => {
  try {
    const cityId = parseInt(req.params.id);
    console.log(`📥 DELETE /api/cities/${cityId}`);
    
    const city = await City.delete(cityId);
    
    if (!city) {
      return res.status(404).json({ error: 'Город не найден' });
    }

    console.log(`✅ Город удален: ${city.name}`);
    res.json({ message: 'Город успешно удален', city });
  } catch (error) {
    console.error(`❌ Ошибка в DELETE /api/cities/${req.params.id}:`, error);
    res.status(500).json({ 
      error: 'Ошибка сервера при удалении города',
      details: error.message 
    });
  }
});

// GET /api/cities/search/:term - поиск городов
router.get('/search/:term', async (req, res) => {
  try {
    const searchTerm = req.params.term;
    console.log(`📥 GET /api/cities/search/${searchTerm}`);
    
    const cities = await City.searchByName(searchTerm);
    console.log(`✅ Найдено ${cities.length} городов по запросу "${searchTerm}"`);
    res.json(cities);
  } catch (error) {
    console.error(`❌ Ошибка в GET /api/cities/search/${req.params.term}:`, error);
    res.status(500).json({ 
      error: 'Ошибка сервера при поиске городов',
      details: error.message 
    });
  }
});

module.exports = router;