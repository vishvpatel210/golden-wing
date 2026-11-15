export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  passportNumber?: string;
  frequentFlyerNumber?: string;
  membershipTier?: string;
  points?: number;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isOnboarded: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  completeOnboarding: () => Promise<void>;
  checkAuth: () => Promise<void>;
}
