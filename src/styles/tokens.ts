/**
 * SONARA Design Tokens
 * Creative Direction: "Sound, sculpted."
 */

export const tokens = {
  colors: {
    bg: '#101112',           // Near-black background
    surface: '#1C1E20',      // Charcoal surfaces
    surfaceElevated: '#24272A',
    surfaceBorder: '#2E3236',
    surfaceBorderLight: '#3D4247',
    textWarmWhite: '#F1F0EA',// Warm white primary text
    textMutedSilver: '#ADB2B6', // Muted silver secondary text
    textSubtle: '#6F767C',
    accentLime: '#D9F279',   // Restrained electric lime accent
    accentLimeHover: '#E5FAA0',
    accentLimeDim: 'rgba(217, 242, 121, 0.12)',
  },
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
  },
  borders: {
    thin: '1px solid rgba(173, 178, 182, 0.15)',
    subtle: '1px solid #2E3236',
    active: '1px solid #D9F279',
  },
  transitions: {
    default: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    slow: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
  }
} as const;
