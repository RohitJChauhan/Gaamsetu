const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} = require('../controllers/adminController');

// every route below needs a valid token
router.use(auth);

router.post('/announcements', createAnnouncement);
router.put('/announcements/:id', updateAnnouncement);
router.delete('/announcements/:id', deleteAnnouncement);

module.exports = router;