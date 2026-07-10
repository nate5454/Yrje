import { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  // Brand
  primary: '#1A5276',
  blue: '#2E86C1',
  blueSoft: '#EAF4FB',
  blueSofter: '#F4FAFE',
  pink: '#E91E91',
  pinkSoft: '#FDEAF5',
  lime: '#A8D600',
  limeDark: '#7FA300',
  limeSoft: '#F4FAE0',
  yellow: '#FFD700',
  yellowSoft: '#FFF8D6',

  // Neutrals
  white: '#FFFFFF',
  bg: '#FFFFFF',
  bgSubtle: '#F7FAFC',
  ink: '#12283A',
  inkSoft: '#4A6072',
  inkFaint: '#8CA0AF',
  line: '#E5EDF2',

  // Semantic
  success: '#27AE60',
  successSoft: '#E9F9F0',
  danger: '#E74C3C',
  dangerSoft: '#FDEDEB',
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const spacing = (n: number) => n * 4;

export const shadow = {
  card: {
    shadowColor: '#1A5276',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  } as ViewStyle,
  raised: {
    shadowColor: '#1A5276',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 8,
  } as ViewStyle,
  subtle: {
    shadowColor: '#1A5276',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  } as ViewStyle,
} as const;

export const type = {
  hero: { fontSize: 32, fontWeight: '800', color: colors.ink, letterSpacing: -0.5 } as TextStyle,
  h1: { fontSize: 26, fontWeight: '800', color: colors.ink, letterSpacing: -0.4 } as TextStyle,
  h2: { fontSize: 20, fontWeight: '700', color: colors.ink, letterSpacing: -0.2 } as TextStyle,
  h3: { fontSize: 17, fontWeight: '700', color: colors.ink } as TextStyle,
  body: { fontSize: 15, fontWeight: '400', color: colors.inkSoft, lineHeight: 22 } as TextStyle,
  bodyStrong: { fontSize: 15, fontWeight: '600', color: colors.ink } as TextStyle,
  small: { fontSize: 13, fontWeight: '400', color: colors.inkFaint } as TextStyle,
  smallStrong: { fontSize: 13, fontWeight: '600', color: colors.inkSoft } as TextStyle,
  label: { fontSize: 12, fontWeight: '700', color: colors.inkFaint, letterSpacing: 1, textTransform: 'uppercase' } as TextStyle,
  button: { fontSize: 17, fontWeight: '700', color: colors.white } as TextStyle,
} as const;
