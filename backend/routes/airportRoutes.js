const express = require('express');
const router = express.Router();
const { getAirports } = require('../controllers/flightController');

router.get('/', getAirports);

module.exports = router;
