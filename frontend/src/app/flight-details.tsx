import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

export default function FlightDetailsScreen() {
  const router = useRouter();
  const { selectedFlight, searchParams } = useBookingStore();

  const flight = selectedFlight || {
    flightNumber: 'GW-104',
    airline: { name: 'GoldenWing Royal Flagship' },
    aircraft: { model: 'Boeing 777-X Royal Suite' },
    departure: { airport: searchParams.origin, time: '2026-11-18T08:30:00Z', terminal: '3', gate: 'A12' },
    arrival: { airport: searchParams.destination, time: '2026-11-18T13:45:00Z', terminal: '5', gate: 'B04' },
    durationMinutes: 435,
    pricing: { business: 2450 },
    baggage: { cabinKg: 14, checkInKg: 40 },
    policies: {
      cancellation: 'Free cancellation up to 24 hours prior to departure.',
      refund: '100% instant refund guarantee.',
      reschedule: 'Zero change fee for GoldenWing Club members.',
    },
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
          <Text style={styles.headerTitle}>Flight Details</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Main Flight Overview Card */}
          <View style={styles.card}>
            <LinearGradient
              colors={['#1C1A14', '#141414']}
              style={styles.cardGradient}>
              <View style={styles.cardTop}>
                <View>
                  <Text style={styles.airlineName}>{flight.airline.name}</Text>
                  <Text style={styles.aircraftText}>{flight.aircraft.model} • {flight.flightNumber}</Text>
                </View>
                <View style={styles.classPill}>
                  <Text style={styles.classText}>FIRST / BUSINESS</Text>
                </View>
              </View>

              {/* Route */}
              <View style={styles.routeRow}>
                <View>
                  <Text style={styles.timeText}>08:30</Text>
                  <Text style={styles.codeText}>{flight.departure.airport.code}</Text>
                  <Text style={styles.cityText}>{flight.departure.airport.city}</Text>
                  <Text style={styles.terminalText}>Terminal {flight.departure.terminal}</Text>
                </View>

                <View style={styles.durationBlock}>
                  <Text style={styles.durationText}>7h 15m</Text>
                  <Ionicons name="airplane" size={16} color={Colors.primary} />
                  <Text style={styles.nonStopText}>Non-stop</Text>
                </View>

                <View style={styles.alignRight}>
                  <Text style={styles.timeText}>13:45</Text>
                  <Text style={styles.codeText}>{flight.arrival.airport.code}</Text>
                  <Text style={styles.cityText}>{flight.arrival.airport.city}</Text>
                  <Text style={styles.terminalText}>Terminal {flight.arrival.terminal}</Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Baggage Allowance */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>BAGGAGE INCLUDED</Text>
            <View style={styles.detailBox}>
              <View style={styles.detailRow}>
                <Ionicons name="briefcase-outline" size={20} color={Colors.primary} />
                <View style={styles.detailTextCol}>
                  <Text style={styles.detailHeading}>Cabin Baggage</Text>
                  <Text style={styles.detailSub}>Up to {flight.baggage.cabinKg} kg included per guest</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Ionicons name="archive-outline" size={20} color={Colors.primary} />
                <View style={styles.detailTextCol}>
                  <Text style={styles.detailHeading}>Check-In Luggage</Text>
                  <Text style={styles.detailSub}>Up to {flight.baggage.checkInKg} kg premium allowance</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Policies */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>POLICIES & GUARANTEES</Text>
            <View style={styles.detailBox}>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
                <Text style={styles.policyText}>{flight.policies.cancellation}</Text>
              </View>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
                <Text style={styles.policyText}>{flight.policies.refund}</Text>
              </View>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
                <Text style={styles.policyText}>{flight.policies.reschedule}</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.totalPriceLabel}>TOTAL FARE</Text>
            <Text style={styles.totalPrice}>$2,450</Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push('/passenger-info')}
            activeOpacity={0.85}
            style={styles.proceedButton}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#B38F1F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.proceedGradient}>
              <Text style={styles.proceedText}>Passenger Details</Text>
              <Ionicons name="arrow-forward" size={16} color="#080808" />
            </LinearGradient>
          </TouchableOpacity>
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
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  card: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderGold,
  },
  cardGradient: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  airlineName: {
    ...Typography.title,
    color: Colors.text,
  },
  aircraftText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  classPill: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.borderGold,
  },
  classText: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '700',
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  timeText: {
    ...Typography.h2,
    color: Colors.text,
  },
  codeText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '700',
  },
  cityText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  terminalText: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
    fontSize: 10,
  },
  durationBlock: {
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  nonStopText: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
  },
  section: {
    gap: Spacing.xs,
  },
  sectionTitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    marginLeft: 4,
  },
  detailBox: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  detailTextCol: {
    flex: 1,
  },
  detailHeading: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  detailSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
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
  totalPriceLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  totalPrice: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '700',
  },
  proceedButton: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  proceedGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    gap: Spacing.xs,
  },
  proceedText: {
    ...Typography.button,
    color: '#080808',
    fontWeight: '700',
  },
});
