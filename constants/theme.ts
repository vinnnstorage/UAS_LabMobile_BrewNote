export const LIGHT_COLORS = {
  // Brand & Coffee Accent (Exact Figma BN tokens)
  primary: '#834324', // Roast Brown CTA
  primaryDark: '#342119', // Dark Espresso Panel & Headings
  primaryLight: '#A66341',
  accent: '#F0C49C', // Warm Peach/Gold on Dark Panel

  // Backgrounds & Surfaces
  background: '#FCF8F2', // Warm Cream
  surface: '#FFFFFF',
  surfaceMuted: '#F2E7D9', // Soft Cream Pill

  // Text
  text: '#342119',
  textSecondary: '#796052',
  textMuted: '#A89487',
  textOnPrimary: '#FFFFFF',
  textOnDark: '#FFFFFF',
  textOnDarkMuted: '#F2E7D9',

  // Borders & Semantic
  border: '#ECE0D1',
  danger: '#A3372D',
  dangerBg: '#FDECEC',
  success: '#3E8E53',
  warning: '#E5A93B',
  favorite: '#D94B43',
};

export type ThemeColors = typeof LIGHT_COLORS;

export const DARK_COLORS: ThemeColors = {
  primary: '#834324',
  primaryDark: '#23150F',
  primaryLight: '#B47452',
  accent: '#F0C49C',

  background: '#342119', // Exact Figma BN 28 Dark Espresso bg
  surface: '#452E24',
  surfaceMuted: '#573B2E',

  text: '#FFFFFF',
  textSecondary: '#E2D3C5',
  textMuted: '#B8A294',
  textOnPrimary: '#FFFFFF',
  textOnDark: '#FFFFFF',
  textOnDarkMuted: '#F2E7D9',

  border: '#5E4235',
  danger: '#F27C72',
  dangerBg: '#4A2522',
  success: '#63C27A',
  warning: '#F0BA54',
  favorite: '#F06A63',
};

// Default export for backward compatibility
export const COLORS = LIGHT_COLORS;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 28,
} as const;

export const RADIUS = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  full: 999,
} as const;
