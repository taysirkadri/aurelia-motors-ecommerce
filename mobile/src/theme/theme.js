import { Platform } from 'react-native';

/**
 * ORÉA MAISON — Luxury Editorial Design Tokens
 * Ivory / Obsidian / Champagne-Gold palette mirroring the web maison.
 */
export const COLORS = {
  ivory: '#FAF9F6',
  white: '#FFFFFF',
  surface: '#F2F1ED',
  obsidian: '#0A0A0A',
  charcoal: '#1A1A18',
  text: '#0A0A0A',
  textSecondary: '#4F4E49',
  textMuted: '#8B8981',
  gold: '#B89B5E',
  goldSoft: 'rgba(184, 155, 94, 0.14)',
  border: 'rgba(10, 10, 10, 0.12)',
  borderStrong: 'rgba(10, 10, 10, 0.78)',
  danger: '#9E2A2B',
  dangerSoft: 'rgba(158, 42, 43, 0.08)',
  success: '#2A6F4E',
};

export const FONTS = {
  serif: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
  sans: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
  }),
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'monospace',
  }),
};

export const CATEGORIES = [
  'All',
  'Rings',
  'Necklaces',
  'Bracelets',
  'Earrings',
  'Timepieces',
];

export const formatCurrency = (amount) => {
  const num = Number(amount) || 0;
  return `€${num.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
};
