const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function createAdmin() {
  const [name, email, password] = process.argv.slice(2);

  if (!name || !email || !password) {
    console.log('Usage: node src/utils/createAdmin.js "Name" email password');
    process.exit(1);
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO admins (name, email, password_hash) VALUES (?, ?, ?)',
      [name, email, hash]
    );
    console.log('Admin created:', email);
  } catch (err) {
    console.error('Failed:', err.message);
  }
  await pool.end();
}

createAdmin();