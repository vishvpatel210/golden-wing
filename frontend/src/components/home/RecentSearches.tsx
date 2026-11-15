import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useBookingStore } from '@/store/bookingStore';
import { FlightSearchParams } from '@/types/flight';
import { useRouter } from 'expo-router';

export const RecentSearches: React.FC = () => {
  const router = useRouter();
  const { recentSearches, setSearchParams } = useBookingStore();

  if (recentSearches.length === 0) {
    return null;
  }

  const handleSelectRecent = (search: FlightSearchParams) => {
    setSearchParams(search);
    router.push('/flight-search');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>RECENT SEARCHES</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {recentSearches.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleSelectRecent(item)}
            activeOpacity={0.8}
            style={styles.card}>
            <View style={styles.routeRow}>
              <Text style={styles.airportCode}>{item.origin.code}</Text>
              <Ionicons name="airplane" size={12} color={Colors.primary} />
              <Text style={styles.airportCode}>{item.destination.code}</Text>
            </View>

            <Text style={styles.metaText}>
              {item.departureDate} • {item.travelClass}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.sm,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xs,
  },
  sectionTitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    fontSize: 10,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: 2,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  airportCode: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '700',
  },
  metaText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
});
