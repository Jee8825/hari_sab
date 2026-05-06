const express = require('express');
const { getTurfs, getTurf, createTurf, updateTurf, deleteTurf, getBookedSlots } = require('../controllers/turfController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', getTurfs);
router.get('/:id', getTurf);
router.get('/:id/booked-slots', getBookedSlots);
router.post('/', protect, adminOnly, createTurf);
router.put('/:id', protect, adminOnly, updateTurf);
router.delete('/:id', protect, adminOnly, deleteTurf);

module.exports = router;
