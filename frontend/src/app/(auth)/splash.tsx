import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, isOnboarded, checkAuth, isLoading } = useAuthStore();

  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.85);

  useEffect(() => {
    checkAuth();

    opacity.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.ease) });
    scale.value = withSpring(1, { damping: 12, stiffness: 90 });
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        if (!isOnboarded) {
          router.replace('/(auth)/onboarding');
        } else if (isAuthenticated) {
          router.replace('/(tabs)/index');
        } else {
          router.replace('/(auth)/login');
        }
      }, 2200);

      return () => clearTimeout(timer);
    }
  }, [isLoading, isAuthenticated, isOnboarded]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#161309', '#080808', '#000000']}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View style={[styles.content, animatedStyle]}>
        {/* Luxury Gold Icon Emblem */}
        <View style={styles.logoBadge}>
          <LinearGradient
            colors={['#F5D76E', '#D4AF37', '#997E24']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGradient}>
            <Ionicons name="airplane" size={44} color="#080808" />
          </LinearGradient>
        </View>

        {/* Brand Name */}
        <Text style={styles.brandTitle}>GOLDENWING</Text>
        <Text style={styles.tagline}>ELEVATED PRIVATE & COMMERCIAL LUXURY</Text>

        <View style={styles.separator}>
          <View style={styles.separatorLine} />
          <Ionicons name="diamond-outline" size={14} color={Colors.primary} />
          <View style={styles.separatorLine} />
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>FIRST CLASS GLOBAL AVIATION</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    padding: 3,
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    marginBottom: Spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    ...Typography.h1,
    color: Colors.primary,
    letterSpacing: 4,
    marginBottom: Spacing.xs,
  },
  tagline: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 2.5,
    marginBottom: Spacing.lg,
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    width: width * 0.45,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
  },
  footer: {
    position: 'absolute',
    bottom: Spacing.xxl,
    alignItems: 'center',
  },
  footerText: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 2,
    fontSize: 10,
  },
});
