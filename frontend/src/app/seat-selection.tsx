import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

export default function SeatSelectionScreen() {
  const router = useRouter();
  const { toggleSeatSelection, selectedSeats } = useBookingStore();

  const [chosenSeat, setChosenSeat] = useState<string>('2A');

  const rows = [
    { row: 1, seats: ['1A', '1B', null, '1E', '1F'], type: 'first' },
    { row: 2, seats: ['2A', '2B', null, '2E', '2F'], type: 'first' },
    { row: 3, seats: ['3A', '3B', null, '3E', '3F'], type: 'business' },
    { row: 4, seats: ['4A', '4B', null, '4E', '4F'], type: 'business' },
    { row: 5, seats: ['5A', '5B', null, '5E', '5F'], type: 'exit' },
    { row: 6, seats: ['6A', '6B', null, '6E', '6F'], type: 'economy' },
    { row: 7, seats: ['7A', '7B', null, '7E', '7F'], type: 'economy' },
  ];

  const occupiedSeats = ['1B', '3E', '4F', '6A'];

  const handleSelectSeat = (seatNum: string) => {
    if (occupiedSeats.includes(seatNum)) return;
    setChosenSeat(seatNum);
  };

  const handleContinue = () => {
    toggleSeatSelection({
      id: `seat_${chosenSeat}`,
      number: chosenSeat,
      row: parseInt(chosenSeat),
      column: chosenSeat.slice(-1),
      type: 'first_suite',
      class: 'first',
      price: 150,
      status: 'selected',
    });
    router.push('/add-ons');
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
          <Text style={styles.headerTitle}>Select Your Suite / Seat</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Legend */}
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, { backgroundColor: Colors.seatAvailable }]} />
            <Text style={styles.legendText}>Available</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, { backgroundColor: Colors.primary }]} />
            <Text style={styles.legendText}>Selected</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, { backgroundColor: '#181818', opacity: 0.4 }]} />
            <Text style={styles.legendText}>Occupied</Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Airplane Fuselage Outline */}
          <View style={styles.fuselage}>
            <View style={styles.cockpit}>
              <Ionicons name="airplane" size={28} color={Colors.primary} />
              <Text style={styles.cockpitText}>FIRST CLASS CABIN</Text>
            </View>

            {/* Seat Map Rows */}
            <View style={styles.seatsContainer}>
              {rows.map((rowItem) => (
                <View key={rowItem.row} style={styles.rowWrapper}>
                  <Text style={styles.rowNumber}>{rowItem.row}</Text>
                  <View style={styles.rowSeats}>
                    {rowItem.seats.map((seat, index) => {
                      if (!seat) {
                        return <View key={`aisle_${index}`} style={styles.aisle} />;
                      }

                      const isOccupied = occupiedSeats.includes(seat);
                      const isSelected = chosenSeat === seat;

                      return (
                        <TouchableOpacity
                          key={seat}
                          disabled={isOccupied}
                          onPress={() => handleSelectSeat(seat)}
                          style={[
                            styles.seatBox,
                            isOccupied && styles.seatOccupied,
                            isSelected && styles.seatSelected,
                          ]}>
                          <Text
                            style={[
                              styles.seatNumberText,
                              isSelected && styles.seatNumberTextSelected,
                              isOccupied && styles.seatNumberTextOccupied,
                            ]}>
                            {seat}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.selectedSeatLabel}>SUITE SELECTED</Text>
            <Text style={styles.selectedSeatValue}>{chosenSeat} • Window Luxury</Text>
          </View>

          <TouchableOpacity
            onPress={handleContinue}
            activeOpacity={0.85}
            style={styles.continueButton}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#B38F1F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueGradient}>
              <Text style={styles.continueText}>Add-ons</Text>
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
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  legendText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 11,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  fuselage: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  cockpit: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    gap: Spacing.xs,
  },
  cockpitText: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '700',
  },
  seatsContainer: {
    gap: Spacing.md,
  },
  rowWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowNumber: {
    ...Typography.caption,
    color: Colors.textMuted,
    width: 18,
  },
  rowSeats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  aisle: {
    width: 24,
  },
  seatBox: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.seatAvailable,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatOccupied: {
    backgroundColor: '#161616',
    borderColor: '#202020',
    opacity: 0.35,
  },
  seatSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryLight,
  },
  seatNumberText: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '600',
  },
  seatNumberTextSelected: {
    color: '#080808',
    fontWeight: '800',
  },
  seatNumberTextOccupied: {
    color: Colors.textMuted,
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
  selectedSeatLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  selectedSeatValue: {
    ...Typography.title,
    color: Colors.primary,
    fontWeight: '700',
  },
  continueButton: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  continueGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    gap: Spacing.xs,
  },
  continueText: {
    ...Typography.button,
    color: '#080808',
    fontWeight: '700',
  },
});
