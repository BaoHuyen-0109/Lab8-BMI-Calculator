import { StyleSheet } from 'react-native';

export type Gender = 'male' | 'female';
export type BmiResultCategory = 'UNDERWEIGHT' | 'NORMAL' | 'OVERWEIGHT';

export const COLORS = {
  scaffoldBackground: '#0A0E21',
  appBarBackground: '#0A0E21',
  appBarBorder: '#1D1E33',
  activeCard: '#1D1E33',
  inactiveCard: '#111328',
  activeCardBorder: 'rgba(235, 21, 85, 0.45)',
  bottomContainer: '#EB1555',
  bottomContainerPressed: '#C81147',
  sliderActiveTrack: '#FFFFFF',
  sliderInactiveTrack: '#8D8E98',
  sliderThumb: '#EB1555',
  sliderOverlay: 'rgba(235, 21, 85, 0.16)',
  roundButton: '#4C4F5E',
  roundButtonPressed: '#5F6375',
  textPrimary: '#FFFFFF',
  textLabel: '#8D8E98',
  resultText: '#24D876',
} as const;

export const LAYOUT = {
  bottomContainerHeight: 68,
  cardBorderRadius: 10,
  cardGap: 14,
  screenPadding: 14,
} as const;

export const LIMITS = {
  minHeight: 120,
  maxHeight: 220,
  defaultHeight: 190,
  minWeight: 20,
  maxWeight: 250,
  defaultWeight: 60,
  minAge: 1,
  maxAge: 120,
  defaultAge: 30,
} as const;

export const TEXT_STYLES = StyleSheet.create({
  appBarTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textLabel,
    letterSpacing: 0.8,
  },
  number: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  unit: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textLabel,
  },
  largeButton: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  resultText: {
    color: COLORS.resultText,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  bmiText: {
    fontSize: 92,
    fontWeight: '800',
    color: COLORS.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  bodyText: {
    fontSize: 20,
    lineHeight: 28,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
});
