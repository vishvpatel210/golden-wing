import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { AddOnOption } from '@/types/booking';
import { formatCurrency } from '@/utils/formatters';
import { GoldenButton } from '@/components/common/GoldenButton';

interface AddOnCategory {
  category: string;
  items: AddOnOption[];
}

const ADD_ON_CATEGORIES: AddOnCategory[] = [
  {
    category: 'EXTRA BAGGAGE PRIVILEGES',
    items: [
      {
        id: 'addon_bag_10kg',
        title: 'Extra 10kg Baggage Allowance',
        description: 'Ideal for extended business or leisure shopping trips.',
        price: 45,
        icon: 'briefcase-outline',
      },
      {
        id: 'addon_bag_20kg',
        title: 'Heavy Royal 20kg Allowance',
        description: 'Includes priority red baggage tags and direct car transfer.',
        price: 85,
        icon: 'archive-outline',
      },
    ],
  },
  {
    category: 'MICHELIN-INSPIRED DINING',
    items: [
      {
        id: 'addon_meal_caviar',
        title: 'Royal Caviar & Champagne Course',
        description: 'Imperial Ossetra caviar paired with vintage Dom Pérignon.',
        price: 120,
        icon: 'wine-outline',
      },
      {
        id: 'addon_meal_wagyu',
        title: 'A5 Wagyu & Black Truffle Entrée',
        description: 'Pan-seared Japanese Wagyu tenderloin with seasonal truffles.',
        price: 95,
        icon: 'restaurant-outline',
      },
      {
        id: 'addon_meal_vegan',
        title: 'Organic Botanical Vegan Feast',
        description: 'Farm-to-table organic multi-course with rare tea pairings.',
        price: 65,
        icon: 'leaf-outline',
      },
    ],
  },
  {
    category: 'TRAVEL INSURANCE & SECURITY',
    items: [
      {
        id: 'addon_insurance_guard',
        title: 'Royal Travel Guard Comprehensive',
        description: 'Full medical coverage up to $500,000, lost luggage indemnity, and zero-deductible cancellation protection.',
        price: 45,
        icon: 'shield-checkmark-outline',
      },
    ],
  },
  {
    category: 'VIP AIRPORT TRANSFERS & BOARDING',
    items: [
      {
        id: 'addon_vip_tarmac',
        title: 'VIP Tarmac Chauffeur & Lounge Pass',
        description: 'Private Maybach transfer directly from aircraft to GoldenWing Private Lounge.',
        price: 110,
        icon: 'car-sport-outline',
      },
      {
        id: 'addon_fast_track',
        title: 'Diplomatic Fast-Track Security',
        description: 'Dedicated immigration lane clearance with zero airport queueing.',
        price: 55,
        icon: 'flash-outline',
      },
    ],
  },
  {
    category: 'SPECIAL ASSISTANCE (COMPLIMENTARY)',
    items: [
      {
        id: 'addon_assist_wheelchair',
        title: 'Wheelchair & Mobility Escort',
        description: 'Dedicated personal assistant from terminal entrance to suite.',
        price: 0,
        icon: 'accessibility-outline',
      },
      {
        id: 'addon_assist_diet',
        title: 'Custom Allergen-Free Preparation',
        description: 'Direct galley briefing for strict gluten-free or allergen controls.',
        price: 0,
        icon: 'medkit-outline',
      },
    ],
  },
];

export default function AddOnsScreen() {
  const router = useRouter();
  const { toggleAddOn, selectedAddOns } = useBookingStore();

  // Active chosen add-on IDs
  const [chosenIds, setChosenIds] = useState<string[]>(() => {
    if (selectedAddOns.length > 0) {
      return selectedAddOns.map((a) => a.id);
    }
    return ['addon_insurance_guard']; // Default recommended
  });

  const handleToggle = (item: AddOnOption) => {
    setChosenIds((prev) => {
      const exists = prev.includes(item.id);
      if (exists) {
        return prev.filter((id) => id !== item.id);
      }
      return [...prev, item.id];
    });

    toggleAddOn(item);
  };

  const calculateAddOnsTotal = () => {
    let total = 0;
    ADD_ON_CATEGORIES.forEach((cat) => {
      cat.items.forEach((item) => {
        if (chosenIds.includes(item.id)) {
          total += item.price;
        }
      });
    });
    return total;
  };

  const handleContinue = () => {
    router.push('/payment');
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
            <Text style={styles.headerTitle}>Tailor Your Flight</Text>
            <Text style={styles.headerSub}>Step 3 of 3 • Royal Add-ons</Text>
          </View>

          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {ADD_ON_CATEGORIES.map((cat, catIdx) => (
            <View key={catIdx} style={styles.categorySection}>
              <Text style={styles.categoryTitle}>{cat.category}</Text>

              <View style={styles.itemsWrapper}>
                {cat.items.map((item) => {
                  const isSelected = chosenIds.includes(item.id);

                  return (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => handleToggle(item)}
                      activeOpacity={0.85}
                      style={[
                        styles.itemCard,
                        isSelected && styles.itemCardSelected,
                      ]}>
                      <LinearGradient
                        colors={
                          isSelected
                            ? ['#242014', '#181610']
                            : ['#181818', '#141414']
                        }
                        style={styles.itemGradient}>
                        <View style={styles.itemLeft}>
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

                          <View style={styles.infoCol}>
                            <Text style={styles.itemTitle}>{item.title}</Text>
                            <Text style={styles.itemDesc}>{item.description}</Text>
                            <Text style={styles.itemPrice}>
                              {item.price > 0
                                ? `+${formatCurrency(item.price)}`
                                : 'Complimentary'}
                            </Text>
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
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Bottom CTA Bar */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.addonsTotalLabel}>ADD-ONS TOTAL</Text>
            <Text style={styles.addonsTotalPrice}>
              +{formatCurrency(calculateAddOnsTotal())}
            </Text>
          </View>

          <GoldenButton
            title="Continue to Payment"
            onPress={handleContinue}
            rightIcon="lock-closed"
            size="md"
            style={{ width: 'auto', minWidth: 200 }}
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
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  categorySection: {
    gap: Spacing.sm,
  },
  categoryTitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    fontWeight: '800',
    fontSize: 10,
    marginLeft: 2,
  },
  itemsWrapper: {
    gap: Spacing.sm,
  },
  itemCard: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  itemCardSelected: {
    borderColor: Colors.primary,
  },
  itemGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.base,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
    marginTop: 2,
  },
  iconBadgeSelected: {
    backgroundColor: Colors.primary,
  },
  infoCol: {
    flex: 1,
    gap: 3,
  },
  itemTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  itemDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  itemPrice: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '800',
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
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
  },
  addonsTotalPrice: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '800',
  },
});
