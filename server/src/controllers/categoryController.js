const pool = require('../config/db');

exports.getCategories = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name_en, name_gu, slug FROM categories ORDER BY id'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};