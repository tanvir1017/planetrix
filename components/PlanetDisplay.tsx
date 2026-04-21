"use client";

import type { Planet } from "@/data/planets";
import { planetTransition, slowRotate } from "@/utils/animations";
import { SIZES } from "@/utils/constants";
import { motion } from "framer-motion";
import Image from "next/image";

interface PlanetDisplayProps {
  planet: Planet;
}

export default function PlanetDisplay({ planet }: PlanetDisplayProps) {
  // Scale planet size relative to max (larger planets require smaller display size)
  const displaySize = Math.max(
    60,
    Math.min(SIZES.planetsMaxSize, 300 / Math.sqrt(planet.size)),
  );

  return (
    <motion.div
      className="relative flex items-center justify-center h-full"
      {...planetTransition}
      key={planet.id}
    >
      <motion.div
        key={planet.id}
        className="relative"
        style={{ width: displaySize, height: displaySize }}
        {...slowRotate}
      >
        <div
          className="relative w-full h-full rounded-full overflow-hidden shadow-2xl"
          style={{
            boxShadow: `0 0 60px ${planet.color}40, inset -20px -20px 40px rgba(0,0,0,0.5)`,
          }}
        >
          <Image
            src={planet.imagePath}
            alt={planet.name}
            fill
            className="object-cover"
            priority
          />

          {/* Glow effect overlay */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${planet.color}20 0%, transparent 70%)`,
            }}
          />
        </div>

        {/* Orbital halo */}
        <div
          className="absolute inset-0 rounded-full border-2"
          style={{
            borderColor: `${planet.color}40`,
            boxShadow: `0 0 20px ${planet.color}30`,
          }}
        />
      </motion.div>

      {/* Planet name label */}
      <motion.div
        className="absolute bottom-20 text-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-3xl font-bold" style={{ color: planet.color }}>
          {planet.name}
        </h2>
        <p className="text-sm text-secondary mt-2">{planet.emoji}</p>
      </motion.div>
    </motion.div>
  );
}
