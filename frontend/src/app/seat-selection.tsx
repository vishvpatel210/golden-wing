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
import { Seat, SeatType } from '@/types/booking';
import { formatCurrency } from '@/utils/formatters';
import { GoldenButton } from '@/components/common/GoldenButton';

interface CabinSeatConfig {
  number: string;
  row: number;
  col: string;
  type: SeatType;
  price: number;
  extraLegroom?: boolean;
}

const CABIN_ROWS: {
  row: number;
  label: string;
  type: SeatType;
  seats: (CabinSeatConfig | null)[];
}[] = [
  // First Class Private Suites (1-2-1)
  {
    row: 1,
    label: 'FIRST CLASS PRIVATE SUITES',
    type: 'first_suite',
    seats: [
      { number: '1A', row: 1, col: 'A', type: 'first_suite', price: 150, extraLegroom: true },
      null,
      { number: '1C', row: 1, col: 'C', type: 'first_suite', price: 120, extraLegroom: true },
      { number: '1D', row: 1, col: 'D', type: 'first_suite', price: 120, extraLegroom: true },
      null,
      { number: '1F', row: 1, col: 'F', type: 'first_suite', price: 150, extraLegroom: true },
    ],
  },
  {
    row: 2,
    label: 'FIRST CLASS PRIVATE SUITES',
    type: 'first_suite',
    seats: [
      { number: '2A', row: 2, col: 'A', type: 'first_suite', price: 150, extraLegroom: true },
      null,
      { number: '2C', row: 2, col: 'C', type: 'first_suite', price: 120, extraLegroom: true },
      { number: '2D', row: 2, col: 'D', type: 'first_suite', price: 120, extraLegroom: true },
      null,
      { number: '2F', row: 2, col: 'F', type: 'first_suite', price: 150, extraLegroom: true },
    ],
  },
  // Business Class (1-2-1)
  {
    row: 3,
    label: 'BUSINESS CLASS CABIN',
    type: 'premium',
    seats: [
      { number: '3A', row: 3, col: 'A', type: 'premium', price: 75, extraLegroom: true },
      null,
      { number: '3C', row: 3, col: 'C', type: 'premium', price: 60, extraLegroom: true },
      { number: '3D', row: 3, col: 'D', type: 'premium', price: 60, extraLegroom: true },
      null,
      { number: '3F', row: 3, col: 'F', type: 'premium', price: 75, extraLegroom: true },
    ],
  },
  {
    row: 4,
    label: 'BUSINESS CLASS CABIN',
    type: 'premium',
    seats: [
      { number: '4A', row: 4, col: 'A', type: 'premium', price: 75, extraLegroom: true },
      null,
      { number: '4C', row: 4, col: 'C', type: 'premium', price: 60, extraLegroom: true },
      { number: '4D', row: 4, col: 'D', type: 'premium', price: 60, extraLegroom: true },
      null,
      { number: '4F', row: 4, col: 'F', type: 'premium', price: 75, extraLegroom: true },
    ],
  },
  // Emergency Exit Row with Extra Legroom
  {
    row: 5,
    label: 'EMERGENCY EXIT ROW (EXTRA LEGROOM)',
    type: 'exit_row',
    seats: [
      { number: '5A', row: 5, col: 'A', type: 'exit_row', price: 40, extraLegroom: true },
      { number: '5B', row: 5, col: 'B', type: 'exit_row', price: 40, extraLegroom: true },
      null,
      null,
      { number: '5E', row: 5, col: 'E', type: 'exit_row', price: 40, extraLegroom: true },
      { number: '5F', row: 5, col: 'F', type: 'exit_row', price: 40, extraLegroom: true },
    ],
  },
  // Economy Standard
  {
    row: 6,
    label: 'MAIN CABIN',
    type: 'standard',
    seats: [
      { number: '6A', row: 6, col: 'A', type: 'standard', price: 0 },
      { number: '6B', row: 6, col: 'B', type: 'standard', price: 0 },
      null,
      null,
      { number: '6E', row: 6, col: 'E', type: 'standard', price: 0 },
      { number: '6F', row: 6, col: 'F', type: 'standard', price: 0 },
    ],
  },
  {
    row: 7,
    label: 'MAIN CABIN',
    type: 'standard',
    seats: [
      { number: '7A', row: 7, col: 'A', type: 'standard', price: 0 },
      { number: '7B', row: 7, col: 'B', type: 'standard', price: 0 },
      null,
      null,
      { number: '7E', row: 7, col: 'E', type: 'standard', price: 0 },
      { number: '7F', row: 7, col: 'F', type: 'standard', price: 0 },
    ],
  },
];

const OCCUPIED_SEAT_NUMBERS = ['1C', '2F', '3A', '4D', '6B', '7E'];

export default function SeatSelectionScreen() {
  const router = useRouter();
  const { passengers, selectedSeats, toggleSeatSelection } = useBookingStore();

  const totalPassengers = passengers.length > 0 ? passengers.length : 1;
  const [activePassengerIndex, setActivePassengerIndex] = useState(0);

  // Map of passengerIndex -> Seat
  const [assignedSeats, setAssignedSeats] = useState<Record<number, Seat>>(() => {
    const map: Record<number, Seat> = {};
    if (selectedSeats.length > 0) {
      selectedSeats.forEach((seat, idx) => {
        if (idx < totalPassengers) {
          map[idx] = seat;
        }
      });
    } else {
      // Default initial pick for Passenger 1: Suite 2A
      map[0] = {
        id: 'seat_2A',
        number: '2A',
        row: 2,
        column: 'A',
        type: 'first_suite',
        class: 'first',
        price: 150,
        status: 'selected',
        extraLegroom: true,
      };
    }
    return map;
  });

  const handleSeatClick = (seatConfig: CabinSeatConfig) => {
    if (OCCUPIED_SEAT_NUMBERS.includes(seatConfig.number)) {
      Alert.alert('Seat Unavailable', `Suite ${seatConfig.number} is already occupied.`);
      return;
    }

    const currentSeatForPassenger = assignedSeats[activePassengerIndex];

    // If tapping the already selected seat for this passenger, unselect it
    if (currentSeatForPassenger?.number === seatConfig.number) {
      const nextMap = { ...assignedSeats };
      delete nextMap[activePassengerIndex];
      setAssignedSeats(nextMap);
      return;
    }

    // Check if another passenger already claimed this seat
    const alreadyClaimedByOther = Object.entries(assignedSeats).find(
      ([idxStr, s]) => parseInt(idxStr) !== activePassengerIndex && s.number === seatConfig.number
    );

    if (alreadyClaimedByOther) {
      Alert.alert(
        'Seat Claimed',
        `Suite ${seatConfig.number} is already selected for Guest ${parseInt(alreadyClaimedByOther[0]) + 1}.`
      );
      return;
    }

    const newSeat: Seat = {
      id: `seat_${seatConfig.number}`,
      number: seatConfig.number,
      row: seatConfig.row,
      column: seatConfig.col,
      type: seatConfig.type,
      class: seatConfig.type === 'first_suite' ? 'first' : 'business',
      price: seatConfig.price,
      status: 'selected',
      extraLegroom: seatConfig.extraLegroom,
    };

    setAssignedSeats((prev) => ({
      ...prev,
      [activePassengerIndex]: newSeat,
    }));

    // Auto advance to next passenger if multiple passengers
    if (activePassengerIndex < totalPassengers - 1) {
      setActivePassengerIndex(activePassengerIndex + 1);
    }
  };

  const calculateTotalSeatPrice = () => {
    return Object.values(assignedSeats).reduce((acc, s) => acc + s.price, 0);
  };

  const handleContinue = () => {
    const seatsArray = Object.values(assignedSeats);
    if (seatsArray.length === 0) {
      Alert.alert('Select a Seat', 'Please select a suite or seat to continue.');
      return;
    }

    // Clear and re-populate seats in store
    seatsArray.forEach((seat) => toggleSeatSelection(seat));
    router.push('/add-ons');
  };

  const currentPassenger = passengers[activePassengerIndex] || {
    firstName: 'Alexander',
    lastName: 'Wright',
  };

  const currentPassengerSeat = assignedSeats[activePassengerIndex];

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
            <Text style={styles.headerTitle}>Select Suites & Seats</Text>
            <Text style={styles.headerSub}>Step 2 of 3 • Boeing 777-9X</Text>
          </View>

          <View style={{ width: 40 }} />
        </View>

        {/* Guest Switcher Bar */}
        <View style={styles.passengerBar}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.passengerRow}>
            {Array.from({ length: totalPassengers }).map((_, idx) => {
              const guest = passengers[idx];
              const seat = assignedSeats[idx];
              const isSelected = activePassengerIndex === idx;

              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => setActivePassengerIndex(idx)}
                  style={[
                    styles.guestPill,
                    isSelected && styles.guestPillActive,
                  ]}>
                  <Ionicons
                    name="person"
                    size={14}
                    color={isSelected ? '#080808' : Colors.primary}
                  />
                  <Text
                    style={[
                      styles.guestName,
                      isSelected && styles.guestNameActive,
                    ]}>
                    {guest?.firstName ? guest.firstName : `Guest ${idx + 1}`}
                  </Text>
                  <View
                    style={[
                      styles.guestSeatBadge,
                      isSelected && styles.guestSeatBadgeActive,
                    ]}>
                    <Text
                      style={[
                        styles.guestSeatText,
                        isSelected && styles.guestSeatTextActive,
                      ]}>
                      {seat ? seat.number : 'No Seat'}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Legend */}
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.seatAvailable]} />
            <Text style={styles.legendLabel}>Available</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.seatSelected]} />
            <Text style={styles.legendLabel}>Selected</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.seatOccupied]} />
            <Text style={styles.legendLabel}>Occupied</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.seatExit]} />
            <Text style={styles.legendLabel}>Exit Row</Text>
          </View>
        </View>

        {/* Interactive Cabin Scroll */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Airplane Fuselage */}
          <View style={styles.fuselage}>
            {/* Cockpit Nose */}
            <View style={styles.cockpit}>
              <Ionicons name="airplane" size={32} color={Colors.primary} />
              <Text style={styles.cockpitText}>FRONT OF AIRCRAFT • NOSE</Text>
            </View>

            {/* Cabin Rows */}
            <View style={styles.cabin}>
              {CABIN_ROWS.map((rowItem, rIdx) => {
                const isFirstOfSection =
                  rIdx === 0 || CABIN_ROWS[rIdx - 1].type !== rowItem.type;

                return (
                  <View key={rowItem.row} style={styles.rowBlock}>
                    {isFirstOfSection && (
                      <View style={styles.cabinDivider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.cabinSectionTitle}>{rowItem.label}</Text>
                        <View style={styles.dividerLine} />
                      </View>
                    )}

                    <View style={styles.rowInner}>
                      {/* Left Column Label */}
                      <Text style={styles.rowNumber}>{rowItem.row}</Text>

                      {/* Seats */}
                      <View style={styles.seatsRow}>
                        {rowItem.seats.map((seatConfig, sIdx) => {
                          if (!seatConfig) {
                            return (
                              <View
                                key={`aisle_${rowItem.row}_${sIdx}`}
                                style={styles.aisle}
                              />
                            );
                          }

                          const isOccupied = OCCUPIED_SEAT_NUMBERS.includes(seatConfig.number);
                          const isClaimedByAny = Object.values(assignedSeats).some(
                            (s) => s.number === seatConfig.number
                          );
                          const isSelectedByCurrent =
                            currentPassengerSeat?.number === seatConfig.number;

                          return (
                            <TouchableOpacity
                              key={seatConfig.number}
                              onPress={() => handleSeatClick(seatConfig)}
                              disabled={isOccupied}
                              activeOpacity={0.75}
                              style={[
                                styles.seat,
                                isOccupied && styles.seatOccupied,
                                isClaimedByAny && styles.seatSelected,
                                isSelectedByCurrent && styles.seatSelectedGlow,
                                seatConfig.type === 'exit_row' && !isClaimedByAny && styles.seatExitRow,
                              ]}>
                              {seatConfig.type === 'first_suite' && !isOccupied && !isClaimedByAny && (
                                <Ionicons
                                  name="diamond-outline"
                                  size={10}
                                  color={Colors.primary}
                                  style={styles.suiteIcon}
                                />
                              )}
                              <Text
                                style={[
                                  styles.seatText,
                                  isOccupied && styles.seatTextOccupied,
                                  isClaimedByAny && styles.seatTextSelected,
                                ]}>
                                {seatConfig.number}
                              </Text>
                            </TouchableOpacity>
                          );
                        })}
                      </View>

                      {/* Right Column Label */}
                      <Text style={styles.rowNumber}>{rowItem.row}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Selected Seat Details Info Card */}
        {currentPassengerSeat && (
          <View style={styles.seatInfoBar}>
            <View style={styles.seatInfoLeft}>
              <View style={styles.seatInfoBadge}>
                <Text style={styles.seatInfoNumber}>{currentPassengerSeat.number}</Text>
              </View>
              <View>
                <Text style={styles.seatInfoTitle}>
                  {currentPassengerSeat.type === 'first_suite'
                    ? 'First Class Royal Suite'
                    : currentPassengerSeat.type === 'exit_row'
                    ? 'Emergency Exit (Extra Legroom)'
                    : 'Luxury Cabin Seat'}
                </Text>
                <Text style={styles.seatInfoSub}>
                  Assigned to {currentPassenger.firstName || 'Guest'}
                  {currentPassengerSeat.price > 0
                    ? ` • +${formatCurrency(currentPassengerSeat.price)}`
                    : ' • Included'}
                </Text>
              </View>
            </View>

            <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />
          </View>
        )}

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.totalSeatsLabel}>TOTAL SEAT SURCHARGE</Text>
            <Text style={styles.totalSeatsPrice}>
              +{formatCurrency(calculateTotalSeatPrice())}
            </Text>
          </View>

          <GoldenButton
            title="Proceed to Add-ons"
            onPress={handleContinue}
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
    alignItems: 'center',
    justifyContent: 'space-between',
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
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.title,
    color: Colors.text,
    fontWeight: '700',
  },
  headerSub: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
    marginTop: 2,
  },
  passengerBar: {
    backgroundColor: '#0D0D0D',
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  passengerRow: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  guestPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.pill,
    paddingLeft: Spacing.md,
    paddingRight: 4,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  guestPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  guestName: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '700',
    fontSize: 11,
  },
  guestNameActive: {
    color: '#080808',
  },
  guestSeatBadge: {
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.pill,
  },
  guestSeatBadgeActive: {
    backgroundColor: '#080808',
  },
  guestSeatText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '800',
    fontSize: 10,
  },
  guestSeatTextActive: {
    color: Colors.primary,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.base,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#080808',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendBox: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  legendLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  fuselage: {
    width: '100%',
    maxWidth: 390,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.base,
  },
  cockpit: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    gap: 4,
  },
  cockpitText: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '800',
    fontSize: 10,
  },
  cabin: {
    gap: Spacing.md,
  },
  rowBlock: {
    gap: Spacing.sm,
  },
  cabinDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.25)',
  },
  cabinSectionTitle: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 1.5,
    fontSize: 9,
    fontWeight: '800',
  },
  rowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowNumber: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    width: 18,
    textAlign: 'center',
  },
  seatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  aisle: {
    width: 22,
  },
  seat: {
    width: 42,
    height: 42,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  seatAvailable: {
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  seatOccupied: {
    backgroundColor: '#121212',
    borderColor: '#1C1C1C',
    opacity: 0.35,
  },
  seatSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryLight,
  },
  seatSelectedGlow: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  seatExit: {
    backgroundColor: 'rgba(255, 159, 10, 0.15)',
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  seatExitRow: {
    borderColor: 'rgba(255, 159, 10, 0.5)',
    backgroundColor: 'rgba(255, 159, 10, 0.08)',
  },
  suiteIcon: {
    position: 'absolute',
    top: 2,
    right: 2,
  },
  seatText: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '700',
    fontSize: 11,
  },
  seatTextOccupied: {
    color: Colors.textMuted,
  },
  seatTextSelected: {
    color: '#080808',
    fontWeight: '800',
  },
  seatInfoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#151410',
    borderTopWidth: 1,
    borderColor: Colors.borderGold,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
  },
  seatInfoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  seatInfoBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatInfoNumber: {
    ...Typography.body,
    fontWeight: '800',
    color: '#080808',
  },
  seatInfoTitle: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.text,
  },
  seatInfoSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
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
  totalSeatsLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
  },
  totalSeatsPrice: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '800',
  },
});
