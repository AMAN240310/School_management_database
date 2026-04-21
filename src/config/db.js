// src/config/db.js
// ─────────────────────────────────────────────────────────
//  MySQL connection pool using mysql2/promise
//  All environment variables are loaded via dotenv in server.js
// ─────────────────────────────────────────────────────────
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:               Number(process.env.DB_PORT) || 3306,
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'school_management',
  waitForConnections: true,
  connectionLimit:    10,     // max simultaneous connections
  queueLimit:         0,      // unlimited queue
  timezone:           'Z',    // store / retrieve timestamps as UTC
});

// Verify connectivity on startup
async function testConnection() {
  try {
    const conn = await pool.getConnection();
    console.log('✅  MySQL connected  →  database:', process.env.DB_NAME);
    conn.release();
  } catch (err) {
    console.error('❌  MySQL connection failed:', err.message);
    process.exit(1);        // crash early so the problem is obvious
  }
}

module.exports = { pool, testConnection };
