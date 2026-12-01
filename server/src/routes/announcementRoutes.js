const express = require('express');
const router = express.Router();
const {
  getAnnouncements,
  getAnnouncementById,
} = require('../controllers/announcementController');

router.get('/', getAnnouncements);
router.get('/:id', getAnnouncementById);

module.exports = router;