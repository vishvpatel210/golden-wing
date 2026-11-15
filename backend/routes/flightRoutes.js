const express = require('express');
const router = express.Router();
const {
  getAirports,
  getFlights,
  getFlightById,
  searchFlights,
} = require('../controllers/flightController');

router.get('/search', searchFlights);
router.get('/', getFlights);
router.get('/:id', getFlightById);

module.exports = router;
