const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'ProjEgor',
  password: process.env.DB_PASSWORD || 'postgress',
  port: process.env.DB_PORT || 5432,
  max: 20, // максимальное количество клиентов в пуле
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Тестирование подключения
pool.on('connect', () => {
  console.log('✅ Подключение к PostgreSQL установлено');
});

pool.on('error', (err) => {
  console.error('❌ Ошибка подключения к PostgreSQL:', err);
});

// Функция для проверки подключения
const testConnection = async () => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('✅ PostgreSQL подключена, время сервера:', result.rows[0].now);
  } catch (error) {
    console.error('❌ Не удалось подключиться к PostgreSQL:', error.message);
    console.log('⚠️ Используем mock данные');
  }
};

testConnection();

module.exports = pool;