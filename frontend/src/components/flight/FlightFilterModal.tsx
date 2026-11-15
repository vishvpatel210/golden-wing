import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { FlightSortOption, FlightFilters } from '@/services/flightService';
import { GoldenButton } from '@/components/common/GoldenButton';

interface FlightFilterModalProps {
  visible: boolean;
  onClose: () => void;
  currentSort: FlightSortOption;
  currentFilters: FlightFilters;
  onApply: (sort: FlightSortOption, filters: FlightFilters) => void;
  onReset: () => void;
}

const AIRLINES = [
  { id: 'all', name: 'All Airlines' },
  { id: 'GoldenWing Royal Flagship', name: 'GoldenWing Royal' },
  { id: 'Emirates Sky Prime', name: 'Emirates Sky Prime' },
  { id: 'British Airways Club', name: 'British Airways' },
  { id: 'Qatar Airways Qsuite', name: 'Qatar Airways' },
];

const DEPARTURE_WINDOWS: { id: FlightFilters['departureWindow']; label: string; time: string }[] = [
  { id: 'all', label: 'Anytime', time: 'All day' },
  { id: 'morning', label: 'Morning', time: '06:00 - 12:00' },
  { id: 'afternoon', label: 'Afternoon', time: '12:00 - 18:00' },
  { id: 'evening', label: 'Evening', time: '18:00 - 24:00' },
  { id: 'night', label: 'Night', time: '00:00 - 06:00' },
];

export const FlightFilterModal: React.FC<FlightFilterModalProps> = ({
  visible,
  onClose,
  currentSort,
  currentFilters,
  onApply,
  onReset,
}) => {
  const [sort, setSort] = useState<FlightSortOption>(currentSort);
  const [nonStopOnly, setNonStopOnly] = useState<boolean>(Boolean(currentFilters.nonStopOnly));
  const [selectedAirline, setSelectedAirline] = useState<string>(
    currentFilters.selectedAirline || 'all'
  );
  const [departureWindow, setDepartureWindow] = useState<FlightFilters['departureWindow']>(
    currentFilters.departureWindow || 'all'
  );

  const handleApply = () => {
    onApply(sort, {
      nonStopOnly,
      selectedAirline,
      departureWindow,
    });
    onClose();
  };

  const handleReset = () => {
    setSort('best');
    setNonStopOnly(false);
    setSelectedAirline('all');
    setDepartureWindow('all');
    onReset();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleReset}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Filter & Sort Flights</Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
              <Ionicons name="close" size={22} color={Colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Sorting Section */}
            <Text style={styles.sectionHeading}>SORT BY</Text>
            <View style={styles.sortRow}>
              {(['best', 'cheapest', 'fastest', 'earliest'] as FlightSortOption[]).map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => setSort(s)}
                  style={[styles.sortPill, sort === s && styles.sortPillActive]}>
                  <Text style={[styles.sortText, sort === s && styles.sortTextActive]}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Stops Filter */}
            <Text style={[styles.sectionHeading, { marginTop: Spacing.xl }]}>STOPS</Text>
            <View style={styles.stopsCard}>
              <TouchableOpacity
                onPress={() => setNonStopOnly(false)}
                style={[styles.radioItem, !nonStopOnly && styles.radioItemActive]}>
                <Text style={styles.radioLabel}>All Flights (Direct & 1-Stop)</Text>
                <View style={[styles.radio, !nonStopOnly && styles.radioActive]}>
                  {!nonStopOnly && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity
                onPress={() => setNonStopOnly(true)}
                style={[styles.radioItem, nonStopOnly && styles.radioItemActive]}>
                <Text style={styles.radioLabel}>Direct Non-Stop Only</Text>
                <View style={[styles.radio, nonStopOnly && styles.radioActive]}>
                  {nonStopOnly && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            </View>

            {/* Departure Time Slots */}
            <Text style={[styles.sectionHeading, { marginTop: Spacing.xl }]}>
              DEPARTURE TIME
            </Text>
            <View style={styles.timeGrid}>
              {DEPARTURE_WINDOWS.map((window) => {
                const isSelected = departureWindow === window.id;

                return (
                  <TouchableOpacity
                    key={window.id}
                    onPress={() => setDepartureWindow(window.id)}
                    style={[styles.timeBox, isSelected && styles.timeBoxActive]}>
                    <Text style={[styles.timeLabel, isSelected && styles.timeLabelActive]}>
                      {window.label}
                    </Text>
                    <Text style={styles.timeValue}>{window.time}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Preferred Airline */}
            <Text style={[styles.sectionHeading, { marginTop: Spacing.xl }]}>
              AIRLINES
            </Text>
            <View style={styles.airlinesCard}>
              {AIRLINES.map((airline, index) => {
                const isSelected = selectedAirline === airline.id;

                return (
                  <React.Fragment key={airline.id}>
                    <TouchableOpacity
                      onPress={() => setSelectedAirline(airline.id)}
                      style={[styles.radioItem, isSelected && styles.radioItemActive]}>
                      <Text style={styles.radioLabel}>{airline.name}</Text>
                      <View style={[styles.radio, isSelected && styles.radioActive]}>
                        {isSelected && <View style={styles.radioDot} />}
                      </View>
                    </TouchableOpacity>
                    {index !== AIRLINES.length - 1 && <View style={styles.divider} />}
                  </React.Fragment>
                );
              })}
            </View>
          </ScrollView>

          {/* Footer CTA */}
          <View style={styles.footer}>
            <GoldenButton
              title="Apply Filters"
              onPress={handleApply}
              rightIcon="checkmark"
              size="lg"
            />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0E0E0E',
  },
  container: {
    flex: 1,
    backgroundColor: '#0E0E0E',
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
  resetText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  title: {
    ...Typography.title,
    color: Colors.text,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  sectionHeading: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: Spacing.sm,
  },
  sortRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  sortPill: {
    flex: 1,
    backgroundColor: Colors.card,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.pill,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sortPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sortText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '700',
  },
  sortTextActive: {
    color: '#080808',
  },
  stopsCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.base,
  },
  airlinesCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.base,
  },
  radioItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.base,
  },
  radioItemActive: {},
  radioLabel: {
    ...Typography.body,
    color: Colors.text,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    borderColor: Colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  timeBox: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: 2,
  },
  timeBoxActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  timeLabel: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  timeLabelActive: {
    color: Colors.primary,
  },
  timeValue: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    borderTopWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#0D0D0D',
  },
});
