/**
 * The app's colors, fonts, and spacing, all in one place.
 *
 * The palette is soft and light on purpose: blush pink, lavender, mint, and
 * butter yellow. Change a color here and it changes everywhere.
 *
 * The app always uses this light palette (app.json sets
 * "userInterfaceStyle": "light"), so there is no separate dark mode to keep
 * in sync. You can add one later.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Palette = {
  blush: '#FFF6F8', // page background
  white: '#FFFFFF', // cards
  pink: '#F7C6D9', // soft pink accents
  rose: '#E07A9F', // buttons and highlights
  roseDark: '#C45B83', // text on pink
  lavender: '#EBE3F8',
  lavenderDark: '#7E66B0',
  mint: '#DDF3EA',
  mintDark: '#3F8F72',
  butter: '#FFF2CC',
  butterDark: '#A07A1F',
  plum: '#5A3E4B', // main text
  mauve: '#9C7C8A', // secondary text
  line: '#F3DCE5', // borders
  danger: '#C2474F',
} as const;

export const Colors = {
  light: {
    text: Palette.plum,
    textSecondary: Palette.mauve,
    background: Palette.blush,
    backgroundElement: Palette.white,
    backgroundSelected: Palette.pink,
    accent: Palette.rose,
    border: Palette.line,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

/** Colors for each section of the checklist. */
export const PriorityColors = {
  'must-have': { background: '#FDE3EC', text: Palette.roseDark, emoji: '💗' },
  'nice-to-have': { background: Palette.lavender, text: Palette.lavenderDark, emoji: '✨' },
  skip: { background: Palette.mint, text: Palette.mintDark, emoji: '🌿' },
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    /** Apple's rounded system font, which looks soft and friendly. */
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
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** Rounded corners. Bigger numbers look softer. */
export const Radius = {
  small: 12,
  card: 20,
  pill: 999,
} as const;

/** A gentle pink shadow for cards. */
export const CardShadow = {
  boxShadow: '0px 4px 14px rgba(224, 122, 159, 0.12)',
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 720;
