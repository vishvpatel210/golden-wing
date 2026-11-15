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
import { GoldenButton } from '@/components/common/GoldenButton';

interface DatePickerModalProps {
  visible: boolean;
  onClose: () => void;
  departureDate: string;
  returnDate?: string;
  isRoundTrip: boolean;
  onSelectDates: (departure: string, returnDate?: string) => void;
}

export const DatePickerModal: React.FC<DatePickerModalProps> = ({
  visible,
  onClose,
  departureDate,
  returnDate,
  isRoundTrip,
  onSelectDates,
}) => {
  const [selectedDep, setSelectedDep] = useState(departureDate);
  const [selectedRet, setSelectedRet] = useState(returnDate || '');
  const [selectingTarget, setSelectingTarget] = useState<'departure' | 'return'>('departure');

  // Generate the next 30 days starting from today
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const iso = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });
      const dayNum = d.getDate();
      dates.push({ iso, dayName, monthName, dayNum, fullDate: d });
    }
    return dates;
  };

  const datesList = generateDates();

  const handleDatePick = (iso: string) => {
    if (selectingTarget === 'departure') {
      setSelectedDep(iso);
      if (isRoundTrip) {
        // If return date is earlier than departure, push return date forward
        if (!selectedRet || selectedRet <= iso) {
          const nextDay = new Date(iso);
          nextDay.setDate(nextDay.getDate() + 5);
          setSelectedRet(nextDay.toISOString().split('T')[0]);
        }
        setSelectingTarget('return');
      }
    } else {
      if (iso >= selectedDep) {
        setSelectedRet(iso);
      }
    }
  };

  const handleConfirm = () => {
    onSelectDates(selectedDep, isRoundTrip ? selectedRet : undefined);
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
            <Text style={styles.title}>Select Travel Dates</Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
              <Ionicons name="close" size={22} color={Colors.text} />
            </TouchableOpacity>
          </View>

          {/* Departure vs Return Selector Tab */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              onPress={() => setSelectingTarget('departure')}
              style={[
                styles.tabCard,
                selectingTarget === 'departure' && styles.tabCardActive,
              ]}>
              <Text style={styles.tabLabel}>DEPARTURE</Text>
              <Text style={styles.tabValue}>{selectedDep}</Text>
            </TouchableOpacity>

            {isRoundTrip && (
              <TouchableOpacity
                onPress={() => setSelectingTarget('return')}
                style={[
                  styles.tabCard,
                  selectingTarget === 'return' && styles.tabCardActive,
                ]}>
                <Text style={styles.tabLabel}>RETURN</Text>
                <Text style={styles.tabValue}>{selectedRet || 'Select Date'}</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Dates Grid */}
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            <Text style={styles.gridInstruction}>
              {selectingTarget === 'departure'
                ? 'Select your outbound departure flight date'
                : 'Select your return arrival date'}
            </Text>

            <View style={styles.datesGrid}>
              {datesList.map((item) => {
                const isDeparture = item.iso === selectedDep;
                const isReturn = item.iso === selectedRet;
                const isInBetween =
                  isRoundTrip &&
                  selectedDep &&
                  selectedRet &&
                  item.iso > selectedDep &&
                  item.iso < selectedRet;

                const isPastDeparture = selectingTarget === 'return' && item.iso < selectedDep;

                return (
                  <TouchableOpacity
                    key={item.iso}
                    disabled={isPastDeparture}
                    onPress={() => handleDatePick(item.iso)}
                    style={[
                      styles.dateCell,
                      isDeparture && styles.dateCellDeparture,
                      isReturn && styles.dateCellReturn,
                      isInBetween && styles.dateCellBetween,
                      isPastDeparture && styles.dateCellDisabled,
                    ]}>
                    <Text
                      style={[
                        styles.dayName,
                        (isDeparture || isReturn) && styles.dayNameActive,
                      ]}>
                      {item.dayName}
                    </Text>
                    <Text
                      style={[
                        styles.dayNum,
                        (isDeparture || isReturn) && styles.dayNumActive,
                      ]}>
                      {item.dayNum}
                    </Text>
                    <Text
                      style={[
                        styles.monthName,
                        (isDeparture || isReturn) && styles.monthNameActive,
                      ]}>
                      {item.monthName}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          {/* Footer CTA */}
          <View style={styles.footer}>
            <GoldenButton
              title="Confirm Flight Dates"
              onPress={handleConfirm}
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
  tabRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
  },
  tabCard: {
    flex: 1,
    backgroundColor: Colors.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 2,
  },
  tabCardActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
  },
  tabLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  tabValue: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  gridInstruction: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.base,
  },
  datesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  dateCell: {
    width: '23%',
    aspectRatio: 0.9,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  dateCellDeparture: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryLight,
  },
  dateCellReturn: {
    backgroundColor: Colors.primaryDark,
    borderColor: Colors.primary,
  },
  dateCellBetween: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderColor: Colors.borderGold,
  },
  dateCellDisabled: {
    opacity: 0.25,
  },
  dayName: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
  },
  dayNameActive: {
    color: '#080808',
    fontWeight: '700',
  },
  dayNum: {
    ...Typography.title,
    color: Colors.text,
    fontWeight: '700',
    marginVertical: 2,
  },
  dayNumActive: {
    color: '#080808',
  },
  monthName: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  monthNameActive: {
    color: '#080808',
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    borderTopWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#0D0D0D',
  },
});
