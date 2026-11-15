const express = require('express');
const router = express.Router();
const { getSeatsByFlight, selectSeat } = require('../controllers/seatController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:flightId', getSeatsByFlight);
router.post('/select', protect, selectSeat);

module.exports = router;
