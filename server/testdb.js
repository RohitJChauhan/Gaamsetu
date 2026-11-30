const pool = require('./src/config/db');

async function test() {
  try {
    const [rows] = await pool.query('SELECT * FROM categories');
    console.log('Connected to MySQL. Categories found:', rows.length);
    console.log(rows);
  } catch (err) {
    console.error('Connection failed:', err.message);
  }
  process.exit();
}

test();