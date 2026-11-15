import { create } from 'zustand';
import { AuthState, User } from '@/types/user';
import { storage } from '@/utils/storage';

const TOKEN_KEY = 'goldenwing_auth_token';
const USER_KEY = 'goldenwing_user_data';
const ONBOARDED_KEY = 'goldenwing_onboarded';

// Sample mock user for immediate premium trial / demonstration
export const MOCK_USER: User = {
  id: 'usr_gw_8892',
  name: 'Alexander Wright',
  email: 'alexander.wright@goldenwing.luxury',
  phone: '+1 (555) 234-5678',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  passportNumber: 'P89201948',
  frequentFlyerNumber: 'GW-ROYAL-998',
  gender: 'male',
  dateOfBirth: '1992-06-15',
  createdAt: '2024-01-10T10:00:00.000Z',
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  isOnboarded: false,

  checkAuth: async () => {
    try {
      const [token, userData, onboarded] = await Promise.all([
        storage.getItem(TOKEN_KEY),
        storage.getItem(USER_KEY),
        storage.getItem(ONBOARDED_KEY),
      ]);

      const isOnboarded = onboarded === 'true';

      if (token && userData) {
        const user = JSON.parse(userData) as User;
        set({
          token,
          user,
          isAuthenticated: true,
          isLoading: false,
          isOnboarded,
        });
      } else {
        set({
          token: null,
          user: null,
          isAuthenticated: false,
          isLoading: false,
          isOnboarded,
        });
      }
    } catch (error) {
      console.warn('[authStore] Error checking auth:', error);
      set({ isLoading: false });
    }
  },

  login: async (token: string, user: User) => {
    try {
      await Promise.all([
        storage.setItem(TOKEN_KEY, token),
        storage.setItem(USER_KEY, JSON.stringify(user)),
      ]);
      set({
        token,
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      console.error('[authStore] Error logging in:', error);
    }
  },

  logout: async () => {
    try {
      await Promise.all([
        storage.removeItem(TOKEN_KEY),
        storage.removeItem(USER_KEY),
      ]);
      set({
        token: null,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error) {
      console.error('[authStore] Error logging out:', error);
    }
  },

  updateUser: (updatedFields: Partial<User>) => {
    set((state) => {
      if (!state.user) return state;
      const updatedUser = { ...state.user, ...updatedFields };
      storage.setItem(USER_KEY, JSON.stringify(updatedUser)).catch(console.error);
      return { user: updatedUser };
    });
  },

  completeOnboarding: async () => {
    try {
      await storage.setItem(ONBOARDED_KEY, 'true');
      set({ isOnboarded: true });
    } catch (error) {
      console.error('[authStore] Error completing onboarding:', error);
    }
  },
}));
