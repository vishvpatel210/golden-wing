import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

const FEATURED_DESTINATIONS = [
  {
    id: 'dxb',
    city: 'Dubai',
    country: 'United Arab Emirates',
    price: '$1,850',
    tag: 'Private Lounges',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'lhr',
    city: 'London',
    country: 'United Kingdom',
    price: '$2,100',
    tag: 'First Class Royal',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'hnd',
    city: 'Tokyo',
    country: 'Japan',
    price: '$2,450',
    tag: 'Sky Suite A350',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'jfk',
    city: 'New York',
    country: 'United States',
    price: '$2,680',
    tag: 'Direct Supersonic',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&auto=format&fit=crop&q=80',
  },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#141108', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSub}>GLOBAL CHARTER & FLEET</Text>
          <Text style={styles.headerTitle}>Curated Destinations</Text>
          <Text style={styles.headerDesc}>
            Discover elite routes operated by GoldenWing Boeing 777-X and Airbus A350-1000 flagships.
          </Text>
        </View>

        {/* Featured Grid */}
        <View style={styles.grid}>
          {FEATURED_DESTINATIONS.map((dest) => (
            <TouchableOpacity
              key={dest.id}
              activeOpacity={0.88}
              style={styles.card}>
              <Image source={{ uri: dest.image }} style={styles.cardImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.85)', '#080808']}
                style={styles.cardGradient}
              />
              <View style={styles.cardBadge}>
                <Text style={styles.cardBadgeText}>{dest.tag}</Text>
              </View>

              <View style={styles.cardInfo}>
                <View>
                  <Text style={styles.cardCity}>{dest.city}</Text>
                  <Text style={styles.cardCountry}>{dest.country}</Text>
                </View>
                <View style={styles.cardPriceBox}>
                  <Text style={styles.fromLabel}>FROM</Text>
                  <Text style={styles.cardPrice}>{dest.price}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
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
  grid: {
    gap: Spacing.lg,
  },
  card: {
    height: 200,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardGradient: {
    ...StyleSheet.absoluteFill,
  },
  cardBadge: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    backgroundColor: 'rgba(212, 175, 55, 0.85)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.pill,
  },
  cardBadgeText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '700',
  },
  cardInfo: {
    position: 'absolute',
    bottom: Spacing.base,
    left: Spacing.base,
    right: Spacing.base,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardCity: {
    ...Typography.h3,
    color: Colors.text,
  },
  cardCountry: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  cardPriceBox: {
    alignItems: 'flex-end',
  },
  fromLabel: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 1,
    fontSize: 10,
  },
  cardPrice: {
    ...Typography.title,
    color: Colors.primary,
    fontWeight: '700',
  },
});
