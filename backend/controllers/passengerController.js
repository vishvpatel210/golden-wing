const Passenger = require('../models/Passenger');

// @desc    Get user saved passengers
// @route   GET /api/passengers
// @access  Private
const getPassengers = async (req, res, next) => {
  try {
    const passengers = await Passenger.find({ userId: req.user._id });
    res.status(200).json({ success: true, count: passengers.length, data: passengers });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new saved passenger
// @route   POST /api/passengers
// @access  Private
const createPassenger = async (req, res, next) => {
  try {
    const { firstName, lastName, gender, dateOfBirth, email, phone, passportNumber, nationality } = req.body;

    const passenger = await Passenger.create({
      userId: req.user._id,
      firstName,
      lastName,
      gender,
      dateOfBirth,
      email,
      phone,
      passportNumber,
      nationality,
    });

    res.status(201).json({ success: true, data: passenger });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a passenger
// @route   PATCH /api/passengers/:id
// @access  Private
const updatePassenger = async (req, res, next) => {
  try {
    let passenger = await Passenger.findOne({ _id: req.params.id, userId: req.user._id });
    if (!passenger) {
      return res.status(404).json({ success: false, message: 'Passenger not found' });
    }

    passenger = await Passenger.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: passenger });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a passenger
// @route   DELETE /api/passengers/:id
// @access  Private
const deletePassenger = async (req, res, next) => {
  try {
    const passenger = await Passenger.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!passenger) {
      return res.status(404).json({ success: false, message: 'Passenger not found' });
    }
    res.status(200).json({ success: true, message: 'Passenger removed' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPassengers,
  createPassenger,
  updatePassenger,
  deletePassenger,
};
