"use client";

import {
  parallaxLayer1,
  parallaxLayer2,
  parallaxLayer3,
} from "@/utils/animations";
import { motion } from "framer-motion";

type StarProps = {
  size: number;
  left: number;
  top: number;
  delay: number;
};

// Seeded pseudo-random function for consistent star generation
const seededRandom = (seed: number, i: number): number => {
  const x = Math.sin(seed + i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const generateStars = (count: number, seed: number): StarProps[] => {
  const stars: StarProps[] = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      size: 0.5 + seededRandom(seed, i * 3) * 2,
      left: seededRandom(seed, i * 5) * 100,
      top: seededRandom(seed, i * 7) * 100,
      delay: seededRandom(seed, i * 11) * 5,
    });
  }
  return stars;
};

const starsLayer1 = generateStars(50, 1);
const starsLayer2 = generateStars(40, 2);
const starsLayer3 = generateStars(30, 3);

const Star = ({ size, left, top, delay }: StarProps) => (
  <div
    className="absolute rounded-full bg-white"
    style={{
      width: `${size}px`,
      height: `${size}px`,
      left: `${left}%`,
      top: `${top}%`,
      opacity: 0.3 + ((Math.sin(delay) * 0.7) % 0.7),
      animation: `twinkle ${2 + ((delay * 997) % 3)}s infinite`,
      animationDelay: `${delay}s`,
    }}
  />
);

export default function Background() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Layer 1 - Back */}
      <motion.div className="absolute inset-0" {...parallaxLayer1}>
        <div className="relative w-full h-full">
          {starsLayer1.map((star, i) => (
            <Star key={`layer1-${i}`} {...star} />
          ))}
        </div>
      </motion.div>

      {/* Layer 2 - Middle */}
      <motion.div className="absolute inset-0" {...parallaxLayer2}>
        <div className="relative w-full h-full">
          {starsLayer2.map((star, i) => (
            <Star key={`layer2-${i}`} {...star} />
          ))}
        </div>
      </motion.div>

      {/* Layer 3 - Front */}
      <motion.div className="absolute inset-0" {...parallaxLayer3}>
        <div className="relative w-full h-full">
          {starsLayer3.map((star, i) => (
            <Star key={`layer3-${i}`} {...star} />
          ))}
        </div>
      </motion.div>

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(10,14,39,0.3)]" />

      <style jsx>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: var(--opacity, 0.5);
          }
          50% {
            opacity: calc(var(--opacity, 0.5) * 0.5);
          }
        }
      `}</style>
    </div>
  );
}
