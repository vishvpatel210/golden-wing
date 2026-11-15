import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { formatCurrency, formatDuration, formatFlightTime, formatFlightDate } from '@/utils/formatters';
import { GoldenButton } from '@/components/common/GoldenButton';
import { GoldenBadge } from '@/components/common/GoldenBadge';

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const { currentBooking, resetBookingFlow, searchParams } = useBookingStore();

  const handleDone = () => {
    resetBookingFlow();
    router.replace('/(tabs)/index');
  };

  const handleDownloadPDF = () => {
    Alert.alert(
      'E-Ticket Downloaded',
      `Official Boarding Pass and E-Ticket PDF for ${pnr} has been saved to your device and dispatched to your email.`
    );
  };

  const booking = currentBooking;
  const flight = booking?.flight;
  const pnr = booking?.pnr || 'GW8921X';
  const bookingRef = booking?.bookingReference || 'GW-ROYAL-8892';
  const primaryGuest = booking?.passengers?.[0] || { firstName: 'Alexander', lastName: 'Wright' };
  const seatNumber = booking?.selectedSeats?.[0]?.number || '2A';
  const totalAmount = booking?.fare?.totalAmount || 2450;

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#161309', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Animated Success Badge */}
          <View style={styles.successIconBadge}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#997E24']}
              style={styles.successGradient}>
              <Ionicons name="checkmark" size={40} color="#080808" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>Reservation Confirmed</Text>
          <Text style={styles.subtitle}>
            Welcome aboard GoldenWing. Your royal flight reservation is verified, paid, and ticketed.
          </Text>

          {/* Luxury E-Ticket Card */}
          <View style={styles.ticketCard}>
            <LinearGradient
              colors={['#221F17', '#161616', '#0E0E0A']}
              style={styles.cardGradient}>
              {/* Ticket Top Header */}
              <View style={styles.ticketHeader}>
                <View>
                  <Text style={styles.brandTitle}>GOLDENWING ROYAL FLEET</Text>
                  <Text style={styles.flightSub}>
                    {flight?.flightNumber || 'GW-101'} • {flight?.aircraft?.model || 'Boeing 777-9X'}
                  </Text>
                </View>

                <View style={styles.pnrContainer}>
                  <Text style={styles.pnrLabel}>BOOKING REF (PNR)</Text>
                  <Text style={styles.pnrValue}>{pnr}</Text>
                </View>
              </View>

              {/* Date Header */}
              <View style={styles.dateBar}>
                <Ionicons name="calendar-outline" size={14} color={Colors.primary} />
                <Text style={styles.dateText}>
                  {flight?.departure?.time
                    ? formatFlightDate(flight.departure.time)
                    : searchParams.departureDate}
                </Text>
              </View>

              {/* Route Summary */}
              <View style={styles.routeRow}>
                <View>
                  <Text style={styles.timeText}>
                    {flight?.departure?.time ? formatFlightTime(flight.departure.time) : '07:30'}
                  </Text>
                  <Text style={styles.codeText}>
                    {flight?.departure?.airport?.code || searchParams.origin.code}
                  </Text>
                  <Text style={styles.cityText}>
                    {flight?.departure?.airport?.city || searchParams.origin.city}
                  </Text>
                  <Text style={styles.terminalText}>
                    Terminal {flight?.departure?.terminal || '3'}
                  </Text>
                </View>

                <View style={styles.flightLineCol}>
                  <Text style={styles.durationText}>
                    {flight?.durationMinutes ? formatDuration(flight.durationMinutes) : '7h 15m'}
                  </Text>
                  <Ionicons name="airplane" size={18} color={Colors.primary} />
                  <GoldenBadge label="FIRST SUITE" variant="gold" size="sm" />
                </View>

                <View style={styles.alignRight}>
                  <Text style={styles.timeText}>
                    {flight?.arrival?.time ? formatFlightTime(flight.arrival.time) : '12:45'}
                  </Text>
                  <Text style={styles.codeText}>
                    {flight?.arrival?.airport?.code || searchParams.destination.code}
                  </Text>
                  <Text style={styles.cityText}>
                    {flight?.arrival?.airport?.city || searchParams.destination.city}
                  </Text>
                  <Text style={styles.terminalText}>
                    Terminal {flight?.arrival?.terminal || '5'}
                  </Text>
                </View>
              </View>

              {/* Passenger & Suite Details */}
              <View style={styles.detailsRow}>
                <View>
                  <Text style={styles.infoLabel}>PRIMARY GUEST</Text>
                  <Text style={styles.infoValue}>
                    {primaryGuest.firstName} {primaryGuest.lastName}
                  </Text>
                </View>

                <View>
                  <Text style={styles.infoLabel}>CABIN SUITE</Text>
                  <Text style={styles.infoValueGold}>{seatNumber}</Text>
                </View>

                <View style={styles.alignRight}>
                  <Text style={styles.infoLabel}>PAYMENT STATUS</Text>
                  <Text style={styles.statusConfirmed}>PAID ({formatCurrency(totalAmount)})</Text>
                </View>
              </View>

              {/* Simulated Barcode */}
              <View style={styles.barcodeWrapper}>
                <View style={styles.barcodeLines}>
                  {Array.from({ length: 32 }).map((_, i) => (
                    <View
                      key={i}
                      style={[
                        styles.barcodeBar,
                        { width: (i % 3) + 1, opacity: (i % 4) === 0 ? 0.3 : 0.9 },
                      ]}
                    />
                  ))}
                </View>
                <Text style={styles.barcodeText}>{bookingRef} • ELECTRONIC FLIGHT COUPON</Text>
              </View>
            </LinearGradient>
          </View>

          {/* Download Action */}
          <TouchableOpacity
            onPress={handleDownloadPDF}
            activeOpacity={0.8}
            style={styles.downloadButton}>
            <Ionicons name="cloud-download-outline" size={20} color={Colors.primary} />
            <Text style={styles.downloadText}>Download Official E-Ticket (PDF)</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <GoldenButton
            title="Return to Main Dashboard"
            onPress={handleDone}
            leftIcon="home-outline"
            size="lg"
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
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
  },
  successIconBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    padding: 3,
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    marginBottom: Spacing.base,
  },
  successGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 37,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    lineHeight: 20,
    maxWidth: 320,
  },
  ticketCard: {
    width: '100%',
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderGold,
    marginBottom: Spacing.xl,
  },
  cardGradient: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandTitle: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '800',
    letterSpacing: 2,
    fontSize: 10,
  },
  flightSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  pnrContainer: {
    alignItems: 'flex-end',
  },
  pnrLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
  },
  pnrValue: {
    ...Typography.title,
    color: Colors.primary,
    fontWeight: '800',
    letterSpacing: 1,
  },
  dateBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
    alignSelf: 'flex-start',
  },
  dateText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: Spacing.base,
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
    fontWeight: '800',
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
  flightLineCol: {
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.xs,
  },
  infoLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
  },
  infoValue: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '700',
    marginTop: 2,
  },
  infoValueGold: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '800',
    marginTop: 2,
  },
  statusConfirmed: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '800',
    marginTop: 2,
  },
  barcodeWrapper: {
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    gap: Spacing.xs,
  },
  barcodeLines: {
    flexDirection: 'row',
    height: 36,
    alignItems: 'center',
    gap: 4,
  },
  barcodeBar: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  barcodeText: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 2,
    fontSize: 9,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    gap: Spacing.sm,
  },
  downloadText: {
    ...Typography.bodySmall,
    color: Colors.primary,
    fontWeight: '700',
  },
  bottomBar: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    backgroundColor: '#0D0D0D',
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
});
