import { Flight, TravelClass } from './flight';

export interface Passenger {
  id: string;
  firstName: string;
  lastName: string;
  gender: 'male' | 'female' | 'other';
  dateOfBirth: string;
  email: string;
  phone: string;
  passportNumber?: string;
  passportExpiry?: string;
  nationality?: string;
  seatNumber?: string;
}

export type SeatType = 'standard' | 'premium' | 'exit_row' | 'first_suite';
export type SeatStatus = 'available' | 'occupied' | 'selected';

export interface Seat {
  id: string;
  number: string;
  row: number;
  column: string;
  type: SeatType;
  class: TravelClass;
  price: number;
  status: SeatStatus;
  extraLegroom?: boolean;
}

export interface AddOnOption {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: string;
  selected?: boolean;
}

export interface Booking {
  id: string;
  bookingReference: string;
  pnr: string;
  flight: Flight;
  returnFlight?: Flight;
  passengers: Passenger[];
  selectedSeats: Seat[];
  addOns: AddOnOption[];
  travelClass: TravelClass;
  status: 'confirmed' | 'completed' | 'cancelled' | 'pending';
  fare: {
    baseFare: number;
    taxes: number;
    seatsFare: number;
    addOnsFare: number;
    discount: number;
    couponCode?: string;
    totalAmount: number;
  };
  payment: {
    method: 'upi' | 'card' | 'netbanking';
    transactionId: string;
    status: 'paid' | 'failed' | 'refunded';
    paidAt: string;
  };
  createdAt: string;
}
