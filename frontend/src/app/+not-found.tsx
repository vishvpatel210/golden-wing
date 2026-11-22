import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: 'Route Not Found', headerShown: false }} />
      <View style={styles.container}>
        <LinearGradient
          colors={['#161309', '#080808', '#000000']}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.content}>
          <View style={styles.iconBadge}>
            <Ionicons name="airplane-outline" size={56} color={Colors.primary} />
          </View>

          <Text style={styles.brandTitle}>GOLDENWING</Text>
          <Text style={styles.title}>Flight Path Not Found</Text>
          <Text style={styles.subtitle}>
            The private terminal or screen you are trying to reach has moved or is currently unavailable.
          </Text>

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.85}
            onPress={() => router.replace('/(auth)/splash')}>
            <LinearGradient
              colors={['#F5D76E', '#D4AF37', '#997E24']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradient}>
              <Ionicons name="arrow-back" size={18} color="#080808" />
              <Text style={styles.buttonText}>Return to Terminal</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  content: {
    alignItems: 'center',
    maxWidth: 340,
  },
  iconBadge: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  brandTitle: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 3,
    fontWeight: '800',
    fontSize: 10,
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.xxl,
  },
  button: {
    width: '100%',
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.xs,
  },
  buttonText: {
    ...Typography.button,
    color: '#080808',
    fontWeight: '700',
  },
});
