import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';

const ADD_ON_ITEMS = [
  {
    id: 'addon_baggage',
    title: 'Additional 20kg Baggage',
    desc: 'Heavy luxury luggage allowance with priority baggage handling tags',
    price: 85,
    icon: 'briefcase',
  },
  {
    id: 'addon_meal',
    title: 'Michelin Star Chef Course',
    desc: 'Four-course curated dining with French champagne and caviar',
    price: 120,
    icon: 'restaurant',
  },
  {
    id: 'addon_insurance',
    title: 'Royal Travel Guard',
    desc: 'Full medical coverage, luggage protection, and flight delay indemnity',
    price: 45,
    icon: 'shield-checkmark',
  },
  {
    id: 'addon_priority',
    title: 'VIP Fast Track & Lounge',
    desc: 'Skip airport queues and relax in GoldenWing Private Suites Lounge',
    price: 110,
    icon: 'sparkles',
  },
];

export default function AddOnsScreen() {
  const router = useRouter();
  const { toggleAddOn, selectedAddOns } = useBookingStore();

  const [selectedIds, setSelectedIds] = useState<string[]>(['addon_insurance']);

  const handleToggle = (item: typeof ADD_ON_ITEMS[0]) => {
    setSelectedIds((prev) =>
      prev.includes(item.id)
        ? prev.filter((id) => id !== item.id)
        : [...prev, item.id]
    );
    toggleAddOn({
      id: item.id,
      title: item.title,
      description: item.desc,
      price: item.price,
      icon: item.icon,
    });
  };

  const calculateAddOnsTotal = () => {
    return ADD_ON_ITEMS.filter((item) => selectedIds.includes(item.id)).reduce(
      (sum, item) => sum + item.price,
      0
    );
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
          <Text style={styles.headerTitle}>Tailor Your Flight</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionHeading}>RECOMMENDED LUXURY ADD-ONS</Text>

          {ADD_ON_ITEMS.map((item) => {
            const isSelected = selectedIds.includes(item.id);

            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => handleToggle(item)}
                activeOpacity={0.85}
                style={[
                  styles.card,
                  isSelected && styles.cardSelected,
                ]}>
                <LinearGradient
                  colors={isSelected ? ['#242014', '#181610'] : ['#181818', '#141414']}
                  style={styles.cardGradient}>
                  <View style={styles.cardLeft}>
                    <View
                      style={[
                        styles.iconBadge,
                        isSelected && styles.iconBadgeSelected,
                      ]}>
                      <Ionicons
                        name={item.icon as any}
                        size={22}
                        color={isSelected ? '#080808' : Colors.primary}
                      />
                    </View>

                    <View style={styles.cardInfo}>
                      <Text style={styles.cardTitle}>{item.title}</Text>
                      <Text style={styles.cardDesc}>{item.desc}</Text>
                      <Text style={styles.cardPrice}>+${item.price}</Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.checkbox,
                      isSelected && styles.checkboxSelected,
                    ]}>
                    {isSelected && (
                      <Ionicons name="checkmark" size={16} color="#080808" />
                    )}
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.addonsTotalLabel}>ADD-ONS TOTAL</Text>
            <Text style={styles.addonsTotalPrice}>+${calculateAddOnsTotal()}</Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push('/payment')}
            activeOpacity={0.85}
            style={styles.continueButton}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#B38F1F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueGradient}>
              <Text style={styles.continueText}>Go to Payment</Text>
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
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
  },
  sectionHeading: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },
  card: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardSelected: {
    borderColor: Colors.primary,
  },
  cardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.base,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
    paddingRight: Spacing.sm,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBadgeSelected: {
    backgroundColor: Colors.primary,
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  cardDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  cardPrice: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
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
  addonsTotalLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  addonsTotalPrice: {
    ...Typography.h3,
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
