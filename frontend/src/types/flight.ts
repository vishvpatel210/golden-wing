export type TravelClass = 'economy' | 'premium_economy' | 'business' | 'first';
export type TripType = 'one-way' | 'round-trip';

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  terminal?: string;
}

export interface Layover {
  airport: Airport;
  durationMinutes: number;
  flightChange: boolean;
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: {
    name: string;
    code: string;
    logo: string;
  };
  aircraft: {
    model: string;
    registration?: string;
  };
  departure: {
    airport: Airport;
    time: string; // ISO 8601
    terminal?: string;
    gate?: string;
  };
  arrival: {
    airport: Airport;
    time: string; // ISO 8601
    terminal?: string;
    gate?: string;
  };
  durationMinutes: number;
  stops: number;
  layovers?: Layover[];
  pricing: Record<TravelClass, number>;
  availableSeats: Record<TravelClass, number>;
  baggage: {
    cabinKg: number;
    checkInKg: number;
  };
  policies: {
    cancellation: string;
    refund: string;
    reschedule: string;
  };
}

export interface FlightSearchParams {
  origin: Airport;
  destination: Airport;
  departureDate: string;
  returnDate?: string;
  tripType: TripType;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  travelClass: TravelClass;
}
