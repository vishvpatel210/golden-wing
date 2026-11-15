const Flight = require('../models/Flight');
const Airport = require('../models/Airport');

// In-memory fallback if database hasn't been seeded yet
const DEFAULT_AIRPORTS = [
  { code: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'United Arab Emirates', terminal: '3' },
  { code: 'LHR', name: 'Heathrow Airport', city: 'London', country: 'United Kingdom', terminal: '5' },
  { code: 'JFK', name: 'John F. Kennedy International', city: 'New York', country: 'United States', terminal: '4' },
  { code: 'HND', name: 'Tokyo Haneda Airport', city: 'Tokyo', country: 'Japan', terminal: '3' },
  { code: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'Singapore', terminal: '1' },
  { code: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France', terminal: '2E' },
  { code: 'ZRH', name: 'Zurich Airport', city: 'Zurich', country: 'Switzerland', terminal: 'First' },
];

// @desc    Get all airports
// @route   GET /api/airports
// @access  Public
const getAirports = async (req, res, next) => {
  try {
    const airports = await Airport.find({});
    if (airports && airports.length > 0) {
      return res.status(200).json({ success: true, count: airports.length, data: airports });
    }
    // Return standard global list if empty
    res.status(200).json({ success: true, count: DEFAULT_AIRPORTS.length, data: DEFAULT_AIRPORTS });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all flights
// @route   GET /api/flights
// @access  Public
const getFlights = async (req, res, next) => {
  try {
    const flights = await Flight.find({}).sort({ 'departure.time': 1 });
    res.status(200).json({ success: true, count: flights.length, data: flights });
  } catch (error) {
    next(error);
  }
};

// @desc    Get flight by ID
// @route   GET /api/flights/:id
// @access  Public
const getFlightById = async (req, res, next) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found' });
    }
    res.status(200).json({ success: true, data: flight });
  } catch (error) {
    next(error);
  }
};

// @desc    Search flights by route, date, and filters
// @route   GET /api/flights/search
// @access  Public
const searchFlights = async (req, res, next) => {
  try {
    const { origin, destination, date, travelClass = 'business', nonStopOnly, sortBy = 'best' } = req.query;

    const query = {};

    if (origin) {
      query['departure.airport.code'] = origin.toUpperCase();
    }
    if (destination) {
      query['arrival.airport.code'] = destination.toUpperCase();
    }
    if (nonStopOnly === 'true') {
      query.stops = 0;
    }

    let sortOption = {};
    if (sortBy === 'cheapest') {
      sortOption[`pricing.${travelClass}`] = 1;
    } else if (sortBy === 'fastest') {
      sortOption.durationMinutes = 1;
    } else if (sortBy === 'earliest') {
      sortOption['departure.time'] = 1;
    }

    const flights = await Flight.find(query).sort(sortOption);

    res.status(200).json({
      success: true,
      count: flights.length,
      data: flights,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAirports,
  getFlights,
  getFlightById,
  searchFlights,
};
