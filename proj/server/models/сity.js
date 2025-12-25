// server/models/City.js
const pool = require('../config/database');

class City {
  // Получить все города
  static async getAll() {
    try {
      const result = await pool.query(`
        SELECT 
          id,
          name,
          latitude,
          longitude,
          population,
          description,
          created_at
        FROM cities 
        ORDER BY name
      `);
      return result.rows;
    } catch (error) {
      console.error('Error in City.getAll:', error);
      throw error;
    }
  }

  // Получить город по ID с достопримечательностями
  static async getById(id) {
    try {
      const result = await pool.query(`
        SELECT 
          c.*,
          COALESCE(
            json_agg(
              json_build_object(
                'id', l.id,
                'name', l.name,
                'latitude', l.latitude,
                'longitude', l.longitude,
                'type', l.type,
                'description', l.description,
                'created_at', l.created_at
              )
            ) FILTER (WHERE l.id IS NOT NULL),
            '[]'
          ) as landmarks
        FROM cities c
        LEFT JOIN landmarks l ON c.id = l.city_id
        WHERE c.id = $1
        GROUP BY c.id
      `, [id]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error in City.getById:', error);
      throw error;
    }
  }

  // Создать новый город
  static async create(cityData) {
    try {
      const { name, latitude, longitude, population, description, founded } = cityData;
      const result = await pool.query(`
        INSERT INTO cities (name, latitude, longitude, population, description, founded)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `, [name, latitude, longitude, population, description, founded]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error in City.create:', error);
      throw error;
    }
  }

  // Обновить город
  static async update(id, cityData) {
    try {
      const { name, latitude, longitude, population, description, founded } = cityData;
      const result = await pool.query(`
        UPDATE cities 
        SET name = $1, latitude = $2, longitude = $3, population = $4, description = $5, founded = $6
        WHERE id = $7
        RETURNING *
      `, [name, latitude, longitude, population, description, founded, id]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error in City.update:', error);
      throw error;
    }
  }

  // Удалить город
  static async delete(id) {
    try {
      const result = await pool.query('DELETE FROM cities WHERE id = $1 RETURNING *', [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error in City.delete:', error);
      throw error;
    }
  }

  // Поиск городов по названию
  static async searchByName(searchTerm) {
    try {
      const result = await pool.query(`
        SELECT * FROM cities 
        WHERE name ILIKE $1 
        ORDER BY name
      `, [`%${searchTerm}%`]);
      
      return result.rows;
    } catch (error) {
      console.error('Error in City.searchByName:', error);
      throw error;
    }
  }
}

module.exports = City;