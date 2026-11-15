import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

export default function PassengerInfoScreen() {
  const router = useRouter();
  const { passengers, updatePassenger } = useBookingStore();

  const [firstName, setFirstName] = useState(passengers[0]?.firstName || 'Alexander');
  const [lastName, setLastName] = useState(passengers[0]?.lastName || 'Wright');
  const [email, setEmail] = useState(passengers[0]?.email || 'alexander@goldenwing.luxury');
  const [phone, setPhone] = useState(passengers[0]?.phone || '+1 555 234 5678');
  const [passport, setPassport] = useState(passengers[0]?.passportNumber || 'P89201948');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');

  const handleContinue = () => {
    updatePassenger(0, {
      firstName,
      lastName,
      email,
      phone,
      passportNumber: passport,
      gender,
    });
    router.push('/seat-selection');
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
          <Text style={styles.headerTitle}>Passenger Details</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flexOne}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            {/* Step Indicator */}
            <View style={styles.stepRow}>
              <View style={styles.stepActive}>
                <Text style={styles.stepNumberActive}>1</Text>
                <Text style={styles.stepLabelActive}>Passenger</Text>
              </View>
              <View style={styles.stepDivider} />
              <View style={styles.stepInactive}>
                <Text style={styles.stepNumber}>2</Text>
                <Text style={styles.stepLabel}>Seats</Text>
              </View>
              <View style={styles.stepDivider} />
              <View style={styles.stepInactive}>
                <Text style={styles.stepNumber}>3</Text>
                <Text style={styles.stepLabel}>Payment</Text>
              </View>
            </View>

            {/* Passenger 1 Card */}
            <View style={styles.formCard}>
              <View style={styles.cardHeader}>
                <Ionicons name="person" size={18} color={Colors.primary} />
                <Text style={styles.cardTitle}>Primary Guest (Adult 1)</Text>
              </View>

              {/* Gender Radio */}
              <View style={styles.genderRow}>
                {(['male', 'female', 'other'] as const).map((g) => (
                  <TouchableOpacity
                    key={g}
                    onPress={() => setGender(g)}
                    style={[
                      styles.genderPill,
                      gender === g && styles.genderPillActive,
                    ]}>
                    <Text
                      style={[
                        styles.genderText,
                        gender === g && styles.genderTextActive,
                      ]}>
                      {g.charAt(0).toUpperCase() + g.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* First Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>FIRST NAME</Text>
                <TextInput
                  style={styles.textInput}
                  value={firstName}
                  onChangeText={setFirstName}
                  placeholder="First Name"
                  placeholderTextColor={Colors.textMuted}
                />
              </View>

              {/* Last Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>LAST NAME</Text>
                <TextInput
                  style={styles.textInput}
                  value={lastName}
                  onChangeText={setLastName}
                  placeholder="Last Name"
                  placeholderTextColor={Colors.textMuted}
                />
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>EMAIL FOR TICKETS & NOTIFICATIONS</Text>
                <TextInput
                  style={styles.textInput}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="name@example.com"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Phone */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>MOBILE PHONE</Text>
                <TextInput
                  style={styles.textInput}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="+1 (555) 000-0000"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="phone-pad"
                />
              </View>

              {/* Passport Number */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>PASSPORT NUMBER (INTERNATIONAL)</Text>
                <TextInput
                  style={styles.textInput}
                  value={passport}
                  onChangeText={setPassport}
                  placeholder="Passport ID"
                  placeholderTextColor={Colors.textMuted}
                  autoCapitalize="characters"
                />
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom CTA */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            onPress={handleContinue}
            activeOpacity={0.85}
            style={styles.continueButton}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#B38F1F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueGradient}>
              <Text style={styles.continueText}>Select Seats</Text>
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
  flexOne: {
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
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
  },
  stepActive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepNumberActive: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.primary,
    color: '#080808',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '700',
    fontSize: 11,
  },
  stepLabelActive: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
  stepInactive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#202020',
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    fontSize: 11,
  },
  stepLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  stepDivider: {
    width: 32,
    height: 1,
    backgroundColor: '#262626',
    marginHorizontal: Spacing.sm,
  },
  formCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  cardTitle: {
    ...Typography.title,
    color: Colors.text,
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
    fontWeight: '700',
  },
  inputGroup: {
    gap: Spacing.xs,
  },
  inputLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 1,
    fontSize: 10,
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.base,
    height: 48,
    color: Colors.text,
    ...Typography.body,
  },
  bottomBar: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    backgroundColor: '#0D0D0D',
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  continueButton: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  continueGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.base,
    gap: Spacing.sm,
  },
  continueText: {
    ...Typography.button,
    color: '#080808',
    fontWeight: '700',
  },
});
