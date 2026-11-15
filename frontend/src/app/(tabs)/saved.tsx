import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useRouter } from 'expo-router';

export default function SavedFlightsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#141108', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerSub}>WISHLIST & ALERTS</Text>
          <Text style={styles.headerTitle}>Saved Journeys</Text>
          <Text style={styles.headerDesc}>
            Track real-time pricing and seat drops for your favorite routes.
          </Text>
        </View>

        {/* Saved Route Card */}
        <TouchableOpacity
          onPress={() => router.push('/flight-search')}
          activeOpacity={0.85}
          style={styles.card}>
          <LinearGradient
            colors={['#1C1A14', '#141414']}
            style={styles.cardGradient}>
            <View style={styles.cardHeader}>
              <View style={styles.routeHeader}>
                <Text style={styles.routeCode}>DXB → JFK</Text>
                <Text style={styles.routeClass}>First Class Suite</Text>
              </View>
              <Ionicons name="bookmark" size={20} color={Colors.primary} />
            </View>

            <View style={styles.priceRow}>
              <View>
                <Text style={styles.priceLabel}>LOWEST PRIVILEGE FARE</Text>
                <Text style={styles.priceValue}>$2,890</Text>
              </View>
              <View style={styles.trendBadge}>
                <Ionicons name="trending-down" size={14} color={Colors.success} />
                <Text style={styles.trendText}>-$180 this week</Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xxl,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  headerSub: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '700',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.text,
    marginVertical: Spacing.xs,
  },
  headerDesc: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  card: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardGradient: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  routeHeader: {
    gap: 2,
  },
  routeCode: {
    ...Typography.h2,
    color: Colors.text,
  },
  routeClass: {
    ...Typography.caption,
    color: Colors.primary,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: Spacing.md,
  },
  priceLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  priceValue: {
    ...Typography.h3,
    color: Colors.primary,
    fontWeight: '700',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.successBackground,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.pill,
  },
  trendText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '600',
  },
});
