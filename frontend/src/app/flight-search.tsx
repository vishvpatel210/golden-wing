import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

export default function FlightSearchScreen() {
  const router = useRouter();
  const { searchParams, setSelectedFlight } = useBookingStore();

  const handleSelectFlight = () => {
    // Provide active mock flight selection
    setSelectedFlight({
      id: 'fl_gw_104',
      flightNumber: 'GW-104',
      airline: {
        name: 'GoldenWing Royal Flagship',
        code: 'GW',
        logo: '',
      },
      aircraft: {
        model: 'Boeing 777-X Royal Suite',
      },
      departure: {
        airport: searchParams.origin,
        time: `${searchParams.departureDate}T08:30:00.000Z`,
        terminal: '3',
        gate: 'A12',
      },
      arrival: {
        airport: searchParams.destination,
        time: `${searchParams.departureDate}T13:45:00.000Z`,
        terminal: '5',
        gate: 'B04',
      },
      durationMinutes: 435,
      stops: 0,
      pricing: {
        economy: 850,
        premium_economy: 1350,
        business: 2450,
        first: 4200,
      },
      availableSeats: {
        economy: 18,
        premium_economy: 8,
        business: 4,
        first: 2,
      },
      baggage: {
        cabinKg: 14,
        checkInKg: 40,
      },
      policies: {
        cancellation: 'Free cancellation up to 24 hours before departure.',
        refund: '100% instant refund to original payment method.',
        reschedule: 'Zero change fee for GoldenWing Club members.',
      },
    });

    router.push('/flight-details');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#141108', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        {/* Navigation Bar */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            hitSlop={10}>
            <Ionicons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>

          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerRoute}>
              {searchParams.origin.code} → {searchParams.destination.code}
            </Text>
            <Text style={styles.headerSub}>
              {searchParams.departureDate} • {searchParams.passengers.adults} Passenger • {searchParams.travelClass}
            </Text>
          </View>

          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Flight Card Sample */}
          <TouchableOpacity
            onPress={handleSelectFlight}
            activeOpacity={0.88}
            style={styles.flightCard}>
            <LinearGradient
              colors={['#1F1D17', '#141414']}
              style={styles.cardGradient}>
              {/* Airline & Aircraft Header */}
              <View style={styles.cardTop}>
                <View style={styles.airlineRow}>
                  <View style={styles.airlineIconBadge}>
                    <Ionicons name="airplane" size={16} color="#080808" />
                  </View>
                  <View>
                    <Text style={styles.airlineName}>GoldenWing Royal Flagship</Text>
                    <Text style={styles.flightCode}>GW-104 • Boeing 777-X</Text>
                  </View>
                </View>

                <View style={styles.fastestBadge}>
                  <Ionicons name="flash" size={12} color="#080808" />
                  <Text style={styles.fastestText}>FASTEST</Text>
                </View>
              </View>

              {/* Timing & Route */}
              <View style={styles.routeRow}>
                <View>
                  <Text style={styles.timeText}>08:30</Text>
                  <Text style={styles.codeText}>{searchParams.origin.code}</Text>
                  <Text style={styles.cityText}>{searchParams.origin.city}</Text>
                </View>

                <View style={styles.flightDurationBlock}>
                  <Text style={styles.durationText}>7h 15m</Text>
                  <View style={styles.trackLine}>
                    <View style={styles.trackDot} />
                    <View style={styles.line} />
                    <Ionicons name="airplane" size={14} color={Colors.primary} />
                    <View style={styles.line} />
                    <View style={styles.trackDot} />
                  </View>
                  <Text style={styles.directText}>Direct Non-stop</Text>
                </View>

                <View style={styles.alignRight}>
                  <Text style={styles.timeText}>13:45</Text>
                  <Text style={styles.codeText}>{searchParams.destination.code}</Text>
                  <Text style={styles.cityText}>{searchParams.destination.city}</Text>
                </View>
              </View>

              {/* Card Footer: Price & CTA */}
              <View style={styles.cardBottom}>
                <View>
                  <Text style={styles.perPassengerLabel}>STARTING FROM</Text>
                  <Text style={styles.priceText}>$2,450</Text>
                </View>

                <View style={styles.selectButton}>
                  <Text style={styles.selectButtonText}>Select Flight</Text>
                  <Ionicons name="arrow-forward" size={14} color="#080808" />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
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
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    borderBottomWidth: 1,
    borderColor: Colors.border,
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
  headerRoute: {
    ...Typography.title,
    color: Colors.text,
  },
  headerSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 11,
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
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
  },
  flightCard: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    marginBottom: Spacing.base,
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
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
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
  fastestBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.pill,
    gap: 3,
  },
  fastestText: {
    ...Typography.caption,
    color: '#080808',
    fontSize: 9,
    fontWeight: '800',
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
    ...Typography.h3,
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
  directText: {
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
    fontSize: 10,
    letterSpacing: 1,
  },
  priceText: {
    ...Typography.title,
    color: Colors.primary,
    fontWeight: '700',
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
