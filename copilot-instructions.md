# Solar System UI Project Rules

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Architecture Rules

- Max 150 lines per component
- Use functional components only
- Keep logic separated into /utils and /data
- No external UI libraries

## Design Rules

- Dark space-themed UI
- Smooth animations required everywhere
- Center-focused planet UI with side navigation planets

## Animation Rules

- Use Framer Motion AnimatePresence for transitions
- Continuous planet rotation allowed
- Use parallax background stars
- Keep motion smooth and subtle

> > Animation Examples:

# 🎬 Animation Guide — Solar System UI (Framer Motion)

## Core Animation Principles

1. **Smooth > Fast** — Prioritize smooth transitions over speed (default duration: 0.5s–0.9s)
2. **Physics-inspired motion** — Avoid linear harsh movement (except rotations), use easing curves
3. **Consistency** — All animations must be reused from `/utils/animations.ts`, no inline motion logic

---

## Global Easing System

```typescript
export const easing = {
  smooth: [0.4, 0, 0.2, 1],
  soft: [0.25, 0.1, 0.25, 1],
  bounce: [0.68, -0.6, 0.32, 1.6],
  linear: [0, 0, 1, 1],
};
```

---

## Required Animation Configs

### Planet Transition (Active Planet Switch)

```typescript
export const planetTransition = {
  initial: { opacity: 0, scale: 0.85, filter: "blur(12px)", y: 10 },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)", y: 0 },
  exit: { opacity: 0, scale: 1.1, filter: "blur(14px)", y: -10 },
  transition: { duration: 0.65, ease: easing.smooth },
};
```

### Continuous Planet Rotation

```typescript
export const slowRotate = {
  animate: { rotate: 360 },
  transition: { duration: 50, repeat: Infinity, ease: "linear" },
};
```

### Orbit Animation (Small Planets Around Center)

```typescript
export const orbit = {
  animate: { rotate: 360 },
  transition: { duration: 40, repeat: Infinity, ease: "linear" },
};
```

### Floating Effect

```typescript
export const float = {
  animate: { y: [0, -10, 0] },
  transition: { duration: 4, repeat: Infinity, ease: easing.soft },
};
```

### Background Star Parallax (Multi-layer)

```typescript
export const parallaxLayer1 = {
  animate: { x: [0, 10, 0], y: [0, -10, 0] },
  transition: { duration: 20, repeat: Infinity, ease: "linear" },
};
```

### Navigation Planet Animation

```typescript
export const navPlanet = {
  active: {
    scale: 1.2,
    opacity: 1,
    boxShadow: "0 0 20px rgba(255,255,255,0.4)",
  },
  inactive: { scale: 0.9, opacity: 0.4 },
  transition: { duration: 0.4, ease: easing.soft },
};
```

### Hover Effect (Clickable Planets)

```typescript
export const hoverPlanet = {
  whileHover: {
    scale: 1.1,
    rotate: 5,
    transition: { duration: 0.25, ease: easing.soft },
  },
};
```

---

## Animation Anti-Patterns (DO NOT DO)

- ❌ Inline random animations inside JSX
- ❌ Conflicting CSS + Framer Motion animations
- ❌ Aggressive fast transitions (<0.3s for UI changes)
- ❌ Duplicated animation logic across components
- ❌ Hardcoded animation values inside components

---

## Integration Rule

**ALL animations must be imported from:**

```typescript
import {
  planetTransition,
  slowRotate,
  orbit,
  float,
  navPlanet,
  hoverPlanet,
  easing,
} from "@/utils/animations";
```

**NO EXCEPTIONS.**

---

## Animation Philosophy

The UI must feel like: _"A calm, immersive space observatory with slow, elegant motion"_

**Focus:**

- Smooth transitions
- Subtle depth perception
- Predictable motion system
- Long-duration ambient animations

## Data Rules

- All planets must follow Planet type structure
- Use 9 planets (Mercury → Neptune)

## UX Rules

- Mobile responsive (simplify navigation on small screens)
- Clickable side planets for navigation
- Optional swipe support

## Code Quality

- Keep components small and reusable
- Extract animations into /utils/animations.ts
- Avoid inline complex logic
