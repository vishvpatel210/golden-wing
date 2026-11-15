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
import { TravelClass } from '@/types/flight';
import { GoldenButton } from '@/components/common/GoldenButton';

interface PassengerCounts {
  adults: number;
  children: number;
  infants: number;
}

interface PassengerClassModalProps {
  visible: boolean;
  onClose: () => void;
  initialCounts: PassengerCounts;
  initialClass: TravelClass;
  onApply: (counts: PassengerCounts, travelClass: TravelClass) => void;
}

const TRAVEL_CLASSES: { id: TravelClass; label: string; desc: string; icon: string }[] = [
  {
    id: 'first',
    label: 'First Class Suite',
    desc: 'Private enclosed cabin, lie-flat bed, bespoke fine dining, caviar service & VIP lounge.',
    icon: 'diamond',
  },
  {
    id: 'business',
    label: 'Business Class',
    desc: 'Lie-flat seats, priority fast-track boarding, gourmet menu & dedicated workstation.',
    icon: 'briefcase',
  },
  {
    id: 'premium_economy',
    label: 'Premium Economy',
    desc: 'Extra legroom, wider recliner seats, premium check-in allowance & welcome drink.',
    icon: 'star',
  },
  {
    id: 'economy',
    label: 'Economy Classic',
    desc: 'Ergonomic seating, complimentary meals, onboard Wi-Fi & entertainment screens.',
    icon: 'airplane',
  },
];

export const PassengerClassModal: React.FC<PassengerClassModalProps> = ({
  visible,
  onClose,
  initialCounts,
  initialClass,
  onApply,
}) => {
  const [counts, setCounts] = useState<PassengerCounts>(initialCounts);
  const [selectedClass, setSelectedClass] = useState<TravelClass>(initialClass);

  const updateCount = (type: keyof PassengerCounts, delta: number) => {
    setCounts((prev) => {
      const current = prev[type];
      const next = current + delta;

      if (type === 'adults' && next < 1) return prev; // At least 1 adult
      if (next < 0) return prev;
      if (next > 9) return prev; // Limit per booking

      return { ...prev, [type]: next };
    });
  };

  const handleApply = () => {
    onApply(counts, selectedClass);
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
            <Text style={styles.title}>Guests & Cabin Class</Text>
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
            {/* Passenger Counters */}
            <Text style={styles.sectionHeading}>PASSENGERS</Text>

            <View style={styles.counterCard}>
              {/* Adults */}
              <View style={styles.counterRow}>
                <View>
                  <Text style={styles.counterTitle}>Adults</Text>
                  <Text style={styles.counterSub}>Age 12+ years</Text>
                </View>
                <View style={styles.counterControls}>
                  <TouchableOpacity
                    onPress={() => updateCount('adults', -1)}
                    disabled={counts.adults <= 1}
                    style={[
                      styles.controlBtn,
                      counts.adults <= 1 && styles.controlBtnDisabled,
                    ]}>
                    <Ionicons name="remove" size={18} color={counts.adults <= 1 ? Colors.textMuted : Colors.text} />
                  </TouchableOpacity>
                  <Text style={styles.countText}>{counts.adults}</Text>
                  <TouchableOpacity
                    onPress={() => updateCount('adults', 1)}
                    style={styles.controlBtn}>
                    <Ionicons name="add" size={18} color={Colors.text} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.divider} />

              {/* Children */}
              <View style={styles.counterRow}>
                <View>
                  <Text style={styles.counterTitle}>Children</Text>
                  <Text style={styles.counterSub}>Age 2 - 11 years</Text>
                </View>
                <View style={styles.counterControls}>
                  <TouchableOpacity
                    onPress={() => updateCount('children', -1)}
                    disabled={counts.children <= 0}
                    style={[
                      styles.controlBtn,
                      counts.children <= 0 && styles.controlBtnDisabled,
                    ]}>
                    <Ionicons name="remove" size={18} color={counts.children <= 0 ? Colors.textMuted : Colors.text} />
                  </TouchableOpacity>
                  <Text style={styles.countText}>{counts.children}</Text>
                  <TouchableOpacity
                    onPress={() => updateCount('children', 1)}
                    style={styles.controlBtn}>
                    <Ionicons name="add" size={18} color={Colors.text} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.divider} />

              {/* Infants */}
              <View style={styles.counterRow}>
                <View>
                  <Text style={styles.counterTitle}>Infants</Text>
                  <Text style={styles.counterSub}>Under 2 years (on lap)</Text>
                </View>
                <View style={styles.counterControls}>
                  <TouchableOpacity
                    onPress={() => updateCount('infants', -1)}
                    disabled={counts.infants <= 0}
                    style={[
                      styles.controlBtn,
                      counts.infants <= 0 && styles.controlBtnDisabled,
                    ]}>
                    <Ionicons name="remove" size={18} color={counts.infants <= 0 ? Colors.textMuted : Colors.text} />
                  </TouchableOpacity>
                  <Text style={styles.countText}>{counts.infants}</Text>
                  <TouchableOpacity
                    onPress={() => updateCount('infants', 1)}
                    style={styles.controlBtn}>
                    <Ionicons name="add" size={18} color={Colors.text} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Travel Class Selection */}
            <Text style={[styles.sectionHeading, { marginTop: Spacing.xl }]}>
              TRAVEL CABIN CLASS
            </Text>

            <View style={styles.classesContainer}>
              {TRAVEL_CLASSES.map((item) => {
                const isSelected = selectedClass === item.id;

                return (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => setSelectedClass(item.id)}
                    activeOpacity={0.8}
                    style={[
                      styles.classCard,
                      isSelected && styles.classCardSelected,
                    ]}>
                    <View style={styles.classCardTop}>
                      <View style={styles.classTitleRow}>
                        <Ionicons
                          name={item.icon as any}
                          size={18}
                          color={isSelected ? Colors.primary : Colors.textSecondary}
                        />
                        <Text style={[styles.classLabel, isSelected && styles.classLabelSelected]}>
                          {item.label}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.radioCircle,
                          isSelected && styles.radioCircleSelected,
                        ]}>
                        {isSelected && <View style={styles.radioDot} />}
                      </View>
                    </View>
                    <Text style={styles.classDesc}>{item.desc}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          {/* Footer CTA */}
          <View style={styles.footer}>
            <GoldenButton
              title="Confirm Selection"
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
    paddingBottom: Spacing.xl,
  },
  sectionHeading: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: Spacing.sm,
  },
  counterCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  counterTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  counterSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  controlBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlBtnDisabled: {
    opacity: 0.4,
  },
  countText: {
    ...Typography.title,
    color: Colors.primary,
    fontWeight: '700',
    minWidth: 20,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: Spacing.xs,
  },
  classesContainer: {
    gap: Spacing.md,
  },
  classCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.xs,
  },
  classCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  classCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  classTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  classLabel: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  classLabelSelected: {
    color: Colors.primary,
  },
  classDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleSelected: {
    borderColor: Colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    borderTopWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#0D0D0D',
  },
});
