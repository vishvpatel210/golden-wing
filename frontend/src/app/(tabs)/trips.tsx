import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useRouter } from 'expo-router';

type TripTab = 'upcoming' | 'completed' | 'cancelled';

export default function MyTripsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TripTab>('upcoming');

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#141108', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSub}>FLIGHT ITINERARY</Text>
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

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Sample Upcoming Trip Card */}
          {activeTab === 'upcoming' ? (
            <View style={styles.tripCard}>
              <LinearGradient
                colors={['#1C1A14', '#141414']}
                style={styles.cardGradient}>
                <View style={styles.cardTop}>
                  <View style={styles.airlineBadge}>
                    <Ionicons name="airplane" size={16} color={Colors.primary} />
                    <Text style={styles.airlineName}>GoldenWing Royal • GW-104</Text>
                  </View>
                  <View style={styles.statusPill}>
                    <Text style={styles.statusText}>CONFIRMED</Text>
                  </View>
                </View>

                {/* Route */}
                <View style={styles.routeRow}>
                  <View>
                    <Text style={styles.airportCode}>DXB</Text>
                    <Text style={styles.airportCity}>Dubai</Text>
                    <Text style={styles.flightTime}>08:30 AM</Text>
                  </View>

                  <View style={styles.flightLineContainer}>
                    <Text style={styles.durationText}>7h 45m</Text>
                    <View style={styles.flightLine}>
                      <View style={styles.dotLeft} />
                      <View style={styles.line} />
                      <Ionicons name="airplane" size={14} color={Colors.primary} />
                      <View style={styles.line} />
                      <View style={styles.dotRight} />
                    </View>
                    <Text style={styles.nonStopText}>Non-stop • First Suite</Text>
                  </View>

                  <View style={styles.alignRight}>
                    <Text style={styles.airportCode}>LHR</Text>
                    <Text style={styles.airportCity}>London</Text>
                    <Text style={styles.flightTime}>01:15 PM</Text>
                  </View>
                </View>

                {/* Action Footer */}
                <View style={styles.cardFooter}>
                  <View>
                    <Text style={styles.pnrLabel}>BOOKING REF (PNR)</Text>
                    <Text style={styles.pnrValue}>GW8921X</Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => router.push('/booking-confirmation')}
                    style={styles.viewPassButton}>
                    <Text style={styles.viewPassText}>Boarding Pass</Text>
                    <Ionicons name="chevron-forward" size={14} color="#080808" />
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="ticket-outline" size={48} color={Colors.textMuted} />
              <Text style={styles.emptyTitle}>No {activeTab} bookings</Text>
              <Text style={styles.emptySubtitle}>
                Your past travel history and flight receipts will appear here.
              </Text>
            </View>
          )}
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    marginBottom: Spacing.base,
  },
  headerSub: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '700',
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
    padding: 4,
    marginBottom: Spacing.lg,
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
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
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
  airlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  airlineName: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '600',
  },
  statusPill: {
    backgroundColor: Colors.successBackground,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: 'rgba(52, 199, 89, 0.3)',
  },
  statusText: {
    ...Typography.caption,
    color: Colors.success,
    fontSize: 10,
    fontWeight: '700',
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  airportCode: {
    ...Typography.h2,
    color: Colors.text,
  },
  airportCity: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  flightTime: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  flightLineContainer: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
  durationText: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  flightLine: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  dotLeft: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  dotRight: {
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
  nonStopText: {
    ...Typography.caption,
    color: Colors.primary,
    marginTop: 4,
    fontSize: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: Spacing.md,
  },
  pnrLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  pnrValue: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '700',
    letterSpacing: 1,
  },
  viewPassButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    gap: 4,
  },
  viewPassText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxxl,
    gap: Spacing.sm,
  },
  emptyTitle: {
    ...Typography.title,
    color: Colors.text,
  },
  emptySubtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 240,
  },
});
