import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { useBookingStore } from '@/store/bookingStore';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { searchParams, swapAirports } = useBookingStore();

  const handleSearchFlights = () => {
    router.push('/flight-search');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#141108', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Personalized Top Bar */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingSub}>WELCOME ABOARD</Text>
            <Text style={styles.userName}>{user?.name || 'Valued Guest'}</Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push('/(tabs)/profile')}
            style={styles.avatarContainer}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarFallback}>
                <Ionicons name="person" size={20} color={Colors.primary} />
              </View>
            )}
            <View style={styles.royalBadge}>
              <Ionicons name="shield" size={10} color="#080808" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Hero Flight Search Card Preview */}
        <View style={styles.searchCard}>
          <LinearGradient
            colors={['#1F1D17', '#151515']}
            style={styles.cardGradient}>
            {/* Trip Type Selector */}
            <View style={styles.tripTypeRow}>
              <View style={styles.tripTypePill}>
                <Text style={styles.tripTypeActiveText}>One Way</Text>
              </View>
              <View style={styles.tripTypeInactivePill}>
                <Text style={styles.tripTypeInactiveText}>Round Trip</Text>
              </View>
            </View>

            {/* Airport Route Selector */}
            <View style={styles.routeContainer}>
              <View style={styles.airportBox}>
                <Text style={styles.airportCode}>{searchParams.origin.code}</Text>
                <Text style={styles.airportCity} numberOfLines={1}>
                  {searchParams.origin.city}
                </Text>
              </View>

              <TouchableOpacity
                onPress={swapAirports}
                style={styles.swapButton}
                activeOpacity={0.8}>
                <LinearGradient
                  colors={['#F5D76E', '#D4AF37']}
                  style={styles.swapGradient}>
                  <Ionicons name="swap-horizontal" size={18} color="#080808" />
                </LinearGradient>
              </TouchableOpacity>

              <View style={[styles.airportBox, styles.airportBoxRight]}>
                <Text style={styles.airportCode}>{searchParams.destination.code}</Text>
                <Text style={styles.airportCity} numberOfLines={1}>
                  {searchParams.destination.city}
                </Text>
              </View>
            </View>

            {/* Quick Details Row */}
            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <Ionicons name="calendar-outline" size={16} color={Colors.primary} />
                <View>
                  <Text style={styles.detailLabel}>DATE</Text>
                  <Text style={styles.detailValue}>{searchParams.departureDate}</Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                <Ionicons name="person-outline" size={16} color={Colors.primary} />
                <View>
                  <Text style={styles.detailLabel}>TRAVELLER</Text>
                  <Text style={styles.detailValue}>
                    {searchParams.passengers.adults} Adult • {searchParams.travelClass}
                  </Text>
                </View>
              </View>
            </View>

            {/* Search Flights CTA Button */}
            <TouchableOpacity
              onPress={handleSearchFlights}
              activeOpacity={0.85}
              style={styles.searchButton}>
              <LinearGradient
                colors={['#F5D76E', '#D4AF37', '#B38F1F']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.searchGradient}>
                <Ionicons name="search" size={18} color="#080808" />
                <Text style={styles.searchButtonText}>Search Available Flights</Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Quick Privilege Highlights */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ROYAL PRIVILEGES</Text>
          <Text style={styles.sectionBadge}>Tier 1</Text>
        </View>

        <View style={styles.perksRow}>
          <View style={styles.perkCard}>
            <Ionicons name="star" size={20} color={Colors.primary} />
            <Text style={styles.perkTitle}>Suite Class</Text>
            <Text style={styles.perkDesc}>Private cabins with lie-flat double beds</Text>
          </View>
          <View style={styles.perkCard}>
            <Ionicons name="shield-checkmark" size={20} color={Colors.primary} />
            <Text style={styles.perkTitle}>Instant Guard</Text>
            <Text style={styles.perkDesc}>Flexible cancellation & full refunds</Text>
          </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  greetingSub: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '700',
  },
  userName: {
    ...Typography.h2,
    color: Colors.text,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  avatarFallback: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  royalBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchCard: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
    marginBottom: Spacing.xxl,
  },
  cardGradient: {
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  tripTypeRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  tripTypePill: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
  },
  tripTypeActiveText: {
    ...Typography.caption,
    color: '#080808',
    fontWeight: '700',
  },
  tripTypeInactivePill: {
    backgroundColor: '#1E1E1E',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
  },
  tripTypeInactiveText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  routeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  airportBox: {
    flex: 1,
  },
  airportBoxRight: {
    alignItems: 'flex-end',
  },
  airportCode: {
    ...Typography.h1,
    color: Colors.text,
    letterSpacing: 1,
  },
  airportCity: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  swapButton: {
    marginHorizontal: Spacing.md,
  },
  swapGradient: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: Spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  detailLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  detailValue: {
    ...Typography.bodySmall,
    color: Colors.text,
    fontWeight: '600',
  },
  searchButton: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  searchGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.base,
    gap: Spacing.sm,
  },
  searchButtonText: {
    ...Typography.button,
    color: '#080808',
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.base,
  },
  sectionTitle: {
    ...Typography.title,
    color: Colors.text,
    letterSpacing: 1,
  },
  sectionBadge: {
    ...Typography.caption,
    color: Colors.primary,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.pill,
  },
  perksRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  perkCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    gap: Spacing.xs,
  },
  perkTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  perkDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
});
