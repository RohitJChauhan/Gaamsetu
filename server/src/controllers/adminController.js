const pool = require('../config/db');

function validate(body) {
  const { title, content, category_id } = body;
  if (!title || !title.trim()) return 'Title is required';
  if (!content || !content.trim()) return 'Content is required';
  if (!category_id) return 'Category is required';
  return null;
}

exports.createAnnouncement = async (req, res, next) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ message: error });

    const { title, content, category_id, is_important } = req.body;
    const [result] = await pool.query(
      `INSERT INTO announcements (title, content, category_id, is_important, created_by)
       VALUES (?, ?, ?, ?, ?)`,
      [title.trim(), content.trim(), category_id, is_important ? 1 : 0, req.admin.id]
    );
    res.status(201).json({ id: result.insertId, message: 'Announcement created' });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'Category does not exist' });
    }
    next(err);
  }
};

exports.updateAnnouncement = async (req, res, next) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ message: error });

    const { title, content, category_id, is_important } = req.body;
    const [result] = await pool.query(
      `UPDATE announcements
       SET title = ?, content = ?, category_id = ?, is_important = ?
       WHERE id = ?`,
      [title.trim(), content.trim(), category_id, is_important ? 1 : 0, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    res.json({ message: 'Announcement updated' });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'Category does not exist' });
    }
    next(err);
  }
};

exports.deleteAnnouncement = async (req, res, next) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM announcements WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    res.json({ message: 'Announcement deleted' });
  } catch (err) {
    next(err);
  }
};