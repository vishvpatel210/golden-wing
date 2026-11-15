import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const { searchParams, resetBookingFlow } = useBookingStore();

  const handleDone = () => {
    resetBookingFlow();
    router.replace('/(tabs)/index');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#141108', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Success Animated Emblem */}
          <View style={styles.successIconBadge}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#997E24']}
              style={styles.successGradient}>
              <Ionicons name="checkmark" size={38} color="#080808" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>Booking Confirmed</Text>
          <Text style={styles.subtitle}>
            Your royal flight reservation with GoldenWing is confirmed. E-ticket and lounge pass sent to your email.
          </Text>

          {/* Ticket Card */}
          <View style={styles.ticketCard}>
            <LinearGradient
              colors={['#1F1D17', '#151515']}
              style={styles.cardGradient}>
              {/* Header */}
              <View style={styles.ticketHeader}>
                <View>
                  <Text style={styles.brandTitle}>GOLDENWING ROYAL</Text>
                  <Text style={styles.flightSub}>GW-104 • Boeing 777-X</Text>
                </View>
                <View style={styles.pnrContainer}>
                  <Text style={styles.pnrLabel}>BOOKING PNR</Text>
                  <Text style={styles.pnrValue}>GW8921X</Text>
                </View>
              </View>

              {/* Route */}
              <View style={styles.routeRow}>
                <View>
                  <Text style={styles.timeText}>08:30</Text>
                  <Text style={styles.codeText}>{searchParams.origin.code}</Text>
                  <Text style={styles.cityText}>{searchParams.origin.city}</Text>
                  <Text style={styles.terminalText}>Terminal 3</Text>
                </View>

                <View style={styles.flightIconContainer}>
                  <Text style={styles.durationText}>7h 15m</Text>
                  <Ionicons name="airplane" size={18} color={Colors.primary} />
                  <Text style={styles.classText}>First Suite (2A)</Text>
                </View>

                <View style={styles.alignRight}>
                  <Text style={styles.timeText}>13:45</Text>
                  <Text style={styles.codeText}>{searchParams.destination.code}</Text>
                  <Text style={styles.cityText}>{searchParams.destination.city}</Text>
                  <Text style={styles.terminalText}>Terminal 5</Text>
                </View>
              </View>

              {/* Passenger & Status Info */}
              <View style={styles.passengerRow}>
                <View>
                  <Text style={styles.infoLabel}>PASSENGER</Text>
                  <Text style={styles.infoValue}>Alexander Wright</Text>
                </View>

                <View>
                  <Text style={styles.infoLabel}>STATUS</Text>
                  <Text style={styles.statusConfirmed}>PAID & TICKETED</Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Download Ticket Action */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.downloadButton}>
            <Ionicons name="cloud-download-outline" size={18} color={Colors.primary} />
            <Text style={styles.downloadText}>Download E-Ticket PDF</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            onPress={handleDone}
            activeOpacity={0.85}
            style={styles.doneButton}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#B38F1F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.doneGradient}>
              <Text style={styles.doneText}>Return to Dashboard</Text>
              <Ionicons name="home-outline" size={16} color="#080808" />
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
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xxl,
  },
  successIconBadge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    padding: 3,
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    marginBottom: Spacing.lg,
  },
  successGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 35,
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
    marginBottom: Spacing.xxl,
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
    gap: Spacing.lg,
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
    letterSpacing: 1.5,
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
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '800',
    letterSpacing: 1,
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
  flightIconContainer: {
    alignItems: 'center',
    gap: 2,
  },
  durationText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  classText: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '600',
  },
  passengerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  infoValue: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '600',
    marginTop: 2,
  },
  statusConfirmed: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '700',
    marginTop: 2,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    gap: Spacing.sm,
  },
  downloadText: {
    ...Typography.bodySmall,
    color: Colors.primary,
    fontWeight: '600',
  },
  bottomBar: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    backgroundColor: '#0D0D0D',
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  doneButton: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  doneGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.base,
    gap: Spacing.sm,
  },
  doneText: {
    ...Typography.button,
    color: '#080808',
    fontWeight: '700',
  },
});
