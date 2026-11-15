const Booking = require('../models/Booking');
const Seat = require('../models/Seat');

// @desc    Create a new flight booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res, next) => {
  try {
    const {
      flightId,
      returnFlightId,
      passengers,
      selectedSeats,
      addOns,
      travelClass,
      fare,
    } = req.body;

    const pnr = `GW${Math.floor(100000 + Math.random() * 900000)}X`;
    const bookingReference = `GW-ROYAL-${Math.floor(1000 + Math.random() * 9000)}`;

    const booking = await Booking.create({
      bookingReference,
      pnr,
      userId: req.user._id,
      flightId,
      returnFlightId,
      passengers,
      selectedSeats,
      addOns,
      travelClass,
      fare,
      status: 'confirmed',
    });

    // Mark seats as occupied in DB
    if (selectedSeats && selectedSeats.length > 0 && flightId) {
      const seatNumbers = selectedSeats.map((s) => s.number);
      await Seat.updateMany(
        { flightId, number: { $in: seatNumbers } },
        { status: 'occupied', bookedBy: req.user._id }
      );
    }

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('flightId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).populate('flightId');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booking
// @route   PATCH /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Release seats
    if (booking.selectedSeats && booking.selectedSeats.length > 0) {
      const seatNumbers = booking.selectedSeats.map((s) => s.number);
      await Seat.updateMany(
        { flightId: booking.flightId, number: { $in: seatNumbers } },
        { status: 'available', bookedBy: null }
      );
    }

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully. 100% refund initiated.',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  cancelBooking,
};
