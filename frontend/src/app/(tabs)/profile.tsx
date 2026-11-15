import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Modal,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { GoldenButton } from '@/components/common/GoldenButton';
import { GoldenInput } from '@/components/common/GoldenInput';
import { GoldenBadge } from '@/components/common/GoldenBadge';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, updateUser } = useAuthStore();

  // Modals state
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState<{ title: string; content: string } | null>(null);

  // Edit Profile Form State
  const [editName, setEditName] = useState(user?.name || 'Alexander Wright');
  const [editEmail, setEditEmail] = useState(user?.email || 'alexander@goldenwing.luxury');
  const [editPhone, setEditPhone] = useState(user?.phone || '+1 555 234 5678');
  const [editPassport, setEditPassport] = useState(user?.passportNumber || 'P89201948');

  // Preferences State
  const [seatPref, setSeatPref] = useState<'window' | 'aisle'>('window');
  const [mealPref, setMealPref] = useState<string>('Caviar & Gourmet Course');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleSaveProfile = () => {
    updateUser({
      name: editName,
      email: editEmail,
      phone: editPhone,
      passportNumber: editPassport,
    });
    setShowEditModal(false);
    Alert.alert('Profile Updated', 'Your GoldenWing profile details have been successfully saved.');
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out of GoldenWing',
      'Are you sure you want to exit your royal member session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#161309', '#080808']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSub}>GOLDENWING ROYAL CLUB</Text>
          <Text style={styles.headerTitle}>Member Profile</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* User Profile Card */}
          <View style={styles.profileCard}>
            <LinearGradient
              colors={['#242014', '#171510', '#0E0E0A']}
              style={styles.profileGradient}>
              <View style={styles.userRow}>
                {user?.avatar ? (
                  <Image source={{ uri: user.avatar }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarFallback}>
                    <Ionicons name="person" size={28} color={Colors.primary} />
                  </View>
                )}

                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user?.name || 'Alexander Wright'}</Text>
                  <Text style={styles.userEmail}>
                    {user?.email || 'alexander@goldenwing.luxury'}
                  </Text>
                  <View style={styles.membershipRow}>
                    <GoldenBadge label="ROYAL GOLD MEMBER • TIER 1" variant="gold" size="sm" />
                  </View>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>TIER MILES</Text>
                  <Text style={styles.statValue}>84,250</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>FLIGHTS TAKEN</Text>
                  <Text style={styles.statValue}>18</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>MEMBER ID</Text>
                  <Text style={styles.statValueGold}>
                    {user?.frequentFlyerNumber || 'GW-99824'}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Quick Edit Profile Action */}
          <TouchableOpacity
            onPress={() => setShowEditModal(true)}
            activeOpacity={0.8}
            style={styles.editProfileBtn}>
            <Ionicons name="create-outline" size={18} color={Colors.primary} />
            <Text style={styles.editProfileBtnText}>Edit Profile & Passport Details</Text>
          </TouchableOpacity>

          {/* Account Settings Menu */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>TRAVEL & FLIGHT PREFERENCES</Text>
            <View style={styles.menuCard}>
              <TouchableOpacity
                onPress={() => setShowPreferencesModal(true)}
                activeOpacity={0.7}
                style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <Ionicons name="options-outline" size={20} color={Colors.primary} />
                  <View>
                    <Text style={styles.menuLabel}>Cabin & Dining Preferences</Text>
                    <Text style={styles.menuSub}>
                      {seatPref === 'window' ? 'Window Suite' : 'Aisle Suite'} • {mealPref}
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
              </TouchableOpacity>

              <View style={styles.menuDivider} />

              <TouchableOpacity
                onPress={() => setNotificationsEnabled(!notificationsEnabled)}
                activeOpacity={0.7}
                style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <Ionicons name="notifications-outline" size={20} color={Colors.primary} />
                  <View>
                    <Text style={styles.menuLabel}>Real-time Gate & Flight Alerts</Text>
                    <Text style={styles.menuSub}>
                      {notificationsEnabled ? 'Enabled (Push & SMS)' : 'Muted'}
                    </Text>
                  </View>
                </View>
                <Ionicons
                  name={notificationsEnabled ? 'toggle' : 'toggle-outline'}
                  size={28}
                  color={notificationsEnabled ? Colors.primary : Colors.textMuted}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Concierge & Legal Menu */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>DEDICATED CONCIERGE & LEGAL</Text>
            <View style={styles.menuCard}>
              <TouchableOpacity
                onPress={() => setShowSupportModal(true)}
                activeOpacity={0.7}
                style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <Ionicons name="headset-outline" size={20} color={Colors.primary} />
                  <View>
                    <Text style={styles.menuLabel}>24/7 Royal Concierge Desk</Text>
                    <Text style={styles.menuSub}>Direct access to private aviation advisor</Text>
                  </View>
                </View>
                <GoldenBadge label="PRIORITY" variant="gold" size="sm" />
              </TouchableOpacity>

              <View style={styles.menuDivider} />

              <TouchableOpacity
                onPress={() =>
                  setShowLegalModal({
                    title: 'Privacy Policy',
                    content:
                      'GoldenWing respects your absolute confidentiality. All passenger itineraries, biometric passport tokens, and private aircraft routes are encrypted using AES-256 military-grade standards. We never monetize or distribute executive flight information to third parties.',
                  })
                }
                activeOpacity={0.7}
                style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <Ionicons name="shield-checkmark-outline" size={20} color={Colors.primary} />
                  <Text style={styles.menuLabel}>Confidentiality & Privacy Policy</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
              </TouchableOpacity>

              <View style={styles.menuDivider} />

              <TouchableOpacity
                onPress={() =>
                  setShowLegalModal({
                    title: 'Terms of Royal Charter',
                    content:
                      'All commercial flights and bespoke charters operated under the GoldenWing banner adhere to international IATA and ICAO aviation safety regulations. Complimentary cancellations apply up to 24 hours prior to scheduled gate departure.',
                  })
                }
                activeOpacity={0.7}
                style={styles.menuItem}>
                <View style={styles.menuLeft}>
                  <Ionicons name="document-text-outline" size={20} color={Colors.primary} />
                  <Text style={styles.menuLabel}>Terms & Charter Conditions</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Logout Action */}
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.8}
            style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={20} color={Colors.danger} />
            <Text style={styles.logoutText}>Sign Out of GoldenWing</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowEditModal(false)}>
        <SafeAreaView style={styles.modalSafeArea}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Member Profile</Text>
              <TouchableOpacity
                onPress={() => setShowEditModal(false)}
                style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={Colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.modalScroll}>
              <GoldenInput
                label="FULL LEGAL NAME"
                value={editName}
                onChangeText={setEditName}
                placeholder="Full Name"
                leftIcon="person-outline"
              />

              <GoldenInput
                label="PRIMARY EMAIL"
                value={editEmail}
                onChangeText={setEditEmail}
                placeholder="Email Address"
                leftIcon="mail-outline"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <GoldenInput
                label="CONTACT PHONE"
                value={editPhone}
                onChangeText={setEditPhone}
                placeholder="Mobile Number"
                leftIcon="call-outline"
                keyboardType="phone-pad"
              />

              <GoldenInput
                label="PASSPORT NUMBER"
                value={editPassport}
                onChangeText={setEditPassport}
                placeholder="Passport ID"
                leftIcon="globe-outline"
                autoCapitalize="characters"
              />

              <GoldenButton
                title="Save Changes"
                onPress={handleSaveProfile}
                leftIcon="save-outline"
                size="lg"
                style={{ marginTop: Spacing.base }}
              />
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Preferences Modal */}
      <Modal
        visible={showPreferencesModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowPreferencesModal(false)}>
        <SafeAreaView style={styles.modalSafeArea}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Flight Preferences</Text>
              <TouchableOpacity
                onPress={() => setShowPreferencesModal(false)}
                style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={Colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.modalScroll}>
              <Text style={styles.fieldSectionHeading}>SEATING PREFERENCE</Text>
              <View style={styles.prefRow}>
                <TouchableOpacity
                  onPress={() => setSeatPref('window')}
                  style={[
                    styles.prefBox,
                    seatPref === 'window' && styles.prefBoxActive,
                  ]}>
                  <Ionicons name="image-outline" size={22} color={Colors.primary} />
                  <Text style={styles.prefBoxTitle}>Window Suite</Text>
                  <Text style={styles.prefBoxSub}>Panoramic cloud views</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setSeatPref('aisle')}
                  style={[
                    styles.prefBox,
                    seatPref === 'aisle' && styles.prefBoxActive,
                  ]}>
                  <Ionicons name="walk-outline" size={22} color={Colors.primary} />
                  <Text style={styles.prefBoxTitle}>Aisle Suite</Text>
                  <Text style={styles.prefBoxSub}>Direct walkout access</Text>
                </TouchableOpacity>
              </View>

              <Text style={[styles.fieldSectionHeading, { marginTop: Spacing.xl }]}>
                MICHELIN DINING PREFERENCE
              </Text>
              {[
                'Caviar & Gourmet Course',
                'Prime Tenderloin & Truffle',
                'Artisan Botanical Vegan',
                'Gluten-Free Chef Special',
              ].map((meal) => (
                <TouchableOpacity
                  key={meal}
                  onPress={() => setMealPref(meal)}
                  style={[
                    styles.mealCard,
                    mealPref === meal && styles.mealCardActive,
                  ]}>
                  <Text style={styles.mealText}>{meal}</Text>
                  {mealPref === meal && (
                    <Ionicons name="checkmark-circle" size={20} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}

              <GoldenButton
                title="Save Travel Preferences"
                onPress={() => {
                  setShowPreferencesModal(false);
                  Alert.alert('Preferences Saved', 'Your flight preferences have been updated.');
                }}
                size="lg"
                style={{ marginTop: Spacing.xl }}
              />
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>

      {/* 24/7 Concierge Support Modal */}
      <Modal
        visible={showSupportModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowSupportModal(false)}>
        <SafeAreaView style={styles.modalSafeArea}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Royal Concierge Desk</Text>
              <TouchableOpacity
                onPress={() => setShowSupportModal(false)}
                style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={Colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.modalScroll}>
              <View style={styles.supportCard}>
                <Ionicons name="diamond" size={28} color={Colors.primary} />
                <Text style={styles.supportTitle}>Tier 1 Dedicated Support</Text>
                <Text style={styles.supportDesc}>
                  Your personal concierge is available 24 hours a day for bespoke charters, flight adjustments, and tarmac transfers.
                </Text>
              </View>

              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Connecting Concierge', 'Dialing GoldenWing Private Aviation Hotline: +1 (800) 998-GOLD')
                }
                style={styles.contactItem}>
                <Ionicons name="call" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.contactTitle}>Direct VIP Voice Line</Text>
                  <Text style={styles.contactSub}>+1 (800) 998-GOLD (Toll Free)</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Executive Desk', 'Dispatched message to concierge@goldenwing.luxury')
                }
                style={styles.contactItem}>
                <Ionicons name="mail" size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.contactTitle}>Executive Email Desk</Text>
                  <Text style={styles.contactSub}>concierge@goldenwing.luxury</Text>
                </View>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Legal & Terms Modal */}
      <Modal
        visible={Boolean(showLegalModal)}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowLegalModal(null)}>
        <SafeAreaView style={styles.modalSafeArea}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{showLegalModal?.title}</Text>
              <TouchableOpacity
                onPress={() => setShowLegalModal(null)}
                style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={Colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.modalScroll}>
              <Text style={styles.legalBodyText}>{showLegalModal?.content}</Text>
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>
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
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    marginBottom: Spacing.base,
  },
  headerSub: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 2,
    fontWeight: '800',
    fontSize: 10,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.text,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.base,
  },
  profileCard: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderGold,
  },
  profileGradient: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  avatarFallback: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
    gap: 3,
  },
  userName: {
    ...Typography.h2,
    color: Colors.text,
  },
  userEmail: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  membershipRow: {
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    gap: 2,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
  },
  statValue: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  statValueGold: {
    ...Typography.body,
    fontWeight: '800',
    color: Colors.primary,
  },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    borderWidth: 1,
    borderColor: Colors.borderGold,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  editProfileBtnText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  section: {
    gap: Spacing.xs,
  },
  sectionTitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    fontWeight: '800',
    fontSize: 10,
    marginLeft: 2,
  },
  menuCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.base,
  },
  menuDivider: {
    height: 1,
    backgroundColor: Colors.divider,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  menuLabel: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  menuSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.dangerBackground,
    borderWidth: 1,
    borderColor: 'rgba(255, 69, 58, 0.3)',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.base,
    marginTop: Spacing.sm,
  },
  logoutText: {
    ...Typography.body,
    color: Colors.danger,
    fontWeight: '700',
  },
  modalSafeArea: {
    flex: 1,
    backgroundColor: '#0E0E0E',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#0E0E0E',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  modalTitle: {
    ...Typography.title,
    color: Colors.text,
    fontWeight: '700',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalScroll: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    gap: Spacing.base,
  },
  fieldSectionHeading: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1.5,
    fontWeight: '800',
    fontSize: 10,
    marginBottom: Spacing.xs,
  },
  prefRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  prefBox: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: 4,
  },
  prefBoxActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  prefBoxTitle: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 2,
  },
  prefBoxSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  mealCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
  },
  mealCardActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
  },
  mealText: {
    ...Typography.body,
    color: Colors.text,
  },
  supportCard: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.borderGold,
    padding: Spacing.base,
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  supportTitle: {
    ...Typography.body,
    fontWeight: '800',
    color: Colors.primary,
  },
  supportDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.md,
  },
  contactTitle: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.text,
  },
  contactSub: {
    ...Typography.caption,
    color: Colors.primary,
  },
  legalBodyText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
});
