// Central animation configuration for Solar System UI
// All components must import animations from this file - NO INLINE ANIMATIONS

export const easing = {
  smooth: [0.4, 0, 0.2, 1],
  soft: [0.25, 0.1, 0.25, 1],
  bounce: [0.68, -0.6, 0.32, 1.6],
  linear: [0, 0, 1, 1],
} as const;

// Planet Transition (Active Planet Switch)
export const planetTransition = {
  initial: { opacity: 0, scale: 0.85, filter: "blur(12px)", y: 10 },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)", y: 0 },
  exit: { opacity: 0, scale: 1.1, filter: "blur(14px)", y: -10 },
  transition: { duration: 0.65, ease: easing.smooth },
};

// Continuous Planet Rotation
export const slowRotate = {
  animate: { rotate: 360 },
  transition: { duration: 50, repeat: Infinity, ease: easing.linear },
};

// Orbit Animation (Small Planets Around Center)
export const orbit = {
  animate: { rotate: 360 },
  transition: { duration: 40, repeat: Infinity, ease: easing.linear },
};

// Floating Effect
export const float = {
  animate: { y: [0, -10, 0] },
  transition: { duration: 4, repeat: Infinity, ease: easing.soft },
};

// Background Star Parallax (Multi-layer)
export const parallaxLayer1 = {
  animate: { x: [0, 10, 0], y: [0, -10, 0] },
  transition: { duration: 20, repeat: Infinity, ease: easing.linear },
};

export const parallaxLayer2 = {
  animate: { x: [0, -8, 0], y: [0, 12, 0] },
  transition: { duration: 25, repeat: Infinity, ease: easing.linear },
};

export const parallaxLayer3 = {
  animate: { x: [0, 15, 0], y: [0, -5, 0] },
  transition: { duration: 30, repeat: Infinity, ease: easing.linear },
};

// Navigation Planet Animation
export const navPlanet = {
  active: {
    scale: 1.2,
    opacity: 1,
    boxShadow: "0 0 20px rgba(255,255,255,0.4)",
  },
  inactive: { scale: 0.9, opacity: 0.4 },
  transition: { duration: 0.4, ease: easing.soft },
};

// Hover Effect (Clickable Planets)
export const hoverPlanet = {
  whileHover: {
    scale: 1.1,
    rotate: 5,
    transition: { duration: 0.25, ease: easing.soft },
  },
};

// Info panel entrance/exit
export const infoPanelTransition = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.5, ease: easing.smooth },
};
