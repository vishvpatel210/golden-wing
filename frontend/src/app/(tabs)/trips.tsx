import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { bookingService } from '@/services/bookingService';
import { formatCurrency } from '@/utils/formatters';
import { GoldenEmptyState } from '@/components/common/GoldenEmptyState';
import { GoldenBadge } from '@/components/common/GoldenBadge';

type TripTab = 'upcoming' | 'completed' | 'cancelled';

interface TripItem {
  id: string;
  pnr: string;
  flightNumber: string;
  airline: string;
  aircraft: string;
  origin: { code: string; city: string; terminal: string };
  destination: { code: string; city: string; terminal: string };
  departureTime: string;
  arrivalTime: string;
  departureDate: string;
  duration: string;
  guestName: string;
  seat: string;
  fare: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  refundStatus?: string;
}

const INITIAL_TRIPS: TripItem[] = [
  {
    id: 'tr_01',
    pnr: 'GW8921X',
    flightNumber: 'GW-101',
    airline: 'GoldenWing Royal Flagship',
    aircraft: 'Boeing 777-9X',
    origin: { code: 'DXB', city: 'Dubai', terminal: '3' },
    destination: { code: 'LHR', city: 'London', terminal: '5' },
    departureTime: '07:30 AM',
    arrivalTime: '12:45 PM',
    departureDate: '18 Nov 2026',
    duration: '7h 15m',
    guestName: 'Alexander Wright',
    seat: '2A (Suite)',
    fare: 2450,
    status: 'upcoming',
  },
  {
    id: 'tr_02',
    pnr: 'GW4019H',
    flightNumber: 'GW-204',
    airline: 'GoldenWing Royal Express',
    aircraft: 'Airbus A350-1000',
    origin: { code: 'HND', city: 'Tokyo', terminal: '3' },
    destination: { code: 'DXB', city: 'Dubai', terminal: '3' },
    departureTime: '10:00 PM',
    arrivalTime: '05:30 AM',
    departureDate: '12 Oct 2026',
    duration: '10h 30m',
    guestName: 'Alexander Wright',
    seat: '1F (Suite)',
    fare: 2890,
    status: 'completed',
  },
];

export default function MyTripsScreen() {
  const router = useRouter();
  const { currentBooking } = useBookingStore();
  const [activeTab, setActiveTab] = useState<TripTab>('upcoming');
  const [trips, setTrips] = useState<TripItem[]>(INITIAL_TRIPS);

  // Sync currentBooking if created in Phase 6
  React.useEffect(() => {
    if (currentBooking) {
      setTrips((prev) => {
        const exists = prev.some((t) => t.pnr === currentBooking.pnr);
        if (exists) return prev;
        const newTrip: TripItem = {
          id: currentBooking.id,
          pnr: currentBooking.pnr,
          flightNumber: currentBooking.flight?.flightNumber || 'GW-101',
          airline: currentBooking.flight?.airline?.name || 'GoldenWing Royal Flagship',
          aircraft: currentBooking.flight?.aircraft?.model || 'Boeing 777-9X',
          origin: {
            code: currentBooking.flight?.departure?.airport?.code || 'DXB',
            city: currentBooking.flight?.departure?.airport?.city || 'Dubai',
            terminal: currentBooking.flight?.departure?.terminal || '3',
          },
          destination: {
            code: currentBooking.flight?.arrival?.airport?.code || 'LHR',
            city: currentBooking.flight?.arrival?.airport?.city || 'London',
            terminal: currentBooking.flight?.arrival?.terminal || '5',
          },
          departureTime: '07:30 AM',
          arrivalTime: '12:45 PM',
          departureDate: currentBooking.flight?.departure?.time?.split('T')[0] || '18 Nov 2026',
          duration: '7h 15m',
          guestName: currentBooking.passengers?.[0]?.firstName
            ? `${currentBooking.passengers[0].firstName} ${currentBooking.passengers[0].lastName}`
            : 'Alexander Wright',
          seat: currentBooking.selectedSeats?.[0]?.number || '2A',
          fare: currentBooking.fare?.totalAmount || 2450,
          status: 'upcoming',
        };
        return [newTrip, ...prev];
      });
    }
  }, [currentBooking]);

  const filteredTrips = trips.filter((t) => t.status === activeTab);

  const handleCancelTrip = (tripId: string, pnr: string) => {
    Alert.alert(
      'Cancel Royal Flight',
      `Are you sure you want to cancel booking ${pnr}? You will receive a 100% instant refund under your GoldenWing Club guarantee.`,
      [
        { text: 'Keep Flight', style: 'cancel' },
        {
          text: 'Confirm Cancellation',
          style: 'destructive',
          onPress: () => {
            bookingService.cancelBooking(tripId).catch(() => {});
            setTrips((prev) =>
              prev.map((t) =>
                t.id === tripId
                  ? {
                      ...t,
                      status: 'cancelled',
                      refundStatus: '100% Refund Approved ($' + t.fare + ')',
                    }
                  : t
              )
            );
            Alert.alert(
              'Cancellation Confirmed',
              'Your booking has been cancelled and full refund has been credited to your original payment method.'
            );
          },
        },
      ]
    );
  };

  const handleReschedule = (pnr: string) => {
    Alert.alert(
      'Reschedule Flight',
      `Please contact your 24/7 Royal Concierge or select a new date for PNR ${pnr} with zero change fee.`,
      [
        { text: 'Dismiss', style: 'cancel' },
        { text: 'Search New Dates', onPress: () => router.push('/(tabs)/index') },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#161309', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSub}>ITINERARIES & BOARDING PASSES</Text>
          <Text style={styles.headerTitle}>My Bookings</Text>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabSelector}>
          {(['upcoming', 'completed', 'cancelled'] as TripTab[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabButton,
                activeTab === tab && styles.activeTabButton,
              ]}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredTrips.length === 0 ? (
          <GoldenEmptyState
            icon="ticket-outline"
            title={`No ${activeTab.toUpperCase()} Flights`}
            description={
              activeTab === 'upcoming'
                ? 'You do not have any upcoming royal flights scheduled. Discover destinations and reserve your suite.'
                : `No flights found in your ${activeTab} history.`
            }
            actionTitle={activeTab === 'upcoming' ? 'Book a Flight' : undefined}
            onAction={activeTab === 'upcoming' ? () => router.push('/(tabs)/index') : undefined}
          />
        ) : (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {filteredTrips.map((item) => (
              <View key={item.id} style={styles.tripCard}>
                <LinearGradient
                  colors={['#201E17', '#151515', '#0E0E0A']}
                  style={styles.cardGradient}>
                  {/* Card Header */}
                  <View style={styles.cardTop}>
                    <View style={styles.airlineBadgeRow}>
                      <Ionicons name="airplane" size={16} color={Colors.primary} />
                      <Text style={styles.airlineText}>
                        {item.airline} • {item.flightNumber}
                      </Text>
                    </View>

                    <GoldenBadge
                      label={
                        item.status === 'upcoming'
                          ? 'CONFIRMED'
                          : item.status === 'completed'
                          ? 'COMPLETED'
                          : 'CANCELLED'
                      }
                      variant={
                        item.status === 'upcoming'
                          ? 'success'
                          : item.status === 'completed'
                          ? 'neutral'
                          : 'danger'
                      }
                      size="sm"
                    />
                  </View>

                  {/* Route Trajectory */}
                  <View style={styles.routeRow}>
                    <View>
                      <Text style={styles.airportCode}>{item.origin.code}</Text>
                      <Text style={styles.airportCity}>{item.origin.city}</Text>
                      <Text style={styles.flightTime}>{item.departureTime}</Text>
                    </View>

                    <View style={styles.durationCol}>
                      <Text style={styles.durationText}>{item.duration}</Text>
                      <View style={styles.trackLine}>
                        <View style={styles.trackDot} />
                        <View style={styles.line} />
                        <Ionicons name="airplane" size={14} color={Colors.primary} />
                        <View style={styles.line} />
                        <View style={styles.trackDot} />
                      </View>
                      <Text style={styles.dateLabel}>{item.departureDate}</Text>
                    </View>

                    <View style={styles.alignRight}>
                      <Text style={styles.airportCode}>{item.destination.code}</Text>
                      <Text style={styles.airportCity}>{item.destination.city}</Text>
                      <Text style={styles.flightTime}>{item.arrivalTime}</Text>
                    </View>
                  </View>

                  {/* Booking Metadata Row */}
                  <View style={styles.metaRow}>
                    <View>
                      <Text style={styles.metaLabel}>GUEST</Text>
                      <Text style={styles.metaValue}>{item.guestName}</Text>
                    </View>
                    <View>
                      <Text style={styles.metaLabel}>SUITE</Text>
                      <Text style={styles.metaValueGold}>{item.seat}</Text>
                    </View>
                    <View style={styles.alignRight}>
                      <Text style={styles.metaLabel}>BOOKING REF (PNR)</Text>
                      <Text style={styles.metaValueGold}>{item.pnr}</Text>
                    </View>
                  </View>

                  {/* Refund status if cancelled */}
                  {item.refundStatus && (
                    <View style={styles.refundBox}>
                      <Ionicons name="information-circle" size={16} color={Colors.success} />
                      <Text style={styles.refundText}>{item.refundStatus}</Text>
                    </View>
                  )}

                  {/* Action Buttons */}
                  <View style={styles.cardActions}>
                    {item.status === 'upcoming' ? (
                      <>
                        <TouchableOpacity
                          onPress={() => router.push('/booking-confirmation')}
                          style={styles.primaryActionButton}>
                          <Ionicons name="qr-code-outline" size={16} color="#080808" />
                          <Text style={styles.primaryActionText}>Boarding Pass</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => handleReschedule(item.pnr)}
                          style={styles.secondaryActionButton}>
                          <Text style={styles.secondaryActionText}>Reschedule</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => handleCancelTrip(item.id, item.pnr)}
                          style={styles.cancelActionButton}>
                          <Ionicons name="close-circle-outline" size={16} color={Colors.danger} />
                        </TouchableOpacity>
                      </>
                    ) : (
                      <TouchableOpacity
                        onPress={() => router.push('/(tabs)/index')}
                        style={styles.rebookButton}>
                        <Ionicons name="repeat" size={16} color={Colors.primary} />
                        <Text style={styles.rebookText}>Book Similar Route</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </LinearGradient>
              </View>
            ))}
          </ScrollView>
        )}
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    marginBottom: Spacing.base,
  },
  headerSub: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '800',
    fontSize: 10,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.text,
    marginTop: 2,
  },
  tabSelector: {
    flexDirection: 'row',
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.pill,
    padding: 3,
    marginBottom: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: BorderRadius.pill,
  },
  activeTabButton: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#080808',
    fontWeight: '800',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.base,
  },
  tripCard: {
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
  airlineBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  airlineText: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '700',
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
  airportCode: {
    ...Typography.h2,
    color: Colors.text,
  },
  airportCity: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  flightTime: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    marginTop: 2,
  },
  durationCol: {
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
  dateLabel: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: Spacing.sm,
  },
  metaLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
  },
  metaValue: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '700',
    marginTop: 1,
  },
  metaValueGold: {
    ...Typography.bodySmall,
    color: Colors.primary,
    fontWeight: '800',
    marginTop: 1,
  },
  refundBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.successBackground,
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  refundText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '700',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  primaryActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: 6,
  },
  primaryActionText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '800',
  },
  secondaryActionButton: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
  },
  secondaryActionText: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '600',
  },
  cancelActionButton: {
    width: 38,
    height: 38,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.dangerBackground,
    borderWidth: 1,
    borderColor: 'rgba(255, 69, 58, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rebookButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    borderRadius: BorderRadius.md,
    gap: 6,
  },
  rebookText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
});
