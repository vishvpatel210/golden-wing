const Seat = require('../models/Seat');

// @desc    Get all seats for a specific flight
// @route   GET /api/seats/:flightId
// @access  Public
const getSeatsByFlight = async (req, res, next) => {
  try {
    const seats = await Seat.find({ flightId: req.params.flightId }).sort({ row: 1, column: 1 });
    res.status(200).json({ success: true, count: seats.length, data: seats });
  } catch (error) {
    next(error);
  }
};

// @desc    Select / reserve seat atomically to prevent double booking
// @route   POST /api/seats/select
// @access  Private
const selectSeat = async (req, res, next) => {
  try {
    const { flightId, seatNumber } = req.body;

    if (!flightId || !seatNumber) {
      return res.status(400).json({
        success: false,
        message: 'Flight ID and seat number are required',
      });
    }

    // Atomic find & update: ensure seat is currently 'available'
    const seat = await Seat.findOneAndUpdate(
      {
        flightId,
        number: seatNumber,
        status: 'available',
      },
      {
        status: 'reserved',
        bookedBy: req.user._id,
        lockedAt: new Date(),
      },
      {
        new: true,
      }
    );

    if (!seat) {
      return res.status(409).json({
        success: false,
        message: `Seat ${seatNumber} is no longer available or was reserved by another passenger.`,
      });
    }

    res.status(200).json({
      success: true,
      message: `Seat ${seatNumber} successfully reserved.`,
      data: seat,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSeatsByFlight,
  selectSeat,
};
