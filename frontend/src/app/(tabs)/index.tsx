import React, { useState } from 'react';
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
import { Airport, TravelClass } from '@/types/flight';
import { AirportSelectorModal } from '@/components/home/AirportSelectorModal';
import { PassengerClassModal } from '@/components/home/PassengerClassModal';
import { DatePickerModal } from '@/components/home/DatePickerModal';
import { PromotionsCarousel } from '@/components/home/PromotionsCarousel';
import { PopularDestinations } from '@/components/home/PopularDestinations';
import { RecentSearches } from '@/components/home/RecentSearches';
import { GoldenButton } from '@/components/common/GoldenButton';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const {
    searchParams,
    setSearchParams,
    swapAirports,
    addRecentSearch,
  } = useBookingStore();

  // Modals state
  const [airportModalType, setAirportModalType] = useState<'origin' | 'destination' | null>(null);
  const [showPassengerModal, setShowPassengerModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);

  // Time-based greeting helper
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'GOOD MORNING';
    if (hour < 18) return 'GOOD AFTERNOON';
    return 'GOOD EVENING';
  };

  const handleSearchFlights = () => {
    addRecentSearch(searchParams);
    router.push('/flight-search');
  };

  const isRoundTrip = searchParams.tripType === 'round-trip';

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#161309', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Bar: Personalized Greeting & Profile */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingSub}>{getGreeting()}</Text>
            <Text style={styles.userName}>{user?.name || 'Valued Guest'}</Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push('/(tabs)/profile')}
            style={styles.avatarContainer}
            activeOpacity={0.8}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarFallback}>
                <Ionicons name="person" size={20} color={Colors.primary} />
              </View>
            )}
            <View style={styles.royalBadge}>
              <Ionicons name="shield-checkmark" size={10} color="#080808" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Flight Search Card */}
        <View style={styles.searchCard}>
          <LinearGradient
            colors={['#201E17', '#151515', '#0F0E0B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}>
            {/* Trip Type Toggle (One-Way vs Round-Trip) */}
            <View style={styles.tripTypeRow}>
              <TouchableOpacity
                onPress={() => setSearchParams({ tripType: 'one-way' })}
                style={[
                  styles.tripTypePill,
                  !isRoundTrip && styles.tripTypePillActive,
                ]}>
                <Text
                  style={[
                    styles.tripTypeText,
                    !isRoundTrip && styles.tripTypeTextActive,
                  ]}>
                  One Way
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSearchParams({ tripType: 'round-trip' })}
                style={[
                  styles.tripTypePill,
                  isRoundTrip && styles.tripTypePillActive,
                ]}>
                <Text
                  style={[
                    styles.tripTypeText,
                    isRoundTrip && styles.tripTypeTextActive,
                  ]}>
                  Round Trip
                </Text>
              </TouchableOpacity>
            </View>

            {/* Airport Route Selector (From & To) */}
            <View style={styles.routeContainer}>
              {/* Origin Airport */}
              <TouchableOpacity
                onPress={() => setAirportModalType('origin')}
                activeOpacity={0.75}
                style={styles.airportBox}>
                <Text style={styles.airportBoxLabel}>FROM</Text>
                <Text style={styles.airportCode}>{searchParams.origin.code}</Text>
                <Text style={styles.airportCity} numberOfLines={1}>
                  {searchParams.origin.city}
                </Text>
              </TouchableOpacity>

              {/* Swap Button */}
              <TouchableOpacity
                onPress={swapAirports}
                style={styles.swapButton}
                activeOpacity={0.8}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <LinearGradient
                  colors={['#F5D76E', '#D4AF37']}
                  style={styles.swapGradient}>
                  <Ionicons name="swap-horizontal" size={18} color="#080808" />
                </LinearGradient>
              </TouchableOpacity>

              {/* Destination Airport */}
              <TouchableOpacity
                onPress={() => setAirportModalType('destination')}
                activeOpacity={0.75}
                style={[styles.airportBox, styles.airportBoxRight]}>
                <Text style={styles.airportBoxLabel}>TO</Text>
                <Text style={styles.airportCode}>{searchParams.destination.code}</Text>
                <Text style={styles.airportCity} numberOfLines={1}>
                  {searchParams.destination.city}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Date Pickers */}
            <TouchableOpacity
              onPress={() => setShowDateModal(true)}
              activeOpacity={0.75}
              style={styles.selectorItem}>
              <View style={styles.selectorLeft}>
                <Ionicons name="calendar-outline" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.selectorLabel}>TRAVEL DATE(S)</Text>
                  <Text style={styles.selectorValue}>
                    {searchParams.departureDate}
                    {isRoundTrip && searchParams.returnDate
                      ? `  →  ${searchParams.returnDate}`
                      : '  (One Way)'}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>

            {/* Passenger & Travel Class Selector */}
            <TouchableOpacity
              onPress={() => setShowPassengerModal(true)}
              activeOpacity={0.75}
              style={styles.selectorItem}>
              <View style={styles.selectorLeft}>
                <Ionicons name="people-outline" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.selectorLabel}>PASSENGERS & CABIN</Text>
                  <Text style={styles.selectorValue}>
                    {searchParams.passengers.adults} Adult
                    {searchParams.passengers.children > 0
                      ? `, ${searchParams.passengers.children} Child`
                      : ''}
                    {'  •  '}
                    {searchParams.travelClass.replace('_', ' ').toUpperCase()}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>

            {/* Search Flights CTA Button */}
            <GoldenButton
              title="Search Available Flights"
              onPress={handleSearchFlights}
              leftIcon="search"
              size="lg"
            />
          </LinearGradient>
        </View>

        {/* Recent Searches */}
        <RecentSearches />

        {/* Promotional Offers Carousel */}
        <PromotionsCarousel />

        {/* Popular Destinations Showcase */}
        <PopularDestinations />
      </ScrollView>

      {/* Airport Selection Modal */}
      <AirportSelectorModal
        visible={Boolean(airportModalType)}
        onClose={() => setAirportModalType(null)}
        title={airportModalType === 'origin' ? 'Select Departure Airport' : 'Select Arrival Airport'}
        selectedCode={airportModalType === 'origin' ? searchParams.origin.code : searchParams.destination.code}
        onSelect={(airport: Airport) => {
          if (airportModalType === 'origin') {
            setSearchParams({ origin: airport });
          } else {
            setSearchParams({ destination: airport });
          }
        }}
      />

      {/* Passenger & Class Selection Modal */}
      <PassengerClassModal
        visible={showPassengerModal}
        onClose={() => setShowPassengerModal(false)}
        initialCounts={searchParams.passengers}
        initialClass={searchParams.travelClass}
        onApply={(counts, travelClass: TravelClass) => {
          setSearchParams({
            passengers: counts,
            travelClass,
          });
        }}
      />

      {/* Date Picker Modal */}
      <DatePickerModal
        visible={showDateModal}
        onClose={() => setShowDateModal(false)}
        departureDate={searchParams.departureDate}
        returnDate={searchParams.returnDate}
        isRoundTrip={isRoundTrip}
        onSelectDates={(dep, ret) => {
          setSearchParams({
            departureDate: dep,
            returnDate: ret,
          });
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    marginBottom: Spacing.lg,
  },
  greetingSub: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '700',
    fontSize: 10,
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
    marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.35)',
    marginBottom: Spacing.base,
  },
  cardGradient: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  tripTypeRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    backgroundColor: '#121212',
    padding: 3,
    borderRadius: BorderRadius.pill,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tripTypePill: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
  },
  tripTypePillActive: {
    backgroundColor: Colors.primary,
  },
  tripTypeText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  tripTypeTextActive: {
    color: '#080808',
    fontWeight: '800',
  },
  routeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  airportBox: {
    flex: 1,
  },
  airportBoxRight: {
    alignItems: 'flex-end',
  },
  airportBoxLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1,
    fontSize: 9,
    fontWeight: '700',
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
    marginHorizontal: Spacing.sm,
  },
  swapGradient: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  selectorLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
  },
  selectorValue: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 2,
  },
});
