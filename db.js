const mysql = require('mysql2');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME || 'main_database',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const useSsl = process.env.DB_SSL
  ? process.env.DB_SSL === 'true'
  : Boolean(process.env.DB_HOST && process.env.DB_HOST.includes('tidbcloud.com'));

if (useSsl) {
  dbConfig.ssl = {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true,
  };
}

const db = mysql.createPool(dbConfig);

module.exports = db;
