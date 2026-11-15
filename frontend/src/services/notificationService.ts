import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Set global notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
    priority: Notifications.AndroidNotificationPriority.HIGH,
  }),
});

export const notificationService = {
  /**
   * Request push notification permissions
   */
  async requestPermissions(): Promise<boolean> {
    try {
      if (Platform.OS === 'web') return false;

      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        return false;
      }

      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('goldenwing-vip', {
          name: 'GoldenWing Royal Concierge',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#D4AF37',
        });
      }

      return true;
    } catch (err) {
      console.warn('[notificationService] Failed to request permissions:', err);
      return false;
    }
  },

  /**
   * Schedule or trigger instant flight booking confirmation alert
   */
  async notifyBookingConfirmed(pnr: string, flightNumber: string, route: string) {
    try {
      if (Platform.OS === 'web') return;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '✨ Royal Boarding Pass Issued',
          body: `Booking ${pnr} for Flight ${flightNumber} (${route}) is confirmed. Your luxury suite awaits.`,
          sound: true,
          data: { pnr, flightNumber },
        },
        trigger: null, // send immediately
      });
    } catch (err) {
      console.warn('[notificationService] Notification schedule warning:', err);
    }
  },
};
