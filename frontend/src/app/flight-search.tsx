import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { flightService, FlightFilters, FlightSortOption } from '@/services/flightService';
import { Flight } from '@/types/flight';
import { formatCurrency, formatDuration, formatFlightTime } from '@/utils/formatters';
import { FlightFilterModal } from '@/components/flight/FlightFilterModal';
import { GoldenEmptyState } from '@/components/common/GoldenEmptyState';
import { GoldenLoader } from '@/components/common/GoldenLoader';

export default function FlightSearchScreen() {
  const router = useRouter();
  const { searchParams, setSelectedFlight } = useBookingStore();

  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Active filters and sort state
  const [sort, setSort] = useState<FlightSortOption>('best');
  const [filters, setFilters] = useState<FlightFilters>({
    nonStopOnly: false,
    selectedAirline: 'all',
    departureWindow: 'all',
  });

  const travelClass = searchParams.travelClass;

  const loadFlights = async (currentSort: FlightSortOption, currentFilters: FlightFilters) => {
    setLoading(true);
    try {
      const results = await flightService.searchFlights(searchParams, currentFilters, currentSort);
      setFlights(results);
    } catch (error) {
      console.error('Error searching flights:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFlights(sort, filters);
  }, [searchParams]);

  const handleSelectFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    router.push('/flight-details');
  };

  const toggleQuickFilter = (type: 'nonStop' | 'cheapest' | 'fastest') => {
    if (type === 'nonStop') {
      const updatedFilters: FlightFilters = {
        ...filters,
        nonStopOnly: !filters.nonStopOnly,
      };
      setFilters(updatedFilters);
      loadFlights(sort, updatedFilters);
    } else if (type === 'cheapest') {
      const newSort = sort === 'cheapest' ? 'best' : 'cheapest';
      setSort(newSort);
      loadFlights(newSort, filters);
    } else if (type === 'fastest') {
      const newSort = sort === 'fastest' ? 'best' : 'fastest';
      setSort(newSort);
      loadFlights(newSort, filters);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#161309', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        {/* Navigation Bar */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
            <Ionicons name="arrow-back" size={20} color={Colors.text} />
          </TouchableOpacity>

          <View style={styles.headerTitleContainer}>
            <View style={styles.routeHeaderRow}>
              <Text style={styles.headerRoute}>{searchParams.origin.code}</Text>
              <Ionicons name="airplane" size={14} color={Colors.primary} />
              <Text style={styles.headerRoute}>{searchParams.destination.code}</Text>
            </View>
            <Text style={styles.headerSub}>
              {searchParams.departureDate} • {searchParams.passengers.adults} Guest(s) •{' '}
              {travelClass.replace('_', ' ').toUpperCase()}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => setShowFilterModal(true)}
            style={styles.filterButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
            <Ionicons name="options-outline" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Quick Filter Pills Row */}
        <View style={styles.quickFiltersRow}>
          <TouchableOpacity
            onPress={() => toggleQuickFilter('nonStop')}
            style={[
              styles.quickPill,
              filters.nonStopOnly && styles.quickPillActive,
            ]}>
            <Ionicons
              name="flash"
              size={12}
              color={filters.nonStopOnly ? '#080808' : Colors.primary}
            />
            <Text
              style={[
                styles.quickPillText,
                filters.nonStopOnly && styles.quickPillTextActive,
              ]}>
              Non-Stop
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleQuickFilter('cheapest')}
            style={[
              styles.quickPill,
              sort === 'cheapest' && styles.quickPillActive,
            ]}>
            <Ionicons
              name="pricetag-outline"
              size={12}
              color={sort === 'cheapest' ? '#080808' : Colors.primary}
            />
            <Text
              style={[
                styles.quickPillText,
                sort === 'cheapest' && styles.quickPillTextActive,
              ]}>
              Cheapest
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleQuickFilter('fastest')}
            style={[
              styles.quickPill,
              sort === 'fastest' && styles.quickPillActive,
            ]}>
            <Ionicons
              name="speedometer-outline"
              size={12}
              color={sort === 'fastest' ? '#080808' : Colors.primary}
            />
            <Text
              style={[
                styles.quickPillText,
                sort === 'fastest' && styles.quickPillTextActive,
              ]}>
              Fastest
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowFilterModal(true)}
            style={styles.quickPillMore}>
            <Ionicons name="filter" size={12} color={Colors.textSecondary} />
            <Text style={styles.quickPillMoreText}>All Filters</Text>
          </TouchableOpacity>
        </View>

        {/* Results Body */}
        {loading ? (
          <View style={styles.loaderContainer}>
            <GoldenLoader message="Scanning Royal Flights & Live Availability..." />
          </View>
        ) : flights.length === 0 ? (
          <GoldenEmptyState
            icon="airplane-outline"
            title="No Flights Found"
            description="No scheduled royal flights match your exact filters. Try relaxing your airline or departure time preferences."
            actionTitle="Reset Filters"
            onAction={() => {
              setFilters({ nonStopOnly: false, selectedAirline: 'all', departureWindow: 'all' });
              setSort('best');
              loadFlights('best', { nonStopOnly: false, selectedAirline: 'all', departureWindow: 'all' });
            }}
          />
        ) : (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            <Text style={styles.resultsCount}>
              {flights.length} Royal Flight{flights.length > 1 ? 's' : ''} Available
            </Text>

            {flights.map((flight) => {
              const price = flight.pricing[travelClass] || flight.pricing.economy;
              const seatsLeft = flight.availableSeats[travelClass] || 4;
              const isGoldenWing = flight.airline.code === 'GW';

              return (
                <TouchableOpacity
                  key={flight.id}
                  onPress={() => handleSelectFlight(flight)}
                  activeOpacity={0.88}
                  style={[
                    styles.flightCard,
                    isGoldenWing && styles.flightCardGoldenWing,
                  ]}>
                  <LinearGradient
                    colors={
                      isGoldenWing
                        ? ['#201E17', '#151515', '#0E0E0A']
                        : ['#181818', '#131313']
                    }
                    style={styles.cardGradient}>
                    {/* Airline Header */}
                    <View style={styles.cardTop}>
                      <View style={styles.airlineRow}>
                        <View
                          style={[
                            styles.airlineIconBadge,
                            isGoldenWing && styles.airlineIconBadgeGold,
                          ]}>
                          <Ionicons
                            name="airplane"
                            size={16}
                            color={isGoldenWing ? '#080808' : Colors.primary}
                          />
                        </View>
                        <View>
                          <Text style={styles.airlineName}>{flight.airline.name}</Text>
                          <Text style={styles.flightCode}>
                            {flight.flightNumber} • {flight.aircraft.model}
                          </Text>
                        </View>
                      </View>

                      {isGoldenWing ? (
                        <View style={styles.flagshipBadge}>
                          <Ionicons name="diamond" size={10} color="#080808" />
                          <Text style={styles.flagshipText}>FLAGSHIP</Text>
                        </View>
                      ) : (
                        <View style={styles.seatsBadge}>
                          <Text style={styles.seatsText}>{seatsLeft} seats left</Text>
                        </View>
                      )}
                    </View>

                    {/* Flight Times & Route */}
                    <View style={styles.routeRow}>
                      <View>
                        <Text style={styles.timeText}>
                          {formatFlightTime(flight.departure.time)}
                        </Text>
                        <Text style={styles.codeText}>{flight.departure.airport.code}</Text>
                        <Text style={styles.cityText}>{flight.departure.airport.city}</Text>
                      </View>

                      <View style={styles.flightDurationBlock}>
                        <Text style={styles.durationText}>
                          {formatDuration(flight.durationMinutes)}
                        </Text>
                        <View style={styles.trackLine}>
                          <View style={styles.trackDot} />
                          <View style={styles.line} />
                          <Ionicons name="airplane" size={14} color={Colors.primary} />
                          <View style={styles.line} />
                          <View style={styles.trackDot} />
                        </View>
                        <Text style={styles.stopText}>
                          {flight.stops === 0
                            ? 'Non-stop'
                            : `${flight.stops} stop (${flight.layovers?.[0]?.airport.code || 'Layover'})`}
                        </Text>
                      </View>

                      <View style={styles.alignRight}>
                        <Text style={styles.timeText}>
                          {formatFlightTime(flight.arrival.time)}
                        </Text>
                        <Text style={styles.codeText}>{flight.arrival.airport.code}</Text>
                        <Text style={styles.cityText}>{flight.arrival.airport.city}</Text>
                      </View>
                    </View>

                    {/* Card Footer: Price & CTA */}
                    <View style={styles.cardBottom}>
                      <View>
                        <Text style={styles.perPassengerLabel}>
                          {travelClass.replace('_', ' ').toUpperCase()} FARE
                        </Text>
                        <Text style={styles.priceText}>{formatCurrency(price)}</Text>
                      </View>

                      <View style={styles.selectButton}>
                        <Text style={styles.selectButtonText}>View Details</Text>
                        <Ionicons name="arrow-forward" size={14} color="#080808" />
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}
      </View>

      {/* Filter & Sort Modal */}
      <FlightFilterModal
        visible={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        currentSort={sort}
        currentFilters={filters}
        onApply={(newSort, newFilters) => {
          setSort(newSort);
          setFilters(newFilters);
          loadFlights(newSort, newFilters);
        }}
        onReset={() => {
          setSort('best');
          setFilters({ nonStopOnly: false, selectedAirline: 'all', departureWindow: 'all' });
          loadFlights('best', { nonStopOnly: false, selectedAirline: 'all', departureWindow: 'all' });
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#0A0A0A',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    flex: 1,
    marginHorizontal: Spacing.md,
  },
  routeHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  headerRoute: {
    ...Typography.title,
    color: Colors.text,
    fontWeight: '800',
  },
  headerSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
    marginTop: 2,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickFiltersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#0D0D0D',
  },
  quickPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  quickPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  quickPillText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '700',
    fontSize: 11,
  },
  quickPillTextActive: {
    color: '#080808',
  },
  quickPillMore: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    gap: 4,
  },
  quickPillMoreText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 11,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
  },
  resultsCount: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  flightCard: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  flightCardGoldenWing: {
    borderColor: 'rgba(212, 175, 55, 0.4)',
  },
  cardGradient: {
    padding: Spacing.base,
    gap: Spacing.base,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  airlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  airlineIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  airlineIconBadgeGold: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryLight,
  },
  airlineName: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '700',
  },
  flightCode: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  flagshipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.pill,
    gap: 3,
  },
  flagshipText: {
    ...Typography.caption,
    color: '#080808',
    fontSize: 9,
    fontWeight: '800',
  },
  seatsBadge: {
    backgroundColor: 'rgba(255, 159, 10, 0.12)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: 'rgba(255, 159, 10, 0.3)',
  },
  seatsText: {
    ...Typography.caption,
    color: Colors.warning,
    fontSize: 10,
    fontWeight: '600',
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  timeText: {
    ...Typography.h2,
    color: Colors.text,
  },
  codeText: {
    ...Typography.bodySmall,
    color: Colors.primary,
    fontWeight: '700',
  },
  cityText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  flightDurationBlock: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
  durationText: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  trackLine: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  trackDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.4)',
    marginHorizontal: 4,
  },
  stopText: {
    ...Typography.caption,
    color: Colors.primary,
    marginTop: 4,
    fontSize: 10,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: Spacing.md,
  },
  perPassengerLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
  },
  priceText: {
    ...Typography.title,
    color: Colors.primary,
    fontWeight: '800',
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: 4,
  },
  selectButtonText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '700',
  },
});
