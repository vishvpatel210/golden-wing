import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { useAuthStore } from '@/store/authStore';
import { Passenger } from '@/types/booking';
import { GoldenButton } from '@/components/common/GoldenButton';
import { GoldenInput } from '@/components/common/GoldenInput';

export default function PassengerInfoScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { searchParams, passengers, setPassengers } = useBookingStore();

  const totalGuests = searchParams.passengers.adults + searchParams.passengers.children;

  // Initialize passenger list based on total guest count
  const [guestList, setGuestList] = useState<Passenger[]>(() => {
    const list: Passenger[] = [];
    for (let i = 0; i < totalGuests; i++) {
      const existing = passengers[i];
      if (existing) {
        list.push(existing);
      } else if (i === 0 && user) {
        // Pre-fill primary guest from logged-in user
        list.push({
          id: `p_1`,
          firstName: user.name.split(' ')[0] || 'Alexander',
          lastName: user.name.split(' ').slice(1).join(' ') || 'Wright',
          gender: user.gender === 'female' ? 'female' : user.gender === 'other' ? 'other' : 'male',
          dateOfBirth: user.dateOfBirth || '1992-06-15',
          email: user.email || 'alexander@goldenwing.luxury',
          phone: user.phone || '+1 555 234 5678',
          passportNumber: user.passportNumber || 'P89201948',
          nationality: 'United States',
        });
      } else {
        list.push({
          id: `p_${i + 1}`,
          firstName: '',
          lastName: '',
          gender: 'male',
          dateOfBirth: '',
          email: '',
          phone: '',
          passportNumber: '',
          nationality: '',
        });
      }
    }
    return list;
  });

  const [activePassengerIndex, setActivePassengerIndex] = useState(0);
  const [saveToProfile, setSaveToProfile] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const updateField = (field: keyof Passenger, value: string) => {
    setGuestList((prev) => {
      const updated = [...prev];
      updated[activePassengerIndex] = {
        ...updated[activePassengerIndex],
        [field]: value,
      };
      return updated;
    });

    // Clear error for field
    if (formErrors[`${activePassengerIndex}_${field}`]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[`${activePassengerIndex}_${field}`];
        return next;
      });
    }
  };

  const validateCurrentPassenger = () => {
    const current = guestList[activePassengerIndex];
    const errors: Record<string, string> = {};

    if (!current.firstName.trim()) {
      errors[`${activePassengerIndex}_firstName`] = 'First name is required';
    }
    if (!current.lastName.trim()) {
      errors[`${activePassengerIndex}_lastName`] = 'Last name is required';
    }
    if (activePassengerIndex === 0) {
      if (!current.email.trim() || !current.email.includes('@')) {
        errors[`${activePassengerIndex}_email`] = 'Valid contact email is required';
      }
      if (!current.phone.trim()) {
        errors[`${activePassengerIndex}_phone`] = 'Contact phone number is required';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContinue = () => {
    if (!validateCurrentPassenger()) {
      Alert.alert('Required Information', 'Please fill in the required passenger details before proceeding.');
      return;
    }

    // Save passengers into store
    setPassengers(guestList);
    router.push('/seat-selection');
  };

  const activeGuest = guestList[activePassengerIndex];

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
            <Text style={styles.headerTitle}>Guest Information</Text>
            <Text style={styles.headerSub}>Step 1 of 3 • Booking Flow</Text>
          </View>

          <View style={{ width: 40 }} />
        </View>

        {/* Passenger Tabs if multiple guests */}
        {totalGuests > 1 && (
          <View style={styles.tabsWrapper}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.tabsRow}>
              {guestList.map((guest, idx) => (
                <TouchableOpacity
                  key={guest.id}
                  onPress={() => {
                    validateCurrentPassenger();
                    setActivePassengerIndex(idx);
                  }}
                  style={[
                    styles.tabPill,
                    activePassengerIndex === idx && styles.tabPillActive,
                  ]}>
                  <Ionicons
                    name="person"
                    size={14}
                    color={activePassengerIndex === idx ? '#080808' : Colors.primary}
                  />
                  <Text
                    style={[
                      styles.tabPillText,
                      activePassengerIndex === idx && styles.tabPillTextActive,
                    ]}>
                    Guest {idx + 1}
                    {guest.firstName ? ` (${guest.firstName})` : ''}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flexOne}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            {/* Passenger Form Card */}
            <View style={styles.formCard}>
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderIcon}>
                  <Ionicons name="person" size={18} color="#080808" />
                </View>
                <View>
                  <Text style={styles.cardTitle}>
                    Guest {activePassengerIndex + 1} of {totalGuests}
                  </Text>
                  <Text style={styles.cardSub}>
                    {activePassengerIndex === 0
                      ? 'Primary Contact & Ticket Holder'
                      : 'Accompanying Guest'}
                  </Text>
                </View>
              </View>

              {/* Gender Radio */}
              <View style={styles.genderContainer}>
                <Text style={styles.fieldLabel}>GENDER</Text>
                <View style={styles.genderRow}>
                  {(['male', 'female', 'other'] as const).map((g) => (
                    <TouchableOpacity
                      key={g}
                      onPress={() => updateField('gender', g)}
                      style={[
                        styles.genderPill,
                        activeGuest.gender === g && styles.genderPillActive,
                      ]}>
                      <Text
                        style={[
                          styles.genderText,
                          activeGuest.gender === g && styles.genderTextActive,
                        ]}>
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* First Name */}
              <GoldenInput
                label="FIRST / GIVEN NAME"
                placeholder="Alexander"
                leftIcon="person-outline"
                value={activeGuest.firstName}
                onChangeText={(val) => updateField('firstName', val)}
                error={formErrors[`${activePassengerIndex}_firstName`]}
                required
              />

              {/* Last Name */}
              <GoldenInput
                label="LAST / FAMILY NAME"
                placeholder="Wright"
                leftIcon="person-outline"
                value={activeGuest.lastName}
                onChangeText={(val) => updateField('lastName', val)}
                error={formErrors[`${activePassengerIndex}_lastName`]}
                required
              />

              {/* Date of Birth */}
              <GoldenInput
                label="DATE OF BIRTH"
                placeholder="YYYY-MM-DD (e.g. 1992-06-15)"
                leftIcon="calendar-outline"
                value={activeGuest.dateOfBirth}
                onChangeText={(val) => updateField('dateOfBirth', val)}
              />

              {/* Primary Guest Contact Information */}
              {activePassengerIndex === 0 && (
                <>
                  <GoldenInput
                    label="EMAIL ADDRESS FOR E-TICKET"
                    placeholder="alexander@goldenwing.luxury"
                    leftIcon="mail-outline"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={activeGuest.email}
                    onChangeText={(val) => updateField('email', val)}
                    error={formErrors[`${activePassengerIndex}_email`]}
                    helperText="Booking confirmation and lounge passes will be emailed here."
                    required
                  />

                  <GoldenInput
                    label="MOBILE NUMBER FOR FLIGHT ALERTS"
                    placeholder="+1 (555) 234-5678"
                    leftIcon="call-outline"
                    keyboardType="phone-pad"
                    value={activeGuest.phone}
                    onChangeText={(val) => updateField('phone', val)}
                    error={formErrors[`${activePassengerIndex}_phone`]}
                    required
                  />
                </>
              )}

              {/* Passport Number */}
              <GoldenInput
                label="PASSPORT NUMBER (INTERNATIONAL FLIGHTS)"
                placeholder="P89201948"
                leftIcon="globe-outline"
                autoCapitalize="characters"
                value={activeGuest.passportNumber || ''}
                onChangeText={(val) => updateField('passportNumber', val)}
              />

              {/* Save to Profile Toggle */}
              {activePassengerIndex === 0 && (
                <TouchableOpacity
                  onPress={() => setSaveToProfile(!saveToProfile)}
                  activeOpacity={0.8}
                  style={styles.saveRow}>
                  <View
                    style={[
                      styles.checkbox,
                      saveToProfile && styles.checkboxActive,
                    ]}>
                    {saveToProfile && (
                      <Ionicons name="checkmark" size={14} color="#080808" />
                    )}
                  </View>
                  <Text style={styles.saveText}>
                    Save passenger details to GoldenWing Royal Profile
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.stepSummaryLabel}>NEXT STEP</Text>
            <Text style={styles.stepSummaryValue}>Aircraft Seat Map</Text>
          </View>

          <GoldenButton
            title="Proceed to Seats"
            onPress={handleContinue}
            rightIcon="arrow-forward"
            size="md"
            style={{ width: 'auto', minWidth: 180 }}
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
  flexOne: {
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
  tabsWrapper: {
    borderBottomWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#0D0D0D',
  },
  tabsRow: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  tabPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabPillText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
    fontSize: 11,
  },
  tabPillTextActive: {
    color: '#080808',
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
  },
  formCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    padding: Spacing.lg,
    gap: Spacing.base,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xs,
  },
  cardHeaderIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    ...Typography.title,
    color: Colors.text,
    fontWeight: '700',
  },
  cardSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  genderContainer: {
    gap: Spacing.xs,
  },
  fieldLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 1,
    fontSize: 10,
    fontWeight: '700',
  },
  genderRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  genderPill: {
    flex: 1,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  genderPillActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
  },
  genderText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  genderTextActive: {
    color: Colors.primary,
    fontWeight: '800',
  },
  saveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  saveText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    flex: 1,
    fontSize: 11,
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
  stepSummaryLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
  },
  stepSummaryValue: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '800',
  },
});
