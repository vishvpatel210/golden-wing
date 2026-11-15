const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema(
  {
    flightId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Flight',
      required: true,
      index: true,
    },
    number: {
      type: String,
      required: true,
      trim: true,
    },
    row: {
      type: Number,
      required: true,
    },
    column: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['standard', 'premium', 'exit_row', 'first_suite'],
      default: 'standard',
    },
    class: {
      type: String,
      enum: ['economy', 'premium_economy', 'business', 'first'],
      required: true,
    },
    price: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['available', 'reserved', 'occupied'],
      default: 'available',
      index: true,
    },
    extraLegroom: {
      type: Boolean,
      default: false,
    },
    bookedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    lockedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent double booking with unique compound index
seatSchema.index({ flightId: 1, number: 1 }, { unique: true });

module.exports = mongoose.model('Seat', seatSchema);
