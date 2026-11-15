import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { formatCurrency, formatDuration, formatFlightTime, formatFlightDate } from '@/utils/formatters';
import { GoldenButton } from '@/components/common/GoldenButton';
import { GoldenBadge } from '@/components/common/GoldenBadge';

export default function FlightDetailsScreen() {
  const router = useRouter();
  const { selectedFlight, searchParams } = useBookingStore();

  const [isSaved, setIsSaved] = useState(false);

  // Fallback if accessed directly
  const flight = selectedFlight || {
    id: 'fl_gw_101',
    flightNumber: 'GW-101',
    airline: {
      name: 'GoldenWing Royal Flagship',
      code: 'GW',
      logo: '',
    },
    aircraft: {
      model: 'Boeing 777-9X Royal Suite',
      registration: 'GW-A779',
    },
    departure: {
      airport: searchParams.origin,
      time: `${searchParams.departureDate}T07:30:00.000Z`,
      terminal: '3 (Royal Wings)',
      gate: 'A12',
    },
    arrival: {
      airport: searchParams.destination,
      time: `${searchParams.departureDate}T12:45:00.000Z`,
      terminal: '5 (Privilege Concourse)',
      gate: 'B08',
    },
    durationMinutes: 435,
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
      cancellation: 'Free cancellation up to 24h prior to departure with instant 100% refund.',
      refund: 'Full refund to original payment source with zero processing fees.',
      reschedule: 'Complimentary rescheduling up to 4 hours before departure.',
    },
  };

  const travelClass = searchParams.travelClass;
  const basePrice = flight.pricing[travelClass] || flight.pricing.business;
  const taxes = Math.round(basePrice * 0.08);
  const securityCharges = 45;
  const totalFare = basePrice + taxes + securityCharges;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out GoldenWing Royal Flight ${flight.flightNumber}: ${flight.departure.airport.city} (${flight.departure.airport.code}) to ${flight.arrival.airport.city} (${flight.arrival.airport.code}) on ${formatFlightDate(flight.departure.time)}!`,
      });
    } catch (e) {
      console.warn('Share error:', e);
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

          <Text style={styles.headerTitle}>Flight Itinerary</Text>

          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => setIsSaved(!isSaved)}
              style={styles.iconButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={Colors.primary}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleShare}
              style={styles.iconButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
              <Ionicons name="share-outline" size={20} color={Colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Main Flight Overview Card */}
          <View style={styles.card}>
            <LinearGradient
              colors={['#221F17', '#161616', '#0E0E0A']}
              style={styles.cardGradient}>
              {/* Airline & Status Bar */}
              <View style={styles.cardTop}>
                <View style={styles.airlineRow}>
                  <View style={styles.airlineBadge}>
                    <Ionicons name="airplane" size={18} color="#080808" />
                  </View>
                  <View>
                    <Text style={styles.airlineName}>{flight.airline.name}</Text>
                    <Text style={styles.aircraftSub}>
                      {flight.aircraft.model} • {flight.flightNumber}
                    </Text>
                  </View>
                </View>

                <GoldenBadge
                  label={travelClass.replace('_', ' ').toUpperCase()}
                  variant="gold"
                />
              </View>

              {/* Date Header */}
              <View style={styles.flightDateRow}>
                <Ionicons name="calendar-outline" size={14} color={Colors.primary} />
                <Text style={styles.flightDateText}>
                  {formatFlightDate(flight.departure.time)}
                </Text>
              </View>

              {/* Route Trajectory */}
              <View style={styles.routeRow}>
                {/* Departure */}
                <View style={styles.airportCol}>
                  <Text style={styles.timeText}>
                    {formatFlightTime(flight.departure.time)}
                  </Text>
                  <Text style={styles.codeText}>{flight.departure.airport.code}</Text>
                  <Text style={styles.cityText}>{flight.departure.airport.city}</Text>
                  <Text style={styles.airportFullName} numberOfLines={1}>
                    {flight.departure.airport.name}
                  </Text>
                  {flight.departure.terminal && (
                    <Text style={styles.terminalText}>
                      Terminal {flight.departure.terminal}
                    </Text>
                  )}
                  {flight.departure.gate && (
                    <Text style={styles.gateText}>Gate {flight.departure.gate}</Text>
                  )}
                </View>

                {/* Duration Line */}
                <View style={styles.flightLineCol}>
                  <Text style={styles.durationText}>
                    {formatDuration(flight.durationMinutes)}
                  </Text>
                  <View style={styles.trackLine}>
                    <View style={styles.trackDot} />
                    <View style={styles.line} />
                    <Ionicons name="airplane" size={16} color={Colors.primary} />
                    <View style={styles.line} />
                    <View style={styles.trackDot} />
                  </View>
                  <Text style={styles.stopsBadge}>
                    {flight.stops === 0 ? 'Non-Stop Direct' : `${flight.stops} Stop Layover`}
                  </Text>
                </View>

                {/* Arrival */}
                <View style={[styles.airportCol, styles.alignRight]}>
                  <Text style={styles.timeText}>
                    {formatFlightTime(flight.arrival.time)}
                  </Text>
                  <Text style={styles.codeText}>{flight.arrival.airport.code}</Text>
                  <Text style={styles.cityText}>{flight.arrival.airport.city}</Text>
                  <Text style={styles.airportFullName} numberOfLines={1}>
                    {flight.arrival.airport.name}
                  </Text>
                  {flight.arrival.terminal && (
                    <Text style={styles.terminalText}>
                      Terminal {flight.arrival.terminal}
                    </Text>
                  )}
                  {flight.arrival.gate && (
                    <Text style={styles.gateText}>Gate {flight.arrival.gate}</Text>
                  )}
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Layover Card (If multi-stop) */}
          {flight.layovers && flight.layovers.length > 0 && (
            <View style={styles.layoverCard}>
              <View style={styles.layoverHeader}>
                <Ionicons name="time-outline" size={18} color={Colors.warning} />
                <Text style={styles.layoverTitle}>
                  Layover in {flight.layovers[0].airport.city} ({flight.layovers[0].airport.code})
                </Text>
              </View>
              <Text style={styles.layoverDesc}>
                Duration: {formatDuration(flight.layovers[0].durationMinutes)} • No aircraft change required.
              </Text>
            </View>
          )}

          {/* Onboard Amenities & Aircraft Details */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionHeading}>ONBOARD ROYAL PRIVILEGES</Text>
            <View style={styles.amenitiesGrid}>
              <View style={styles.amenityItem}>
                <Ionicons name="bed-outline" size={20} color={Colors.primary} />
                <Text style={styles.amenityTitle}>Lie-Flat Suite</Text>
                <Text style={styles.amenitySub}>Fully flat private double suite</Text>
              </View>
              <View style={styles.amenityItem}>
                <Ionicons name="wifi-outline" size={20} color={Colors.primary} />
                <Text style={styles.amenityTitle}>Satellite Wi-Fi</Text>
                <Text style={styles.amenitySub}>High-speed unlimited connection</Text>
              </View>
              <View style={styles.amenityItem}>
                <Ionicons name="restaurant-outline" size={20} color={Colors.primary} />
                <Text style={styles.amenityTitle}>Chef Dining</Text>
                <Text style={styles.amenitySub}>Curated gourmet multi-course</Text>
              </View>
              <View style={styles.amenityItem}>
                <Ionicons name="tv-outline" size={20} color={Colors.primary} />
                <Text style={styles.amenityTitle}>4K Display</Text>
                <Text style={styles.amenitySub}>32" OLED private screen</Text>
              </View>
            </View>
          </View>

          {/* Baggage Allowance */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionHeading}>BAGGAGE PRIVILEGES</Text>
            <View style={styles.baggageRow}>
              <View style={styles.baggageItem}>
                <Ionicons name="briefcase-outline" size={22} color={Colors.primary} />
                <View>
                  <Text style={styles.baggageTitle}>Cabin Luggage</Text>
                  <Text style={styles.baggageSub}>
                    Up to {flight.baggage.cabinKg} kg + Personal laptop bag
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.baggageItem}>
                <Ionicons name="archive-outline" size={22} color={Colors.primary} />
                <View>
                  <Text style={styles.baggageTitle}>Checked Baggage</Text>
                  <Text style={styles.baggageSub}>
                    Up to {flight.baggage.checkInKg} kg allowance with Priority Handling
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Policies & Guarantees */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionHeading}>CANCELLATION & RESCHEDULING</Text>
            <View style={styles.policiesList}>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
                <Text style={styles.policyText}>{flight.policies.cancellation}</Text>
              </View>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
                <Text style={styles.policyText}>{flight.policies.refund}</Text>
              </View>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
                <Text style={styles.policyText}>{flight.policies.reschedule}</Text>
              </View>
            </View>
          </View>

          {/* Detailed Fare Breakdown */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionHeading}>FARE BREAKDOWN</Text>
            <View style={styles.fareList}>
              <View style={styles.fareRow}>
                <Text style={styles.fareLabel}>
                  Base Airfare ({travelClass.replace('_', ' ').toUpperCase()})
                </Text>
                <Text style={styles.fareValue}>{formatCurrency(basePrice)}</Text>
              </View>
              <View style={styles.fareRow}>
                <Text style={styles.fareLabel}>Aviation & Terminal Taxes</Text>
                <Text style={styles.fareValue}>{formatCurrency(taxes)}</Text>
              </View>
              <View style={styles.fareRow}>
                <Text style={styles.fareLabel}>Security & Port Authority Fees</Text>
                <Text style={styles.fareValue}>{formatCurrency(securityCharges)}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.fareTotalRow}>
                <Text style={styles.fareTotalLabel}>Total Fare (1 Guest)</Text>
                <Text style={styles.fareTotalValue}>{formatCurrency(totalFare)}</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.bottomLabel}>TOTAL FOR 1 GUEST</Text>
            <Text style={styles.bottomPrice}>{formatCurrency(totalFare)}</Text>
          </View>

          <GoldenButton
            title="Continue to Guests"
            onPress={() => router.push('/passenger-info')}
            rightIcon="arrow-forward"
            size="md"
            style={{ width: 'auto', minWidth: 190 }}
            fullWidth={false}
          />
        </View>
      </View>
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
    justifyContent: 'space-between',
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
  headerTitle: {
    ...Typography.title,
    color: Colors.text,
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
  },
  card: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderGold,
  },
  cardGradient: {
    padding: Spacing.lg,
    gap: Spacing.md,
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
  airlineBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  airlineName: {
    ...Typography.body,
    fontWeight: '800',
    color: Colors.text,
  },
  aircraftSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
    marginTop: 1,
  },
  flightDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
    alignSelf: 'flex-start',
  },
  flightDateText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 11,
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: Spacing.xs,
  },
  airportCol: {
    flex: 1,
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  timeText: {
    ...Typography.h1,
    color: Colors.text,
  },
  codeText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cityText: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '600',
  },
  airportFullName: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
    marginTop: 2,
  },
  terminalText: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  gateText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 10,
  },
  flightLineCol: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: Spacing.xs,
    marginTop: Spacing.xs,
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
  stopsBadge: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
    marginTop: 4,
  },
  layoverCard: {
    backgroundColor: 'rgba(255, 159, 10, 0.1)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 159, 10, 0.3)',
    padding: Spacing.base,
    gap: 4,
  },
  layoverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  layoverTitle: {
    ...Typography.bodySmall,
    color: Colors.warning,
    fontWeight: '700',
  },
  layoverDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  sectionCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.sm,
  },
  sectionHeading: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    fontWeight: '800',
    fontSize: 10,
    marginBottom: 2,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  amenityItem: {
    width: '48%',
    backgroundColor: Colors.inputBackground,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 2,
  },
  amenityTitle: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 2,
  },
  amenitySub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
    lineHeight: 14,
  },
  baggageRow: {
    gap: Spacing.md,
  },
  baggageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  baggageTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  baggageSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  policiesList: {
    gap: Spacing.sm,
  },
  policyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  policyText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
  fareList: {
    gap: Spacing.xs,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  fareLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  fareValue: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: Spacing.xs,
  },
  fareTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 2,
  },
  fareTotalLabel: {
    ...Typography.body,
    fontWeight: '800',
    color: Colors.text,
  },
  fareTotalValue: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '800',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    backgroundColor: '#0D0D0D',
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  bottomLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
  },
  bottomPrice: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '800',
  },
});
