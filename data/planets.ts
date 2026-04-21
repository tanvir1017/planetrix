// Planet data structure and constants
// All planets follow the Planet type structure

export type Planet = {
  id: string;
  name: string;
  emoji: string;
  color: string;
  size: number; // relative size (Earth = 1)
  distance: number; // distance from Sun in AU
  description: string;
  orbitalPeriod: string;
  imagePath: string;
};

export const planetInfo = [
  {
    label: "Galaxy",
    value: "Milky Way",
  },
  {
    label: "Diameter",
    value: "1,392,684 km",
  },
  {
    label: "Length of Day",
    value: "---",
  },
  {
    label: "Average Temperature",
    value: "6000 Kelvin",
  }
]
export const planets: Planet[] = [
  {
    id: "mercury",
    name: "Mercury",
    emoji: "☿️",
    color: "#8C7853",
    size: 0.38,
    distance: 0.39,
    description:
      "The smallest planet and closest to the Sun. Mercury is a rocky world with extreme temperature variations.",
    orbitalPeriod: "88 days",
    imagePath: "/images/Mercury.svg",
  },
  {
    id: "venus",
    name: "Venus",
    emoji: "♀️",
    color: "#FFC649",
    size: 0.95,
    distance: 0.72,
    description:
      "The hottest planet with a thick atmosphere of carbon dioxide. Venus rotates backwards relative to most planets.",
    orbitalPeriod: "225 days",
    imagePath: "/images/Venus.svg",
  },
  {
    id: "earth",
    name: "Earth",
    emoji: "🌍",
    color: "#4A90E2",
    size: 1,
    distance: 1,
    description:
      "Our home planet. Earth is the only known planet with life and has a single natural satellite - the Moon.",
    orbitalPeriod: "365 days",
    imagePath: "/images/Earth.svg",
  },
  {
    id: "mars",
    name: "Mars",
    emoji: "♂️",
    color: "#E27B58",
    size: 0.53,
    distance: 1.52,
    description:
      "The red planet. Mars has the largest volcano in the solar system and is a target for future human exploration.",
    orbitalPeriod: "687 days",
    imagePath: "/images/Mars.svg",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    emoji: "♃",
    color: "#C88B3A",
    size: 11.21,
    distance: 5.2,
    description:
      "The largest planet in our solar system. Jupiter is a gas giant with a Great Red Spot storm larger than Earth.",
    orbitalPeriod: "12 years",
    imagePath: "/images/Jupiter.svg",
  },
  {
    id: "saturn",
    name: "Saturn",
    emoji: "♄",
    color: "#FAD5A5",
    size: 9.45,
    distance: 9.54,
    description:
      "Famous for its spectacular ring system. Saturn is a gas giant composed mainly of hydrogen and helium.",
    orbitalPeriod: "29 years",
    imagePath: "/images/Saturn.svg",
  },
  {
    id: "uranus",
    name: "Uranus",
    emoji: "♅",
    color: "#4FD0E7",
    size: 4.01,
    distance: 19.19,
    description:
      "An ice giant that rotates on its side. Uranus has a faint ring system and many small moons.",
    orbitalPeriod: "84 years",
    imagePath: "/images/Uranus.svg",
  },
  {
    id: "neptune",
    name: "Neptune",
    emoji: "♆",
    color: "#4166F5",
    size: 3.88,
    distance: 30.07,
    description:
      "The windiest planet in the solar system. Neptune is an ice giant with the fastest winds of any planet.",
    orbitalPeriod: "165 years",
    imagePath: "/images/Neptune.svg",
  },
  {
    id: "sun",
    name: "Sun",
    emoji: "☀️",
    color: "#FDB813",
    size: 109.13,
    distance: 0,
    description:
      "The star at the center of our solar system. The Sun contains 99.86% of all the mass in the solar system.",
    orbitalPeriod: "N/A",
    imagePath: "/images/Sun.svg",
  },
];

// Get planet by ID
export const getPlanetById = (id: string): Planet | undefined => {
  return planets.find((planet) => planet.id === id);
};

// Get all planets except the Sun (for navigation)
export const navigationPlanets = planets.filter((p) => p.id !== "sun");

// Get Earth as default selected planet
export const defaultPlanet = getPlanetById("earth")!;

/** Previous / next in `navigationPlanets` (wraps). Falls back to Earth if `active` is not in the list. */
export function getAdjacentNavigationPlanets(active: Planet): {
  prev: Planet;
  next: Planet;
} {
  const list = navigationPlanets;
  let i = list.findIndex((p) => p.id === active.id);
  if (i < 0) {
    i = list.findIndex((p) => p.id === defaultPlanet.id);
    if (i < 0) i = 0;
  }
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  return { prev, next };
}
