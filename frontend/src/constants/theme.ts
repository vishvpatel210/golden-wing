import { Platform } from 'react-native';

/**
 * GoldenWing Luxury Airline Booking Design System
 * Deep Black & Royal Gold
 */

export const Colors = {
  // Backgrounds
  background: '#080808',          // Deep Black
  backgroundSecondary: '#151515', // Card / Surface
  card: '#181818',                // Elevated Card
  cardElevated: '#202020',        // Highest Elevation Card
  cardBorder: '#282828',          // Subtle Card Border

  // Primary Accent - Golden
  primary: '#D4AF37',             // Royal Gold
  primaryLight: '#F5D76E',        // Champagne / Light Gold
  primaryDark: '#997E24',         // Deep Burnished Gold
  primaryGlow: 'rgba(212, 175, 55, 0.18)',
  primaryGlowStrong: 'rgba(212, 175, 55, 0.35)',
  goldGradient: ['#F5D76E', '#D4AF37', '#AA820A'] as const,
  goldDarkGradient: ['#D4AF37', '#997E24'] as const,
  darkGradient: ['#1C1C1E', '#101010', '#080808'] as const,

  // Text
  text: '#FFFFFF',                // Primary White
  textSecondary: '#A0A0A0',       // Secondary Grey
  textMuted: '#686868',           // Placeholder / Disabled
  textGold: '#D4AF37',            // Golden Text

  // UI States & Accents
  border: '#242424',
  borderGold: 'rgba(212, 175, 55, 0.4)',
  divider: '#1C1C1C',
  inputBackground: '#121212',
  inputBorder: '#2A2A2A',
  inputBorderFocused: '#D4AF37',

  // Status
  success: '#34C759',
  successBackground: 'rgba(52, 199, 89, 0.12)',
  warning: '#FF9F0A',
  warningBackground: 'rgba(255, 159, 10, 0.12)',
  danger: '#FF453A',
  dangerBackground: 'rgba(255, 69, 58, 0.12)',
  info: '#64D2FF',

  // Seat Status Colors
  seatAvailable: '#2A2A2A',
  seatSelected: '#D4AF37',
  seatOccupied: '#151515',
  seatPremium: '#7B61FF',
  seatExit: '#FF9F0A',

  // Compatibility mapping for light / dark
  light: {
    background: '#080808',
    backgroundElement: '#151515',
    backgroundSelected: '#202020',
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',
  },
  dark: {
    background: '#080808',
    backgroundElement: '#151515',
    backgroundSelected: '#202020',
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  // Numeric aliases for backward compatibility
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 9999,
  full: 9999,
} as const;

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    letterSpacing: 0.3,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    letterSpacing: 0.2,
  },
  title: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
  caption: {
    fontSize: 11,
    fontWeight: '500' as const,
    letterSpacing: 0.4,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
  },
} as const;

export const Shadows = {
  goldGlow: Platform.select({
    ios: {
      shadowColor: '#D4AF37',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
    },
    android: {
      elevation: 6,
    },
    web: {
      boxShadow: '0 4px 20px rgba(212, 175, 55, 0.25)',
    },
    default: {},
  }),
  card: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.5,
      shadowRadius: 8,
    },
    android: {
      elevation: 4,
    },
    web: {
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.6)',
    },
    default: {},
  }),
} as const;

export const MaxContentWidth = 800;
export const BottomTabInset = Platform.select({ ios: 40, android: 60 }) ?? 0;
