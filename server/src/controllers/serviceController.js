const pool = require('../config/db');

exports.getServices = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, slug, name_en, name_gu, description_en, description_gu,
              department, last_verified_on
       FROM services
       WHERE is_published = TRUE
       ORDER BY name_en`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getServiceBySlug = async (req, res, next) => {
  try {
    const [services] = await pool.query(
      'SELECT * FROM services WHERE slug = ? AND is_published = TRUE',
      [req.params.slug]
    );
    if (services.length === 0) {
      return res.status(404).json({ message: 'Service not found' });
    }
    const service = services[0];

    const [documents] = await pool.query(
      `SELECT id, name_en, name_gu, note_en, note_gu
       FROM service_documents WHERE service_id = ? ORDER BY sort_order`,
      [service.id]
    );
    const [steps] = await pool.query(
      `SELECT id, step_no, description_en, description_gu
       FROM service_steps WHERE service_id = ? ORDER BY step_no`,
      [service.id]
    );

    res.json({ ...service, documents, steps });
  } catch (err) {
    next(err);
  }
};