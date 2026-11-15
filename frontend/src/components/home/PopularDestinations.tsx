import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { Airport } from '@/types/flight';
import { MAJOR_AIRPORTS } from '@/constants/airports';
import { useBookingStore } from '@/store/bookingStore';

interface DestinationItem {
  id: string;
  airportCode: string;
  city: string;
  country: string;
  price: string;
  image: string;
  tag: string;
}

const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dxb',
    airportCode: 'DXB',
    city: 'Dubai',
    country: 'United Arab Emirates',
    price: '$1,850',
    tag: 'Private Lounges',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'lhr',
    airportCode: 'LHR',
    city: 'London',
    country: 'United Kingdom',
    price: '$2,100',
    tag: 'Royal Flagship',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'hnd',
    airportCode: 'HND',
    city: 'Tokyo',
    country: 'Japan',
    price: '$2,450',
    tag: 'Sky Suite',
    image:
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'jfk',
    airportCode: 'JFK',
    city: 'New York',
    country: 'United States',
    price: '$2,680',
    tag: 'Non-stop Direct',
    image:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'zrh',
    airportCode: 'ZRH',
    city: 'Zurich',
    country: 'Switzerland',
    price: '$1,980',
    tag: 'Alpine Luxury',
    image:
      'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&auto=format&fit=crop&q=80',
  },
];

export const PopularDestinations: React.FC = () => {
  const { setSearchParams } = useBookingStore();

  const handleSelectDestination = (code: string) => {
    const matchedAirport = MAJOR_AIRPORTS.find((a) => a.code === code);
    if (matchedAirport) {
      setSearchParams({ destination: matchedAirport });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>POPULAR DESTINATIONS</Text>
        <Text style={styles.subtitle}>Handpicked Royal Charter Routes</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {DESTINATIONS.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => handleSelectDestination(item.airportCode)}
            activeOpacity={0.88}
            style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.85)', '#080808']}
              style={styles.gradient}
            />

            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.tag}</Text>
            </View>

            <View style={styles.info}>
              <View>
                <Text style={styles.city}>{item.city}</Text>
                <Text style={styles.country}>{item.country}</Text>
              </View>
              <View style={styles.priceCol}>
                <Text style={styles.fromLabel}>FROM</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
    width: 220,
    height: 180,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFill,
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: 'rgba(212, 175, 55, 0.85)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.pill,
  },
  badgeText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '800',
    fontSize: 9,
  },
  info: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    right: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  city: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  country: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  priceCol: {
    alignItems: 'flex-end',
  },
  fromLabel: {
    ...Typography.caption,
    color: Colors.primary,
    fontSize: 8,
    letterSpacing: 1,
  },
  price: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.primary,
  },
});
