import { Flight, FlightSearchParams, TravelClass } from '@/types/flight';
import { MOCK_FLIGHTS } from '@/constants/mockFlights';

export type FlightSortOption = 'best' | 'cheapest' | 'fastest' | 'earliest';

export interface FlightFilters {
  nonStopOnly?: boolean;
  selectedAirline?: string; // e.g. 'all' or airline name
  departureWindow?: 'all' | 'morning' | 'afternoon' | 'evening' | 'night';
  maxPrice?: number;
}

class FlightService {
  /**
   * Search flights matching route, travel class, filters and sort criteria.
   */
  async searchFlights(
    params: FlightSearchParams,
    filters?: FlightFilters,
    sortBy: FlightSortOption = 'best'
  ): Promise<Flight[]> {
    // Artificial small delay for realistic smooth loading state
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Adapt mock flights to match the searched route
    let flights: Flight[] = MOCK_FLIGHTS.map((flight, index) => {
      // Adjust dates to match searched departureDate
      const depDate = params.departureDate;
      const originalDepTime = flight.departure.time.split('T')[1];
      const originalArrTime = flight.arrival.time.split('T')[1];

      return {
        ...flight,
        departure: {
          ...flight.departure,
          airport: params.origin,
          time: `${depDate}T${originalDepTime}`,
        },
        arrival: {
          ...flight.arrival,
          airport: params.destination,
          time: `${depDate}T${originalArrTime}`,
        },
      };
    });

    // Apply Filter: Non-stop only
    if (filters?.nonStopOnly) {
      flights = flights.filter((f) => f.stops === 0);
    }

    // Apply Filter: Airline
    if (filters?.selectedAirline && filters.selectedAirline !== 'all') {
      flights = flights.filter(
        (f) => f.airline.name.toLowerCase() === filters.selectedAirline?.toLowerCase()
      );
    }

    // Apply Filter: Departure Window
    if (filters?.departureWindow && filters.departureWindow !== 'all') {
      flights = flights.filter((f) => {
        const hour = new Date(f.departure.time).getUTCHours();
        switch (filters.departureWindow) {
          case 'morning':
            return hour >= 6 && hour < 12;
          case 'afternoon':
            return hour >= 12 && hour < 18;
          case 'evening':
            return hour >= 18 && hour < 24;
          case 'night':
            return hour >= 0 && hour < 6;
          default:
            return true;
        }
      });
    }

    // Apply Filter: Max Price
    if (filters?.maxPrice) {
      const travelClass = params.travelClass;
      flights = flights.filter((f) => f.pricing[travelClass] <= (filters.maxPrice || Infinity));
    }

    // Apply Sorting
    const travelClass = params.travelClass;
    flights.sort((a, b) => {
      const priceA = a.pricing[travelClass] || 0;
      const priceB = b.pricing[travelClass] || 0;

      switch (sortBy) {
        case 'cheapest':
          return priceA - priceB;
        case 'fastest':
          return a.durationMinutes - b.durationMinutes;
        case 'earliest':
          return new Date(a.departure.time).getTime() - new Date(b.departure.time).getTime();
        case 'best':
        default:
          // Prefer non-stop and GoldenWing Flagship
          if (a.stops !== b.stops) return a.stops - b.stops;
          return priceA - priceB;
      }
    });

    return flights;
  }

  /**
   * Get flight by ID
   */
  async getFlightById(id: string): Promise<Flight | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_FLIGHTS.find((f) => f.id === id);
  }
}

export const flightService = new FlightService();
