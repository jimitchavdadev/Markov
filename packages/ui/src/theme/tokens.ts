// Central Theme Design Tokens (Extracted from DESIGN-dark.md & DESIGN-light.md)

export interface ColorTokens {
  surface: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurface: string;
  onSurfaceVariant: string;
  inverseSurface: string;
  inverseOnSurface: string;
  outline: string;
  outlineVariant: string;
  surfaceTint: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  inversePrimary: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  background: string;
  onBackground: string;
  surfaceVariant: string;
  canvasBase: string;
  surfaceSubtle: string;
  surfaceElevated: string;
  surfaceHover: string;
  borderSubtle: string;
  borderStrong: string;
  borderAccent: string;
}

export const darkColors: ColorTokens = {
  surface: '#101319',
  surfaceDim: '#101319',
  surfaceBright: '#363940',
  surfaceContainerLowest: '#0b0e14',
  surfaceContainerLow: '#191c22',
  surfaceContainer: '#1d2026',
  surfaceContainerHigh: '#272a31',
  surfaceContainerHighest: '#32353c',
  onSurface: '#e1e2eb',
  onSurfaceVariant: '#bbcabf',
  inverseSurface: '#e1e2eb',
  inverseOnSurface: '#2e3037',
  outline: '#86948a',
  outlineVariant: '#3c4a42',
  surfaceTint: '#4edea3',
  primary: '#4edea3',
  onPrimary: '#003824',
  primaryContainer: '#10b981',
  onPrimaryContainer: '#00422b',
  inversePrimary: '#006c49',
  secondary: '#c0c1ff',
  onSecondary: '#1000a9',
  secondaryContainer: '#3131c0',
  onSecondaryContainer: '#b0b2ff',
  tertiary: '#4cd7f6',
  onTertiary: '#003640',
  tertiaryContainer: '#00b2d0',
  onTertiaryContainer: '#003f4b',
  error: '#ffb4ab',
  onError: '#690005',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',
  background: '#101319',
  onBackground: '#e1e2eb',
  surfaceVariant: '#32353c',
  canvasBase: '#090A0F',
  surfaceSubtle: '#0E1117',
  surfaceElevated: '#161B22',
  surfaceHover: '#1F242C',
  borderSubtle: '#21262D',
  borderStrong: '#30363D',
  borderAccent: 'rgba(16, 185, 129, 0.4)',
};

export const lightColors: ColorTokens = {
  surface: '#faf8ff',
  surfaceDim: '#d2d9f4',
  surfaceBright: '#faf8ff',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f2f3ff',
  surfaceContainer: '#eaedff',
  surfaceContainerHigh: '#e2e7ff',
  surfaceContainerHighest: '#dae2fd',
  onSurface: '#131b2e',
  onSurfaceVariant: '#3d4a42',
  inverseSurface: '#283044',
  inverseOnSurface: '#eef0ff',
  outline: '#6d7a72',
  outlineVariant: '#bccac0',
  surfaceTint: '#006c4a',
  primary: '#006948',
  onPrimary: '#ffffff',
  primaryContainer: '#00855d',
  onPrimaryContainer: '#f5fff7',
  inversePrimary: '#68dba9',
  secondary: '#4b41e1',
  onSecondary: '#ffffff',
  secondaryContainer: '#645efb',
  onSecondaryContainer: '#fffbff',
  tertiary: '#6b38d4',
  onTertiary: '#ffffff',
  tertiaryContainer: '#8455ef',
  onTertiaryContainer: '#fffbff',
  error: '#ba1a1a',
  onError: '#ffffff',
  errorContainer: '#ffdad6',
  onErrorContainer: '#93000a',
  background: '#faf8ff',
  onBackground: '#131b2e',
  surfaceVariant: '#dae2fd',
  canvasBase: '#F8FAFC',
  surfaceSubtle: '#FFFFFF',
  surfaceElevated: '#F1F5F9',
  surfaceHover: '#E2E8F0',
  borderSubtle: '#E2E8F0',
  borderStrong: '#CBD5E1',
  borderAccent: 'rgba(5, 150, 105, 0.4)',
};

export const typography = {
  fonts: {
    display: 'Geist, sans-serif',
    body: 'Inter, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },
};

export const radiuses = {
  sm: '0.125rem',
  DEFAULT: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  full: '9999px',
};

export const spacing = {
  gutter: '0.75rem',
  gutterDesktop: '1rem',
  margin: '1rem',
  marginDesktop: '1.5rem',
  spaceXs: '0.25rem',
  spaceSm: '0.5rem',
  spaceMd: '0.75rem',
  spaceLg: '1rem',
  spaceXl: '1.5rem',
};
