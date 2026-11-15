import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { GoldenButton } from '@/components/common/GoldenButton';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    icon: 'airplane-outline',
    badge: 'ROYAL FLEET',
    title: 'Fly Beyond Excellence',
    subtitle:
      'Experience elite private aviation and premier commercial first-class suites, tailored dining, and priority airspace slots.',
  },
  {
    id: '2',
    icon: 'compass-outline',
    badge: 'GLOBAL REACH',
    title: 'Effortless Global Booking',
    subtitle:
      'Search, compare, and reserve top-tier flights across 180+ global destinations in seconds with verified live availability.',
  },
  {
    id: '3',
    icon: 'shield-checkmark-outline',
    badge: 'BESPOKE PERKS',
    title: 'Personal Concierge Care',
    subtitle:
      'Select your exact private suite, luxury meals, VIP tarmac transfers, and fast-track clearance in one refined application.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding } = useAuthStore();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const handleNext = async () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else {
      await completeOnboarding();
      router.replace('/(auth)/login');
    }
  };

  const handleSkip = async () => {
    await completeOnboarding();
    router.replace('/(auth)/login');
  };

  const currentSlide = SLIDES[currentSlideIndex];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#141108', '#080808', '#050505']}
        style={StyleSheet.absoluteFill}
      />

      {/* Header with Skip */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Ionicons name="airplane" size={20} color={Colors.primary} />
          <Text style={styles.headerBrand}>GOLDENWING</Text>
        </View>
        <TouchableOpacity
          onPress={handleSkip}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <Text style={styles.skipButton}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Slide Content */}
      <View style={styles.slideContainer}>
        <View style={styles.badgePill}>
          <Text style={styles.badgeText}>{currentSlide.badge}</Text>
        </View>

        <View style={styles.iconCircle}>
          <LinearGradient
            colors={['#242014', '#151515']}
            style={styles.iconBackground}>
            <Ionicons
              name={currentSlide.icon as any}
              size={56}
              color={Colors.primary}
            />
          </LinearGradient>
        </View>

        <Text style={styles.title}>{currentSlide.title}</Text>
        <Text style={styles.subtitle}>{currentSlide.subtitle}</Text>
      </View>

      {/* Footer Navigation */}
      <View style={styles.footer}>
        {/* Indicators */}
        <View style={styles.paginationDots}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentSlideIndex && styles.activeDot,
              ]}
            />
          ))}
        </View>

        {/* Action Button */}
        <GoldenButton
          title={currentSlideIndex === SLIDES.length - 1 ? 'Enter GoldenWing' : 'Continue'}
          onPress={handleNext}
          rightIcon="arrow-forward"
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.base,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  headerBrand: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '700',
  },
  skipButton: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  slideContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
  },
  badgePill: {
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.pill,
    marginBottom: Spacing.xl,
  },
  badgeText: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '700',
    fontSize: 10,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  iconBackground: {
    width: 104,
    height: 104,
    borderRadius: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingBottom: Spacing.xl,
    gap: Spacing.xl,
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#262626',
  },
  activeDot: {
    width: 24,
    backgroundColor: Colors.primary,
  },
});
