const express = require('express');
const router = express.Router();
const {
  getPassengers,
  createPassenger,
  updatePassenger,
  deletePassenger,
} = require('../controllers/passengerController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .get(getPassengers)
  .post(createPassenger);

router.route('/:id')
  .patch(updatePassenger)
  .delete(deletePassenger);

module.exports = router;
