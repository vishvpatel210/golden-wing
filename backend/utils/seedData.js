const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Airport = require('../models/Airport');
const Flight = require('../models/Flight');
const Seat = require('../models/Seat');
const Coupon = require('../models/Coupon');

dotenv.config();

const airports = [
  {
    code: 'DXB',
    name: 'Dubai International Airport',
    city: 'Dubai',
    country: 'United Arab Emirates',
    timezone: 'Asia/Dubai',
    terminal: '3 (Emirates & Royal Wings)',
  },
  {
    code: 'LHR',
    name: 'Heathrow Airport',
    city: 'London',
    country: 'United Kingdom',
    timezone: 'Europe/London',
    terminal: '5 (First Class Wing)',
  },
  {
    code: 'JFK',
    name: 'John F. Kennedy International Airport',
    city: 'New York',
    country: 'United States',
    timezone: 'America/New_York',
    terminal: '4',
  },
  {
    code: 'HND',
    name: 'Tokyo Haneda International Airport',
    city: 'Tokyo',
    country: 'Japan',
    timezone: 'Asia/Tokyo',
    terminal: '3',
  },
  {
    code: 'SIN',
    name: 'Singapore Changi Airport',
    city: 'Singapore',
    country: 'Singapore',
    timezone: 'Asia/Singapore',
    terminal: '1 (Jewel Wing)',
  },
  {
    code: 'CDG',
    name: 'Charles de Gaulle Airport',
    city: 'Paris',
    country: 'France',
    timezone: 'Europe/Paris',
    terminal: '2E',
  },
  {
    code: 'ZRH',
    name: 'Zurich Airport',
    city: 'Zurich',
    country: 'Switzerland',
    timezone: 'Europe/Zurich',
    terminal: 'First Lounge Wing',
  },
];

const flights = [
  {
    flightNumber: 'GW-101',
    airline: {
      name: 'GoldenWing Royal',
      code: 'GW',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    },
    departure: {
      airport: {
        code: 'DXB',
        name: 'Dubai International Airport',
        city: 'Dubai',
        country: 'United Arab Emirates',
      },
      time: new Date('2026-11-20T08:30:00Z'),
      terminal: '3',
      gate: 'A12',
    },
    arrival: {
      airport: {
        code: 'LHR',
        name: 'Heathrow Airport',
        city: 'London',
        country: 'United Kingdom',
      },
      time: new Date('2026-11-20T13:15:00Z'),
      terminal: '5',
      gate: 'B4',
    },
    durationMinutes: 465,
    stops: 0,
    aircraft: {
      model: 'Airbus A380-800 Royal Suite Edition',
      registration: 'A6-GWR',
    },
    pricing: {
      economy: 950,
      premium_economy: 1480,
      business: 2850,
      first: 5400,
    },
    availableSeats: {
      economy: 20,
      premium_economy: 12,
      business: 8,
      first: 4,
    },
    baggage: {
      cabinKg: 14,
      checkInKg: 40,
    },
    policies: {
      cancellation: 'Complimentary cancellation up to 24 hours prior to departure. 100% full refund.',
      refund: 'Full refund to original payment source within 3 business days.',
      reschedule: 'Unlimited free rescheduling.',
    },
  },
  {
    flightNumber: 'GW-204',
    airline: {
      name: 'GoldenWing Imperial',
      code: 'GW',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    },
    departure: {
      airport: {
        code: 'DXB',
        name: 'Dubai International Airport',
        city: 'Dubai',
        country: 'United Arab Emirates',
      },
      time: new Date('2026-11-20T14:00:00Z'),
      terminal: '3',
      gate: 'A08',
    },
    arrival: {
      airport: {
        code: 'LHR',
        name: 'Heathrow Airport',
        city: 'London',
        country: 'United Kingdom',
      },
      time: new Date('2026-11-20T18:50:00Z'),
      terminal: '5',
      gate: 'B18',
    },
    durationMinutes: 470,
    stops: 0,
    aircraft: {
      model: 'Boeing 777-9X Prestige',
      registration: 'A6-GWP',
    },
    pricing: {
      economy: 880,
      premium_economy: 1390,
      business: 2650,
      first: 4950,
    },
    availableSeats: {
      economy: 24,
      premium_economy: 14,
      business: 10,
      first: 4,
    },
    baggage: {
      cabinKg: 14,
      checkInKg: 35,
    },
    policies: {
      cancellation: 'Flexible rebooking and full refund option.',
      refund: 'Refund credited back within 48 hours.',
      reschedule: 'Unlimited free rescheduling.',
    },
  },
  {
    flightNumber: 'GW-888',
    airline: {
      name: 'GoldenWing Tokyo Express',
      code: 'GW',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    },
    departure: {
      airport: {
        code: 'DXB',
        name: 'Dubai International Airport',
        city: 'Dubai',
        country: 'United Arab Emirates',
      },
      time: new Date('2026-11-21T02:45:00Z'),
      terminal: '3',
      gate: 'B22',
    },
    arrival: {
      airport: {
        code: 'HND',
        name: 'Tokyo Haneda International Airport',
        city: 'Tokyo',
        country: 'Japan',
      },
      time: new Date('2026-11-21T17:25:00Z'),
      terminal: '3',
      gate: '112',
    },
    durationMinutes: 580,
    stops: 0,
    aircraft: {
      model: 'Airbus A350-1000 Ultra Long Range',
      registration: 'A6-GWX',
    },
    pricing: {
      economy: 1100,
      premium_economy: 1750,
      business: 3200,
      first: 6200,
    },
    availableSeats: {
      economy: 16,
      premium_economy: 10,
      business: 6,
      first: 2,
    },
    baggage: {
      cabinKg: 14,
      checkInKg: 45,
    },
    policies: {
      cancellation: 'Full refund anytime up to 12 hours before takeoff.',
      refund: 'Instant credit or bank transfer.',
      reschedule: 'Unlimited free rescheduling.',
    },
  },
  {
    flightNumber: 'GW-412',
    airline: {
      name: 'GoldenWing Transatlantic',
      code: 'GW',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    },
    departure: {
      airport: {
        code: 'LHR',
        name: 'Heathrow Airport',
        city: 'London',
        country: 'United Kingdom',
      },
      time: new Date('2026-11-22T11:15:00Z'),
      terminal: '5',
      gate: 'A10',
    },
    arrival: {
      airport: {
        code: 'JFK',
        name: 'John F. Kennedy International Airport',
        city: 'New York',
        country: 'United States',
      },
      time: new Date('2026-11-22T14:35:00Z'),
      terminal: '4',
      gate: 'B28',
    },
    durationMinutes: 500,
    stops: 0,
    aircraft: {
      model: 'Boeing 787-10 Dreamliner Royal',
      registration: 'G-GWDL',
    },
    pricing: {
      economy: 1050,
      premium_economy: 1620,
      business: 3100,
      first: 5800,
    },
    availableSeats: {
      economy: 22,
      premium_economy: 12,
      business: 8,
      first: 3,
    },
    baggage: {
      cabinKg: 14,
      checkInKg: 40,
    },
    policies: {
      cancellation: 'Free cancellation with 100% refund.',
      refund: 'Processed within 24 hours.',
      reschedule: 'Unlimited free rescheduling.',
    },
  },
];

const coupons = [
  {
    code: 'GOLDEN15',
    discountPercentage: 15,
    maxDiscountAmount: 450,
    minBookingAmount: 500,
    validUntil: new Date('2028-12-31'),
    isActive: true,
  },
  {
    code: 'ROYAL20',
    discountPercentage: 20,
    maxDiscountAmount: 800,
    minBookingAmount: 1200,
    validUntil: new Date('2028-12-31'),
    isActive: true,
  },
  {
    code: 'LUXE50',
    discountPercentage: 50,
    maxDiscountAmount: 2000,
    minBookingAmount: 2500,
    validUntil: new Date('2028-12-31'),
    isActive: true,
  },
];

const generateSeatsForFlight = (flightId) => {
  const seats = [];
  const rows = [
    { row: 1, class: 'first', type: 'first_suite', price: 450, letters: ['A', 'K'] },
    { row: 2, class: 'first', type: 'first_suite', price: 450, letters: ['A', 'K'] },
    { row: 3, class: 'business', type: 'premium', price: 250, letters: ['A', 'B', 'E', 'F'] },
    { row: 4, class: 'business', type: 'premium', price: 250, letters: ['A', 'B', 'E', 'F'] },
    { row: 5, class: 'business', type: 'premium', price: 250, letters: ['A', 'B', 'E', 'F'] },
    { row: 6, class: 'premium_economy', type: 'exit_row', price: 120, letters: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { row: 7, class: 'premium_economy', type: 'premium', price: 120, letters: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { row: 8, class: 'economy', type: 'standard', price: 0, letters: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { row: 9, class: 'economy', type: 'standard', price: 0, letters: ['A', 'B', 'C', 'D', 'E', 'F'] },
    { row: 10, class: 'economy', type: 'standard', price: 0, letters: ['A', 'B', 'C', 'D', 'E', 'F'] },
  ];

  rows.forEach((r) => {
    r.letters.forEach((letter) => {
      const number = `${r.row}${letter}`;
      // Pre-occupy a few seats (e.g. 1A, 3B, 8C, 4A)
      const isOccupied = ['1A', '3B', '8C', '4A'].includes(number);
      seats.push({
        flightId,
        number,
        row: r.row,
        column: letter,
        class: r.class,
        type: r.type,
        price: r.price,
        status: isOccupied ? 'occupied' : 'available',
      });
    });
  });

  return seats;
};

const seedDB = async () => {
  try {
    const mongoUri =
      process.env.MONGODB_URI ||
      process.env.MONGO_URI ||
      'mongodb://127.0.0.1:27017/goldenwing';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB at', mongoUri);

    // Clear existing collections
    await User.deleteMany({});
    await Airport.deleteMany({});
    await Flight.deleteMany({});
    await Seat.deleteMany({});
    await Coupon.deleteMany({});

    console.log('[Seed] Cleared collections');

    // Create Demo VIP Member
    const demoUser = await User.create({
      name: 'Alexander Wright',
      email: 'alexander@goldenwing.com',
      phone: '+971 50 123 4567',
      password: 'Golden@123',
      membershipTier: 'ROYAL_FIRST',
      points: 125400,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    });
    console.log('[Seed] Created demo VIP user:', demoUser.email);

    // Insert Airports
    const createdAirports = await Airport.insertMany(airports);
    console.log(`[Seed] Inserted ${createdAirports.length} airports`);

    // Insert Flights
    const createdFlights = await Flight.insertMany(flights);
    console.log(`[Seed] Inserted ${createdFlights.length} flights`);

    // Generate Seats for each flight
    let totalSeats = 0;
    for (const flight of createdFlights) {
      const flightSeats = generateSeatsForFlight(flight._id);
      await Seat.insertMany(flightSeats);
      totalSeats += flightSeats.length;
    }
    console.log(`[Seed] Inserted ${totalSeats} luxury cabin seats across flights`);

    // Insert Coupons
    const createdCoupons = await Coupon.insertMany(coupons);
    console.log(`[Seed] Inserted ${createdCoupons.length} promotional coupons`);

    console.log('[Seed] Database successfully seeded with GoldenWing luxury flight network!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed] Error seeding database:', error.message);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDB();
}

module.exports = { seedDB };
