const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    pnr: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    flightId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Flight',
      required: true,
    },
    returnFlightId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Flight',
    },
    passengers: [
      {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        gender: String,
        dateOfBirth: String,
        email: String,
        phone: String,
        passportNumber: String,
        seatNumber: String,
      },
    ],
    selectedSeats: [
      {
        number: String,
        class: String,
        type: String,
        price: Number,
      },
    ],
    addOns: [
      {
        id: String,
        title: String,
        price: Number,
      },
    ],
    travelClass: {
      type: String,
      enum: ['economy', 'premium_economy', 'business', 'first'],
      default: 'business',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'confirmed',
      index: true,
    },
    fare: {
      baseFare: { type: Number, required: true },
      taxes: { type: Number, default: 0 },
      seatsFare: { type: Number, default: 0 },
      addOnsFare: { type: Number, default: 0 },
      discount: { type: Number, default: 0 },
      couponCode: String,
      totalAmount: { type: Number, required: true },
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Booking', bookingSchema);
