import { Flight, FlightSearchParams, TravelClass } from '@/types/flight';
import { MOCK_FLIGHTS } from '@/constants/mockFlights';
import { apiClient } from './api';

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
   * Tries backend API first; seamlessly falls back to luxury mock data if offline.
   */
  async searchFlights(
    params: FlightSearchParams,
    filters?: FlightFilters,
    sortBy: FlightSortOption = 'best'
  ): Promise<Flight[]> {
    try {
      const response = await apiClient.get('/flights/search', {
        params: {
          origin: params.origin?.code,
          destination: params.destination?.code,
          date: params.departureDate,
          travelClass: params.travelClass,
          nonStopOnly: filters?.nonStopOnly ? 'true' : 'false',
          sortBy,
        },
      });

      if (response.data?.success && Array.isArray(response.data.data) && response.data.data.length > 0) {
        return response.data.data.map((f: any) => ({
          id: f._id || f.id || f.flightNumber,
          flightNumber: f.flightNumber,
          airline: f.airline,
          departure: f.departure,
          arrival: f.arrival,
          duration: f.duration,
          durationMinutes: f.durationMinutes,
          stops: f.stops,
          aircraft: f.aircraft,
          pricing: f.pricing,
          availableSeats: f.availableSeats,
          baggageAllowance: f.baggageAllowance,
          cancellationPolicy: f.cancellationPolicy,
          refundPolicy: f.refundPolicy,
        }));
      }
    } catch (err: any) {
      // Backend not running or route not found - fallback cleanly to client simulation
      // console.log('[flightService] Using local high-fidelity flights:', err?.message);
    }

    // Artificial small delay for realistic smooth loading state
    await new Promise((resolve) => setTimeout(resolve, 350));

    // Adapt mock flights to match the searched route
    let flights: Flight[] = MOCK_FLIGHTS.map((flight) => {
      // Adjust dates to match searched departureDate
      const depDate = params.departureDate;
      const originalDepTime = flight.departure.time.split('T')[1] || '08:30:00.000Z';
      const originalArrTime = flight.arrival.time.split('T')[1] || '13:15:00.000Z';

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
    try {
      const response = await apiClient.get(`/flights/${id}`);
      if (response.data?.success && response.data.data) {
        return response.data.data;
      }
    } catch (e) {
      // fallback
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
    return MOCK_FLIGHTS.find((f) => f.id === id);
  }
}

export const flightService = new FlightService();
