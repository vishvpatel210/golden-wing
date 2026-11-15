import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

interface Promo {
  code: string;
  title: string;
  desc: string;
  discount: string;
  expires: string;
}

const PROMOS: Promo[] = [
  {
    code: 'GOLDEN15',
    title: 'Autumn Royal Suites',
    desc: 'Enjoy 15% off First Class & Private Suite bookings worldwide.',
    discount: '15% OFF',
    expires: 'Valid until 30 Dec 2026',
  },
  {
    code: 'ROYAL20',
    title: 'London & Dubai Flagship',
    desc: 'Exclusive 20% privilege fare on Boeing 777-X non-stop routes.',
    discount: '20% OFF',
    expires: 'Limited availability',
  },
  {
    code: 'PREMIERPASS',
    title: 'Complimentary VIP Lounge',
    desc: 'Free access to GoldenWing Private Lounges on round trips.',
    discount: 'FREE PASS',
    expires: 'Tier 1 members',
  },
];

export const PromotionsCarousel: React.FC = () => {
  const { applyCoupon, couponCode } = useBookingStore();
  const [copiedCode, setCopiedCode] = useState<string>('');

  const handleApply = (code: string) => {
    applyCoupon(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 3000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>PRIVILEGED OFFERS</Text>
        <Text style={styles.subtitle}>Curated for GoldenWing Members</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {PROMOS.map((promo) => {
          const isApplied = couponCode === promo.code;

          return (
            <View key={promo.code} style={styles.card}>
              <LinearGradient
                colors={['#242014', '#171510', '#0F0E0A']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.cardGradient}>
                <View style={styles.cardTop}>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{promo.discount}</Text>
                  </View>
                  <Text style={styles.expiresText}>{promo.expires}</Text>
                </View>

                <Text style={styles.promoTitle}>{promo.title}</Text>
                <Text style={styles.promoDesc}>{promo.desc}</Text>

                <View style={styles.codeRow}>
                  <View style={styles.codeBox}>
                    <Ionicons name="pricetag-outline" size={14} color={Colors.primary} />
                    <Text style={styles.codeText}>{promo.code}</Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => handleApply(promo.code)}
                    activeOpacity={0.8}
                    style={[
                      styles.applyBtn,
                      isApplied && styles.applyBtnActive,
                    ]}>
                    <Text
                      style={[
                        styles.applyBtnText,
                        isApplied && styles.applyBtnTextActive,
                      ]}>
                      {isApplied ? 'Applied' : 'Tap to Apply'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.base,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '800',
    fontSize: 11,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  card: {
    width: 290,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.35)',
  },
  cardGradient: {
    padding: Spacing.base,
    gap: Spacing.sm,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  discountBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.pill,
  },
  discountText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '800',
    fontSize: 10,
  },
  expiresText: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
  },
  promoTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  promoDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  codeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  codeText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '800',
    letterSpacing: 1,
  },
  applyBtn: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderWidth: 1,
    borderColor: Colors.borderGold,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: BorderRadius.pill,
  },
  applyBtnActive: {
    backgroundColor: Colors.primary,
  },
  applyBtnText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 11,
  },
  applyBtnTextActive: {
    color: '#080808',
  },
});
