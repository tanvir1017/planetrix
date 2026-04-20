// Global constants and theme configuration

export const COLORS = {
  // Space theme
  background: "#0a0e27",
  backgroundDark: "#050812",
  backgroundLight: "#1a1f3a",

  // Accents
  primary: "#ffffff",
  secondary: "#a0aec0",
  accent: "#fdb813",

  // Planet base colors (will be overridden by planet-specific colors)
  planet: {
    text: "#ffffff",
    border: "rgba(255, 255, 255, 0.1)",
  },

  // UI elements
  navBg: "rgba(10, 14, 39, 0.8)",
  panelBg: "rgba(26, 31, 58, 0.9)",

  // Glass effect
  glass: "rgba(255, 255, 255, 0.05)",
};

export const BREAKPOINTS = {
  mobile: 375,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
};

export const ANIMATION_DURATIONS = {
  fast: 0.25,
  standard: 0.5,
  slow: 0.65,
  verySlow: 0.9,
};

export const Z_INDEX = {
  background: 0,
  content: 10,
  nav: 20,
  modal: 30,
  tooltip: 40,
};

export const SIZES = {
  // Relative planet sizes in the display
  planetsMaxSize: 400, // max diameter for main planet display
  navPlanetSize: 60, // nav planet sizes
  orbitmaxRadius: 300, // orbit ring radius
};

export const SPACING = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
  xxl: 64,
};
