import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

export default function PaymentScreen() {
  const router = useRouter();
  const { couponCode, discountPercentage, applyCoupon, removeCoupon } = useBookingStore();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const baseFare = 2450;
  const taxes = 180;
  const seatFare = 150;
  const addOnsFare = 45;
  const subtotal = baseFare + taxes + seatFare + addOnsFare;
  const discount = discountPercentage > 0 ? (subtotal * discountPercentage) / 100 : 0;
  const totalAmount = subtotal - discount;

  const handleApplyCoupon = () => {
    if (!inputCoupon) return;
    const res = applyCoupon(inputCoupon);
    setCouponFeedback(res.message);
  };

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      router.replace('/booking-confirmation');
    }, 1500);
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
          <Text style={styles.headerTitle}>Fare & Secure Payment</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Fare Summary Breakdown */}
          <View style={styles.card}>
            <Text style={styles.cardHeading}>FARE BREAKDOWN</Text>

            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Flight Base Fare (1 Adult)</Text>
              <Text style={styles.fareValue}>${baseFare}</Text>
            </View>

            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Aviation Taxes & Port Charges</Text>
              <Text style={styles.fareValue}>${taxes}</Text>
            </View>

            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Selected First Suite (2A)</Text>
              <Text style={styles.fareValue}>${seatFare}</Text>
            </View>

            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Royal Travel Guard Add-on</Text>
              <Text style={styles.fareValue}>${addOnsFare}</Text>
            </View>

            {discount > 0 && (
              <View style={styles.fareRow}>
                <Text style={styles.discountLabel}>Privilege Voucher ({couponCode})</Text>
                <Text style={styles.discountValue}>-${discount.toFixed(0)}</Text>
              </View>
            )}

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Payable</Text>
              <Text style={styles.totalValue}>${totalAmount.toFixed(0)}</Text>
            </View>
          </View>

          {/* Coupon Code Section */}
          <View style={styles.card}>
            <Text style={styles.cardHeading}>PROMOTIONAL PRIVILEGE CODE</Text>
            <View style={styles.couponInputRow}>
              <TextInput
                style={styles.couponInput}
                placeholder="Try GOLDEN15 or ROYAL20"
                placeholderTextColor={Colors.textMuted}
                value={inputCoupon}
                onChangeText={setInputCoupon}
                autoCapitalize="characters"
              />
              <TouchableOpacity
                onPress={handleApplyCoupon}
                style={styles.applyButton}>
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>

            {couponFeedback ? (
              <Text
                style={[
                  styles.couponMessage,
                  { color: discountPercentage > 0 ? Colors.success : Colors.danger },
                ]}>
                {couponFeedback}
              </Text>
            ) : null}
          </View>

          {/* Payment Method Selector */}
          <View style={styles.card}>
            <Text style={styles.cardHeading}>SELECT PAYMENT PROVIDER</Text>

            {/* UPI Option */}
            <TouchableOpacity
              onPress={() => setPaymentMethod('upi')}
              style={[
                styles.methodItem,
                paymentMethod === 'upi' && styles.methodItemActive,
              ]}>
              <Ionicons name="phone-portrait-outline" size={22} color={Colors.primary} />
              <View style={styles.methodInfo}>
                <Text style={styles.methodTitle}>Instant UPI / QR</Text>
                <Text style={styles.methodSubtitle}>Google Pay, PhonePe, Paytm, BHIM</Text>
              </View>
              <View
                style={[
                  styles.radio,
                  paymentMethod === 'upi' && styles.radioActive,
                ]}>
                {paymentMethod === 'upi' && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>

            {/* Credit / Debit Card Option */}
            <TouchableOpacity
              onPress={() => setPaymentMethod('card')}
              style={[
                styles.methodItem,
                paymentMethod === 'card' && styles.methodItemActive,
              ]}>
              <Ionicons name="card-outline" size={22} color={Colors.primary} />
              <View style={styles.methodInfo}>
                <Text style={styles.methodTitle}>Credit or Debit Card</Text>
                <Text style={styles.methodSubtitle}>Visa, Mastercard, Amex, Diners Club</Text>
              </View>
              <View
                style={[
                  styles.radio,
                  paymentMethod === 'card' && styles.radioActive,
                ]}>
                {paymentMethod === 'card' && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.bottomTotalLabel}>AUTHORIZED TOTAL</Text>
            <Text style={styles.bottomTotalValue}>${totalAmount.toFixed(0)}</Text>
          </View>

          <TouchableOpacity
            onPress={handlePay}
            disabled={isProcessing}
            activeOpacity={0.85}
            style={styles.payButton}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#B38F1F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.payGradient}>
              {isProcessing ? (
                <ActivityIndicator color="#080808" />
              ) : (
                <>
                  <Ionicons name="lock-closed" size={16} color="#080808" />
                  <Text style={styles.payText}>Authorize & Pay</Text>
                </>
              )}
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
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.sm,
  },
  cardHeading: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  },
  totalLabel: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  totalValue: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '700',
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
  applyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.md,
  },
  applyButtonText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '700',
  },
  couponMessage: {
    ...Typography.caption,
    fontWeight: '600',
    marginTop: 2,
  },
  methodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    gap: Spacing.md,
  },
  methodItemActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  methodSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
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
    fontSize: 10,
    letterSpacing: 1,
  },
  bottomTotalValue: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '700',
  },
  payButton: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  payGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    gap: Spacing.xs,
  },
  payText: {
    ...Typography.button,
    color: '#080808',
    fontWeight: '700',
  },
});
