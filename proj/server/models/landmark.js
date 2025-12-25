// server/models/Landmark.js
const pool = require('../config/database');

class Landmark {
  // Получить все достопримечательности
  static async getAll() {
    try {
      const result = await pool.query(`
        SELECT 
          l.*,
          c.name as city_name
        FROM landmarks l
        JOIN cities c ON l.city_id = c.id
        ORDER BY c.name, l.name
      `);
      return result.rows;
    } catch (error) {
      console.error('Error in Landmark.getAll:', error);
      throw error;
    }
  }

  // Получить достопримечательность по ID
  static async getById(id) {
    try {
      const result = await pool.query(`
        SELECT 
          l.*,
          c.name as city_name
        FROM landmarks l
        JOIN cities c ON l.city_id = c.id
        WHERE l.id = $1
      `, [id]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error in Landmark.getById:', error);
      throw error;
    }
  }

  // Получить достопримечательности по ID города
  static async getByCityId(cityId) {
    try {
      const result = await pool.query(`
        SELECT * FROM landmarks 
        WHERE city_id = $1 
        ORDER BY name
      `, [cityId]);
      
      return result.rows;
    } catch (error) {
      console.error('Error in Landmark.getByCityId:', error);
      throw error;
    }
  }

  // Создать достопримечательность
  static async create(landmarkData) {
    try {
      const { city_id, name, latitude, longitude, type, description } = landmarkData;
      const result = await pool.query(`
        INSERT INTO landmarks (city_id, name, latitude, longitude, type, description)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `, [city_id, name, latitude, longitude, type, description]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error in Landmark.create:', error);
      throw error;
    }
  }

  // Обновить достопримечательность
  static async update(id, landmarkData) {
    try {
      const { name, latitude, longitude, type, description } = landmarkData;
      const result = await pool.query(`
        UPDATE landmarks 
        SET name = $1, latitude = $2, longitude = $3, type = $4, description = $5
        WHERE id = $6
        RETURNING *
      `, [name, latitude, longitude, type, description, id]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error in Landmark.update:', error);
      throw error;
    }
  }

  // Удалить достопримечательность
  static async delete(id) {
    try {
      const result = await pool.query('DELETE FROM landmarks WHERE id = $1 RETURNING *', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error in Landmark.delete:', error);
      throw error;
    }
  }

  // Поиск достопримечательностей по названию
  static async searchByName(searchTerm) {
    try {
      const result = await pool.query(`
        SELECT 
          l.*,
          c.name as city_name
        FROM landmarks l
        JOIN cities c ON l.city_id = c.id
        WHERE l.name ILIKE $1 
        ORDER BY c.name, l.name
      `, [`%${searchTerm}%`]);
      
      return result.rows;
    } catch (error) {
      console.error('Error in Landmark.searchByName:', error);
      throw error;
    }
  }

  // Получить достопримечательности по типу
  static async getByType(type) {
    try {
      const result = await pool.query(`
        SELECT 
          l.*,
          c.name as city_name
        FROM landmarks l
        JOIN cities c ON l.city_id = c.id
        WHERE l.type = $1 
        ORDER BY c.name, l.name
      `, [type]);
      
      return result.rows;
    } catch (error) {
      console.error('Error in Landmark.getByType:', error);
      throw error;
    }
  }
}

module.exports = Landmark;