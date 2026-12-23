export const COLORS = {
  // Brand & Coffee Accent
  primary: '#6F4E37', // Coffee Brown
  primaryDark: '#4A3121', // Dark Espresso
  primaryLight: '#A67B5B', // Caramel Latte
  accent: '#C68B59', // Warm Roast

  // Backgrounds & Surfaces
  background: '#FAF6F1', // Warm Cream
  surface: '#FFFFFF',
  surfaceMuted: '#F3EAE1', // Soft Latte

  // Text
  text: '#2C1E16',
  textSecondary: '#7A675B',
  textMuted: '#A8988E',
  textOnPrimary: '#FFFFFF',

  // Borders & Semantic
  border: '#E7DDD3',
  danger: '#D9534F',
  dangerBg: '#FDECEC',
  success: '#4CAF50',
  warning: '#E5A93B',
  favorite: '#E05A5A',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 18,
  full: 999,
} as const;
