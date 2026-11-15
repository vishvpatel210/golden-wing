const mongoose = require('mongoose');

const layoverSchema = new mongoose.Schema({
  airport: {
    code: String,
    name: String,
    city: String,
    country: String,
  },
  durationMinutes: Number,
  flightChange: { type: Boolean, default: false },
});

const flightSchema = new mongoose.Schema(
  {
    flightNumber: {
      type: String,
      required: [true, 'Flight number is required'],
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    airline: {
      name: { type: String, required: true },
      code: { type: String, required: true },
      logo: { type: String, default: '' },
    },
    aircraft: {
      model: { type: String, required: true },
      registration: { type: String },
    },
    departure: {
      airport: {
        code: { type: String, required: true, uppercase: true },
        name: String,
        city: { type: String, required: true },
        country: String,
      },
      time: { type: Date, required: true, index: true },
      terminal: String,
      gate: String,
    },
    arrival: {
      airport: {
        code: { type: String, required: true, uppercase: true },
        name: String,
        city: { type: String, required: true },
        country: String,
      },
      time: { type: Date, required: true },
      terminal: String,
      gate: String,
    },
    durationMinutes: {
      type: Number,
      required: true,
    },
    stops: {
      type: Number,
      default: 0,
    },
    layovers: [layoverSchema],
    pricing: {
      economy: { type: Number, required: true },
      premium_economy: { type: Number, required: true },
      business: { type: Number, required: true },
      first: { type: Number, required: true },
    },
    availableSeats: {
      economy: { type: Number, default: 40 },
      premium_economy: { type: Number, default: 16 },
      business: { type: Number, default: 8 },
      first: { type: Number, default: 4 },
    },
    baggage: {
      cabinKg: { type: Number, default: 14 },
      checkInKg: { type: Number, default: 40 },
    },
    policies: {
      cancellation: { type: String, default: 'Free cancellation up to 24h prior.' },
      refund: { type: String, default: '100% instant refund.' },
      reschedule: { type: String, default: 'Unlimited complimentary rescheduling.' },
    },
    status: {
      type: String,
      enum: ['scheduled', 'boarding', 'in_air', 'landed', 'delayed', 'cancelled'],
      default: 'scheduled',
    },
  },
  {
    timestamps: true,
  }
);

flightSchema.index({ 'departure.airport.code': 1, 'arrival.airport.code': 1, 'departure.time': 1 });

module.exports = mongoose.model('Flight', flightSchema);
