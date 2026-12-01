const pool = require('../config/db');

const BASE_SELECT = `
  SELECT a.id, a.title, a.content, a.is_important, a.published_at,
         c.id AS category_id, c.name_en AS category_en,
         c.name_gu AS category_gu, c.slug AS category_slug
  FROM announcements a
  JOIN categories c ON a.category_id = c.id
`;

exports.getAnnouncements = async (req, res, next) => {
  try {
    const { category, q, important } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const offset = (page - 1) * limit;

    let where = ' WHERE a.is_published = TRUE';
    const params = [];

    if (category) {
      where += ' AND c.slug = ?';
      params.push(category);
    }
    if (q) {
      where += ' AND (a.title LIKE ? OR a.content LIKE ?)';
      params.push(`%${q}%`, `%${q}%`);
    }
    if (important === '1') {
      where += ' AND a.is_important = TRUE';
    }

    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total FROM announcements a
       JOIN categories c ON a.category_id = c.id ${where}`,
      params
    );

    const [rows] = await pool.query(
      `${BASE_SELECT} ${where} ORDER BY a.published_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      data: rows,
      page,
      limit,
      total: countRows[0].total,
      totalPages: Math.ceil(countRows[0].total / limit),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAnnouncementById = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `${BASE_SELECT} WHERE a.id = ? AND a.is_published = TRUE`,
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};