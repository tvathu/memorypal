/**
 * MemoryPal brand color system.
 * Primary: deep teal (#1A7A6E), accent: light cyan (#7ECECE)
 * Surface dark: slate (#3D4F5C) used for caregiver cards
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#111827',
    background: '#EEF4F4',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#D4ECEC',
    textSecondary: '#6B7280',
  },
  dark: {
    text: '#F9FAFB',
    background: '#0F1F1E',
    backgroundElement: '#1C2F2E',
    backgroundSelected: '#2A3F3E',
    textSecondary: '#9CA3AF',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// MemoryPal brand palette (static, not theme-aware)
export const Brand = {
  primary: '#1A7A6E',       // deep teal — buttons, active tab, headers
  primaryLight: '#7ECECE',  // light cyan — accents, icons
  primaryMid: '#2A9D8F',    // mid teal — medication card bg
  surfaceDark: '#3D4F5C',   // dark slate — caregiver card bg
  emergency: '#EF4444',     // red — emergency button/card
  emergencyBg: '#FEE2E2',   // light red — emergency card background
  success: '#10B981',       // green — safe status dot
  warning: '#F59E0B',       // amber
  white: '#FFFFFF',
  offWhite: '#F8FAFC',
  cardBorder: '#E5E7EB',
  avatarBg: '#CBD5E1',
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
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
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  strong: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
