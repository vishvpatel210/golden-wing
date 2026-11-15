import { Flight } from '@/types/flight';
import { MAJOR_AIRPORTS } from './airports';

const dxb = MAJOR_AIRPORTS[0]; // Dubai
const lhr = MAJOR_AIRPORTS[1]; // London
const jfk = MAJOR_AIRPORTS[2]; // New York
const hnd = MAJOR_AIRPORTS[3]; // Tokyo
const sin = MAJOR_AIRPORTS[4]; // Singapore
const cdg = MAJOR_AIRPORTS[5]; // Paris
const zrh = MAJOR_AIRPORTS[6]; // Zurich

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'fl_gw_101',
    flightNumber: 'GW-101',
    airline: {
      name: 'GoldenWing Royal Flagship',
      code: 'GW',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80',
    },
    aircraft: {
      model: 'Boeing 777-9X Royal Suite',
      registration: 'GW-A779',
    },
    departure: {
      airport: dxb,
      time: '2026-11-18T07:30:00.000Z',
      terminal: '3 (Royal Wings)',
      gate: 'A12',
    },
    arrival: {
      airport: lhr,
      time: '2026-11-18T12:45:00.000Z',
      terminal: '5 (Privilege Concourse)',
      gate: 'B08',
    },
    durationMinutes: 435, // 7h 15m
    stops: 0,
    pricing: {
      economy: 790,
      premium_economy: 1250,
      business: 2380,
      first: 3950,
    },
    availableSeats: {
      economy: 24,
      premium_economy: 10,
      business: 6,
      first: 2,
    },
    baggage: {
      cabinKg: 14,
      checkInKg: 40,
    },
    policies: {
      cancellation: 'Free cancellation up to 24h prior to departure. Instant 100% refund.',
      refund: 'Direct refund to original payment source with zero processing deduction.',
      reschedule: 'Unlimited complimentary rescheduling up to 4 hours before departure.',
    },
  },
  {
    id: 'fl_ek_003',
    flightNumber: 'EK-003',
    airline: {
      name: 'Emirates Sky Prime',
      code: 'EK',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80',
    },
    aircraft: {
      model: 'Airbus A380-800 Shower Suite',
      registration: 'A6-EVS',
    },
    departure: {
      airport: dxb,
      time: '2026-11-18T14:15:00.000Z',
      terminal: '3',
      gate: 'A04',
    },
    arrival: {
      airport: lhr,
      time: '2026-11-18T18:40:00.000Z',
      terminal: '3',
      gate: 'C14',
    },
    durationMinutes: 445, // 7h 25m
    stops: 0,
    pricing: {
      economy: 820,
      premium_economy: 1390,
      business: 2550,
      first: 4280,
    },
    availableSeats: {
      economy: 18,
      premium_economy: 6,
      business: 4,
      first: 1,
    },
    baggage: {
      cabinKg: 12,
      checkInKg: 35,
    },
    policies: {
      cancellation: 'Cancellation allowed with $100 airline voucher refund.',
      refund: 'Processed within 3-5 business days.',
      reschedule: 'One-time free flight change permitted.',
    },
  },
  {
    id: 'fl_ba_108',
    flightNumber: 'BA-108',
    airline: {
      name: 'British Airways Club',
      code: 'BA',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80',
    },
    aircraft: {
      model: 'Boeing 787-10 Dreamliner',
      registration: 'G-ZBLB',
    },
    departure: {
      airport: dxb,
      time: '2026-11-18T09:40:00.000Z',
      terminal: '1',
      gate: 'D02',
    },
    arrival: {
      airport: lhr,
      time: '2026-11-18T15:10:00.000Z',
      terminal: '5',
      gate: 'A18',
    },
    durationMinutes: 450, // 7h 30m
    stops: 0,
    pricing: {
      economy: 710,
      premium_economy: 1180,
      business: 2190,
      first: 3650,
    },
    availableSeats: {
      economy: 32,
      premium_economy: 12,
      business: 5,
      first: 3,
    },
    baggage: {
      cabinKg: 10,
      checkInKg: 32,
    },
    policies: {
      cancellation: 'Partial refund subject to standard airline fare rules.',
      refund: 'Credit voucher issued for cancellations within 48h.',
      reschedule: 'Reschedule fee of $75 applies.',
    },
  },
  {
    id: 'fl_qr_882',
    flightNumber: 'QR-882',
    airline: {
      name: 'Qatar Airways Qsuite',
      code: 'QR',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80',
    },
    aircraft: {
      model: 'Airbus A350-1000 Qsuite',
      registration: 'A7-ANI',
    },
    departure: {
      airport: dxb,
      time: '2026-11-18T11:00:00.000Z',
      terminal: '1',
      gate: 'B10',
    },
    arrival: {
      airport: lhr,
      time: '2026-11-18T19:25:00.000Z',
      terminal: '4',
      gate: 'D06',
    },
    durationMinutes: 565, // 9h 25m (1 stop via Doha)
    stops: 1,
    layovers: [
      {
        airport: {
          code: 'DOH',
          name: 'Hamad International Airport',
          city: 'Doha',
          country: 'Qatar',
        },
        durationMinutes: 85,
        flightChange: false,
      },
    ],
    pricing: {
      economy: 650,
      premium_economy: 1050,
      business: 1980,
      first: 3400,
    },
    availableSeats: {
      economy: 40,
      premium_economy: 14,
      business: 8,
      first: 4,
    },
    baggage: {
      cabinKg: 12,
      checkInKg: 35,
    },
    policies: {
      cancellation: 'Refund available less $50 administrative fee.',
      refund: 'Full refund to original payment source within 48h.',
      reschedule: 'Free reschedule if completed 7 days prior.',
    },
  },
  {
    id: 'fl_gw_202',
    flightNumber: 'GW-202',
    airline: {
      name: 'GoldenWing Royal Express',
      code: 'GW',
      logo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80',
    },
    aircraft: {
      model: 'Boeing 777-9X Royal Suite',
      registration: 'GW-A780',
    },
    departure: {
      airport: dxb,
      time: '2026-11-18T23:15:00.000Z',
      terminal: '3 (Royal Wings)',
      gate: 'A16',
    },
    arrival: {
      airport: lhr,
      time: '2026-11-19T04:30:00.000Z',
      terminal: '5 (Privilege Concourse)',
      gate: 'B12',
    },
    durationMinutes: 435, // 7h 15m
    stops: 0,
    pricing: {
      economy: 880,
      premium_economy: 1420,
      business: 2600,
      first: 4400,
    },
    availableSeats: {
      economy: 12,
      premium_economy: 4,
      business: 2,
      first: 1,
    },
    baggage: {
      cabinKg: 14,
      checkInKg: 40,
    },
    policies: {
      cancellation: 'Free cancellation up to 24h prior to departure. Instant 100% refund.',
      refund: 'Direct refund to original payment source with zero processing deduction.',
      reschedule: 'Unlimited complimentary rescheduling up to 4 hours before departure.',
    },
  },
];
