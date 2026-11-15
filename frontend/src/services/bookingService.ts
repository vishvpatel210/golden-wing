import { apiClient } from './api';
import { Booking } from '@/types/booking';

export const bookingService = {
  /**
   * Create Booking in Backend
   */
  async createBooking(bookingData: any): Promise<Booking | null> {
    try {
      const response = await apiClient.post('/bookings', bookingData);
      if (response.data?.success) {
        return response.data.data;
      }
    } catch (err: any) {
      console.warn('[bookingService] Error creating booking on server:', err?.message);
    }
    return null;
  },

  /**
   * Fetch User Bookings from Backend
   */
  async getBookings(): Promise<Booking[]> {
    try {
      const response = await apiClient.get('/bookings');
      if (response.data?.success) {
        return response.data.data;
      }
    } catch (err: any) {
      console.warn('[bookingService] Error fetching bookings:', err?.message);
    }
    return [];
  },

  /**
   * Cancel Booking and Release Seats
   */
  async cancelBooking(id: string): Promise<boolean> {
    try {
      const response = await apiClient.patch(`/bookings/${id}/cancel`);
      return response.data?.success === true;
    } catch (err: any) {
      console.warn('[bookingService] Error cancelling booking:', err?.message);
      return false;
    }
  },

  /**
   * Validate Promotional Coupon
   */
  async validateCoupon(code: string, amount: number) {
    try {
      const response = await apiClient.post('/coupons/validate', { code, amount });
      if (response.data?.success) {
        return response.data.data;
      }
    } catch (err: any) {
      console.warn('[bookingService] Coupon validation failed:', err?.message);
    }
    return null;
  },

  /**
   * Verify and Confirm Payment
   */
  async verifyPayment(transactionId: string, paymentMethod: string) {
    try {
      const response = await apiClient.post('/payments/verify', {
        transactionId,
        paymentMethod,
      });
      return response.data?.success === true;
    } catch (err: any) {
      console.warn('[bookingService] Payment verification failed:', err?.message);
      return false;
    }
  },
};
