const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/login', login);

router.get('/me', auth, (req, res) => {
  res.json({ admin: req.admin });
});

module.exports = router;