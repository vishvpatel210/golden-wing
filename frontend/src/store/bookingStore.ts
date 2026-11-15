import { create } from 'zustand';
import { Flight, FlightSearchParams, Airport, TravelClass } from '@/types/flight';
import { Passenger, Seat, AddOnOption, Booking } from '@/types/booking';

export const DEFAULT_ORIGIN: Airport = {
  code: 'DXB',
  name: 'Dubai International Airport',
  city: 'Dubai',
  country: 'United Arab Emirates',
  terminal: '3',
};

export const DEFAULT_DESTINATION: Airport = {
  code: 'LHR',
  name: 'Heathrow Airport',
  city: 'London',
  country: 'United Kingdom',
  terminal: '5',
};

interface BookingStoreState {
  // Search parameters
  searchParams: FlightSearchParams;
  setSearchParams: (params: Partial<FlightSearchParams>) => void;
  swapAirports: () => void;

  // Selected Flight
  selectedFlight: Flight | null;
  setSelectedFlight: (flight: Flight | null) => void;

  // Selected Return Flight (if round-trip)
  selectedReturnFlight: Flight | null;
  setSelectedReturnFlight: (flight: Flight | null) => void;

  // Passengers
  passengers: Passenger[];
  setPassengers: (passengers: Passenger[]) => void;
  updatePassenger: (index: number, passenger: Partial<Passenger>) => void;

  // Seats
  selectedSeats: Seat[];
  toggleSeatSelection: (seat: Seat) => void;
  clearSeats: () => void;

  // Add-ons
  selectedAddOns: AddOnOption[];
  toggleAddOn: (addon: AddOnOption) => void;

  // Active Promo / Coupon
  couponCode: string;
  discountPercentage: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Recent searches
  recentSearches: FlightSearchParams[];
  addRecentSearch: (search: FlightSearchParams) => void;

  // Completed active booking
  currentBooking: Booking | null;
  setCurrentBooking: (booking: Booking | null) => void;

  // Reset booking session
  resetBookingFlow: () => void;
}

export const useBookingStore = create<BookingStoreState>((set, get) => ({
  searchParams: {
    origin: DEFAULT_ORIGIN,
    destination: DEFAULT_DESTINATION,
    departureDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    returnDate: new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0],
    tripType: 'one-way',
    passengers: {
      adults: 1,
      children: 0,
      infants: 0,
    },
    travelClass: 'business',
  },

  setSearchParams: (params) => {
    set((state) => ({
      searchParams: { ...state.searchParams, ...params },
    }));
  },

  swapAirports: () => {
    set((state) => ({
      searchParams: {
        ...state.searchParams,
        origin: state.searchParams.destination,
        destination: state.searchParams.origin,
      },
    }));
  },

  selectedFlight: null,
  setSelectedFlight: (flight) => set({ selectedFlight: flight }),

  selectedReturnFlight: null,
  setSelectedReturnFlight: (flight) => set({ selectedReturnFlight: flight }),

  passengers: [
    {
      id: 'p_1',
      firstName: '',
      lastName: '',
      gender: 'male',
      dateOfBirth: '',
      email: '',
      phone: '',
    },
  ],
  setPassengers: (passengers) => set({ passengers }),
  updatePassenger: (index, updatedData) => {
    set((state) => {
      const updated = [...state.passengers];
      updated[index] = { ...updated[index], ...updatedData };
      return { passengers: updated };
    });
  },

  selectedSeats: [],
  toggleSeatSelection: (seat) => {
    set((state) => {
      const exists = state.selectedSeats.some((s) => s.id === seat.id);
      if (exists) {
        return { selectedSeats: state.selectedSeats.filter((s) => s.id !== seat.id) };
      }
      return { selectedSeats: [...state.selectedSeats, seat] };
    });
  },
  clearSeats: () => set({ selectedSeats: [] }),

  selectedAddOns: [],
  toggleAddOn: (addon) => {
    set((state) => {
      const exists = state.selectedAddOns.some((a) => a.id === addon.id);
      if (exists) {
        return { selectedAddOns: state.selectedAddOns.filter((a) => a.id !== addon.id) };
      }
      return { selectedAddOns: [...state.selectedAddOns, addon] };
    });
  },

  couponCode: '',
  discountPercentage: 0,
  applyCoupon: (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'GOLDEN15') {
      set({ couponCode: cleanCode, discountPercentage: 15 });
      return { success: true, message: '15% Luxury Discount Applied!' };
    }
    if (cleanCode === 'ROYAL20') {
      set({ couponCode: cleanCode, discountPercentage: 20 });
      return { success: true, message: '20% First Class Privilege Applied!' };
    }
    return { success: false, message: 'Invalid promotional code' };
  },
  removeCoupon: () => set({ couponCode: '', discountPercentage: 0 }),

  recentSearches: [],
  addRecentSearch: (search) => {
    set((state) => {
      const filtered = state.recentSearches.filter(
        (s) =>
          s.origin.code !== search.origin.code ||
          s.destination.code !== search.destination.code
      );
      return { recentSearches: [search, ...filtered].slice(0, 5) };
    });
  },

  currentBooking: null,
  setCurrentBooking: (booking) => set({ currentBooking: booking }),

  resetBookingFlow: () => {
    set({
      selectedFlight: null,
      selectedReturnFlight: null,
      selectedSeats: [],
      selectedAddOns: [],
      couponCode: '',
      discountPercentage: 0,
    });
  },
}));
