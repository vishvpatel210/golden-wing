import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { bookingService } from '@/services/bookingService';
import { notificationService } from '@/services/notificationService';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency } from '@/utils/formatters';
import { GoldenButton } from '@/components/common/GoldenButton';
import { GoldenLoader } from '@/components/common/GoldenLoader';

type PaymentTab = 'upi' | 'card' | 'netbanking';

export default function PaymentScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const {
    selectedFlight,
    searchParams,
    passengers,
    selectedSeats,
    selectedAddOns,
    couponCode,
    discountPercentage,
    applyCoupon,
    removeCoupon,
    setCurrentBooking,
  } = useBookingStore();

  const [activePaymentTab, setActivePaymentTab] = useState<PaymentTab>('upi');
  const [promoInput, setPromoInput] = useState('');
  const [promoStatus, setPromoStatus] = useState<{ message: string; success: boolean } | null>(null);

  // Form states (Sandbox)
  const [upiId, setUpiId] = useState('alexander.wright@okaxis');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [cardName, setCardName] = useState('Alexander Wright');

  // Simulation states
  const [isProcessing, setIsProcessing] = useState(false);
  const [showFailureModal, setShowFailureModal] = useState(false);

  // Pricing calculations
  const flight = selectedFlight || {
    id: 'fl_gw_101',
    flightNumber: 'GW-101',
    airline: { name: 'GoldenWing Royal Flagship', code: 'GW', logo: '' },
    departure: { airport: searchParams.origin, time: `${searchParams.departureDate}T07:30:00Z` },
    arrival: { airport: searchParams.destination, time: `${searchParams.departureDate}T12:45:00Z` },
    pricing: { economy: 790, premium_economy: 1250, business: 2380, first: 3950 },
    durationMinutes: 435,
    stops: 0,
    aircraft: { model: 'Boeing 777-9X' },
    availableSeats: { economy: 10, premium_economy: 6, business: 4, first: 2 },
    baggage: { cabinKg: 14, checkInKg: 40 },
    policies: { cancellation: '', refund: '', reschedule: '' },
  };

  const guestCount = passengers.length > 0 ? passengers.length : 1;
  const travelClass = searchParams.travelClass;
  const baseRate = flight.pricing[travelClass] || 2380;
  const flightFare = baseRate * guestCount;
  const taxes = Math.round(flightFare * 0.08);
  const seatsFee = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const addOnsFee = selectedAddOns.reduce((acc, a) => acc + a.price, 0);

  const subtotal = flightFare + taxes + seatsFee + addOnsFee;
  const discountAmount = discountPercentage > 0 ? Math.round((subtotal * discountPercentage) / 100) : 0;
  const totalAmount = subtotal - discountAmount;

  const handleApplyCoupon = async () => {
    if (!promoInput.trim()) return;
    try {
      const serverRes = await bookingService.validateCoupon(promoInput.trim(), subtotal);
      if (serverRes) {
        applyCoupon(promoInput.trim());
        setPromoStatus({ message: `Coupon applied: ${serverRes.discountPercentage}% discount`, success: true });
        return;
      }
    } catch (e) {
      // fallback
    }
    const res = applyCoupon(promoInput.trim());
    setPromoStatus({ message: res.message, success: res.success });
  };

  const handleAuthorizePayment = () => {
    setIsProcessing(true);

    const txnId = `TXN_${Date.now()}`;
    const pnr = `GW${Math.floor(100000 + Math.random() * 900000)}X`;
    const bookingReference = `GW-ROYAL-${Math.floor(1000 + Math.random() * 9000)}`;

    // Sync with backend API
    bookingService.createBooking({
      flightId: flight.id,
      passengers,
      selectedSeats,
      addOns: selectedAddOns,
      travelClass,
      fare: {
        baseFare: flightFare,
        taxes,
        seatsFare: seatsFee,
        addOnsFare: addOnsFee,
        discount: discountAmount,
        totalAmount,
      },
    }).catch(() => {});

    setTimeout(() => {
      setIsProcessing(false);

      // Create official confirmed booking record in store
      const confirmedBooking = {
        id: `bk_${Date.now()}`,
        bookingReference,
        pnr,
        flight,
        passengers,
        selectedSeats,
        addOns: selectedAddOns,
        travelClass,
        status: 'confirmed' as const,
        fare: {
          baseFare: flightFare,
          taxes,
          seatsFare: seatsFee,
          addOnsFare: addOnsFee,
          discount: discountAmount,
          couponCode: discountPercentage > 0 ? couponCode : undefined,
          totalAmount,
        },
        payment: {
          method: activePaymentTab,
          transactionId: txnId,
          status: 'paid' as const,
          paidAt: new Date().toISOString(),
        },
        createdAt: new Date().toISOString(),
      };

      setCurrentBooking(confirmedBooking);
      notificationService.notifyBookingConfirmed(
        pnr,
        flight.flightNumber,
        `${flight.departure.airport.code} ➔ ${flight.arrival.airport.code}`
      ).catch(() => {});
      router.replace('/booking-confirmation');
    }, 1800);
  };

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
            <Text style={styles.headerTitle}>Fare & Authorization</Text>
            <Text style={styles.headerSub}>256-Bit Encrypted Gateway</Text>
          </View>

          <View style={styles.securityBadge}>
            <Ionicons name="shield-checkmark" size={16} color={Colors.success} />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Fare Summary Breakdown Card */}
          <View style={styles.card}>
            <Text style={styles.cardHeading}>ROYAL FARE SUMMARY</Text>

            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>
                Flight Base Fare ({guestCount} Guest{guestCount > 1 ? 's' : ''})
              </Text>
              <Text style={styles.fareValue}>{formatCurrency(flightFare)}</Text>
            </View>

            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Aviation & Terminal Taxes</Text>
              <Text style={styles.fareValue}>{formatCurrency(taxes)}</Text>
            </View>

            {seatsFee > 0 && (
              <View style={styles.fareRow}>
                <Text style={styles.fareLabel}>Selected Suites & Cabin Seats</Text>
                <Text style={styles.fareValue}>{formatCurrency(seatsFee)}</Text>
              </View>
            )}

            {addOnsFee > 0 && (
              <View style={styles.fareRow}>
                <Text style={styles.fareLabel}>Selected Luxury Add-ons</Text>
                <Text style={styles.fareValue}>{formatCurrency(addOnsFee)}</Text>
              </View>
            )}

            {discountAmount > 0 && (
              <View style={styles.fareRow}>
                <Text style={styles.discountLabel}>
                  Privilege Voucher ({couponCode})
                </Text>
                <Text style={styles.discountValue}>-{formatCurrency(discountAmount)}</Text>
              </View>
            )}

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <View>
                <Text style={styles.totalLabel}>Total Payable</Text>
                <Text style={styles.inclusiveText}>Includes all taxes & airport fees</Text>
              </View>
              <Text style={styles.totalValue}>{formatCurrency(totalAmount)}</Text>
            </View>
          </View>

          {/* Promotional Privilege Code Card */}
          <View style={styles.card}>
            <Text style={styles.cardHeading}>PROMOTIONAL PRIVILEGE CODE</Text>

            <View style={styles.couponInputRow}>
              <TextInput
                style={styles.couponInput}
                placeholder="Try GOLDEN15 or ROYAL20"
                placeholderTextColor={Colors.textMuted}
                value={promoInput}
                onChangeText={setPromoInput}
                autoCapitalize="characters"
              />
              <TouchableOpacity
                onPress={handleApplyCoupon}
                activeOpacity={0.8}
                style={styles.applyBtn}>
                <Text style={styles.applyBtnText}>Apply</Text>
              </TouchableOpacity>
            </View>

            {promoStatus && (
              <Text
                style={[
                  styles.promoFeedback,
                  { color: promoStatus.success ? Colors.success : Colors.danger },
                ]}>
                {promoStatus.message}
              </Text>
            )}
          </View>

          {/* Payment Method Selector Tabs */}
          <View style={styles.card}>
            <Text style={styles.cardHeading}>SELECT PAYMENT PROVIDER</Text>

            {/* Provider Tabs */}
            <View style={styles.paymentTabs}>
              <TouchableOpacity
                onPress={() => setActivePaymentTab('upi')}
                style={[
                  styles.paymentTabBtn,
                  activePaymentTab === 'upi' && styles.paymentTabBtnActive,
                ]}>
                <Ionicons
                  name="phone-portrait-outline"
                  size={16}
                  color={activePaymentTab === 'upi' ? '#080808' : Colors.primary}
                />
                <Text
                  style={[
                    styles.paymentTabText,
                    activePaymentTab === 'upi' && styles.paymentTabTextActive,
                  ]}>
                  Instant UPI
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setActivePaymentTab('card')}
                style={[
                  styles.paymentTabBtn,
                  activePaymentTab === 'card' && styles.paymentTabBtnActive,
                ]}>
                <Ionicons
                  name="card-outline"
                  size={16}
                  color={activePaymentTab === 'card' ? '#080808' : Colors.primary}
                />
                <Text
                  style={[
                    styles.paymentTabText,
                    activePaymentTab === 'card' && styles.paymentTabTextActive,
                  ]}>
                  Card
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setActivePaymentTab('netbanking')}
                style={[
                  styles.paymentTabBtn,
                  activePaymentTab === 'netbanking' && styles.paymentTabBtnActive,
                ]}>
                <Ionicons
                  name="business-outline"
                  size={16}
                  color={activePaymentTab === 'netbanking' ? '#080808' : Colors.primary}
                />
                <Text
                  style={[
                    styles.paymentTabText,
                    activePaymentTab === 'netbanking' && styles.paymentTabTextActive,
                  ]}>
                  Netbanking
                </Text>
              </TouchableOpacity>
            </View>

            {/* UPI Form */}
            {activePaymentTab === 'upi' && (
              <View style={styles.methodForm}>
                <Text style={styles.formInputLabel}>ENTER VIRTUAL PAYMENT ADDRESS (VPA / UPI ID)</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="at-outline" size={20} color={Colors.primary} />
                  <TextInput
                    style={styles.textInput}
                    value={upiId}
                    onChangeText={setUpiId}
                    placeholder="username@okhdfcbank"
                    placeholderTextColor={Colors.textMuted}
                    autoCapitalize="none"
                  />
                </View>

                {/* Popular UPI Apps Quick Select */}
                <View style={styles.upiBadgesRow}>
                  {['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'].map((app) => (
                    <View key={app} style={styles.upiAppBadge}>
                      <Text style={styles.upiAppText}>{app}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Credit / Debit Card Form (Sandbox) */}
            {activePaymentTab === 'card' && (
              <View style={styles.methodForm}>
                <Text style={styles.formInputLabel}>CARD NUMBER (TEST MODE)</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="card-outline" size={20} color={Colors.primary} />
                  <TextInput
                    style={styles.textInput}
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    placeholder="4242 4242 4242 4242"
                    placeholderTextColor={Colors.textMuted}
                    keyboardType="number-pad"
                  />
                </View>

                <View style={styles.cardHalfRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.formInputLabel}>EXPIRY DATE</Text>
                    <View style={styles.inputWrapper}>
                      <TextInput
                        style={styles.textInput}
                        value={cardExpiry}
                        onChangeText={setCardExpiry}
                        placeholder="MM/YY"
                        placeholderTextColor={Colors.textMuted}
                      />
                    </View>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.formInputLabel}>CVV / CVC</Text>
                    <View style={styles.inputWrapper}>
                      <TextInput
                        style={styles.textInput}
                        value={cardCvv}
                        onChangeText={setCardCvv}
                        placeholder="•••"
                        placeholderTextColor={Colors.textMuted}
                        secureTextEntry
                        keyboardType="number-pad"
                      />
                    </View>
                  </View>
                </View>

                <Text style={styles.formInputLabel}>CARDHOLDER NAME</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="person-outline" size={20} color={Colors.textSecondary} />
                  <TextInput
                    style={styles.textInput}
                    value={cardName}
                    onChangeText={setCardName}
                    placeholder="Name as on card"
                    placeholderTextColor={Colors.textMuted}
                    autoCapitalize="characters"
                  />
                </View>
              </View>
            )}

            {/* Netbanking Form */}
            {activePaymentTab === 'netbanking' && (
              <View style={styles.methodForm}>
                <Text style={styles.formInputLabel}>SELECT FINANCIAL INSTITUTION</Text>
                <View style={styles.bankGrid}>
                  {['HSBC Premier', 'Barclays Private', 'Emirates NBD', 'JPMorgan Chase'].map(
                    (bank, i) => (
                      <View key={i} style={styles.bankItem}>
                        <Ionicons name="business-outline" size={16} color={Colors.primary} />
                        <Text style={styles.bankText}>{bank}</Text>
                      </View>
                    )
                  )}
                </View>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.bottomTotalLabel}>TOTAL PAYABLE</Text>
            <Text style={styles.bottomTotalValue}>{formatCurrency(totalAmount)}</Text>
          </View>

          <GoldenButton
            title={`Authorize ${formatCurrency(totalAmount)}`}
            onPress={handleAuthorizePayment}
            leftIcon="lock-closed"
            size="md"
            style={{ width: 'auto', minWidth: 210 }}
            fullWidth={false}
          />
        </View>
      </View>

      {/* Processing Loader Modal */}
      <Modal visible={isProcessing} transparent animationType="fade">
        <View style={styles.processingBackdrop}>
          <View style={styles.processingCard}>
            <GoldenLoader message="Authorizing transaction with secure banking gateway..." />
          </View>
        </View>
      </Modal>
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
  securityBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(52, 199, 89, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(52, 199, 89, 0.3)',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.sm,
  },
  cardHeading: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    fontWeight: '800',
    fontSize: 10,
    marginBottom: Spacing.xs,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  fareLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  fareValue: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '600',
  },
  discountLabel: {
    ...Typography.bodySmall,
    color: Colors.success,
  },
  discountValue: {
    ...Typography.bodySmall,
    color: Colors.success,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: Spacing.xs,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.xs,
  },
  totalLabel: {
    ...Typography.body,
    fontWeight: '800',
    color: Colors.text,
  },
  inclusiveText: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
  },
  totalValue: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '800',
  },
  couponInputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  couponInput: {
    flex: 1,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.base,
    height: 48,
    color: Colors.text,
    ...Typography.body,
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.md,
  },
  applyBtnText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '800',
  },
  promoFeedback: {
    ...Typography.caption,
    fontWeight: '600',
    marginTop: 2,
  },
  paymentTabs: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  paymentTabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.inputBackground,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  paymentTabBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  paymentTabText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
    fontSize: 11,
  },
  paymentTabTextActive: {
    color: '#080808',
    fontWeight: '800',
  },
  methodForm: {
    gap: Spacing.xs,
    paddingTop: Spacing.xs,
  },
  formInputLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
    marginTop: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.base,
    height: 48,
    gap: Spacing.sm,
  },
  textInput: {
    flex: 1,
    color: Colors.text,
    ...Typography.body,
  },
  upiBadgesRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  upiAppBadge: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
  },
  upiAppText: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '600',
  },
  cardHalfRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  bankGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  bankItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
  },
  bankText: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '600',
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
  bottomTotalLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
  },
  bottomTotalValue: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '800',
  },
  processingBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  processingCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    padding: Spacing.xl,
    alignItems: 'center',
  },
});
