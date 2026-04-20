"use client";

import type { Planet } from "@/data/planets";
import { infoPanelTransition } from "@/utils/animations";
import { motion } from "framer-motion";

interface PlanetInfoProps {
  planet: Planet;
}

export default function PlanetInfo({ planet }: PlanetInfoProps) {
  return (
    <motion.div
      className="absolute bottom-24 left-0 right-0 w-full rounded-lg border border-white/10 bg-gradient-to-br from-[rgba(26,31,58,0.95)] to-[rgba(10,14,39,0.95)] p-6 shadow-2xl backdrop-blur-md md:bottom-auto md:left-auto md:right-0 md:top-1/2 md:w-96 md:-translate-y-1/2 md:rounded-2xl md:p-8"
      {...infoPanelTransition}
      key={planet.id}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{planet.emoji}</span>
          <h3 className="text-2xl font-bold text-white">{planet.name}</h3>
        </div>
        <div
          className="h-1 w-16 rounded-full"
          style={{ backgroundColor: planet.color }}
        />
      </div>

      {/* Description */}
      <p className="text-secondary text-sm leading-relaxed mb-6">
        {planet.description}
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div
          className="bg-white/5 rounded-lg p-3 border border-white/10"
          style={{
            borderLeft: `3px solid ${planet.color}`,
          }}
        >
          <p className="text-xs text-secondary uppercase tracking-widest">
            Size
          </p>
          <p className="text-lg font-bold text-white mt-1">
            {planet.size}x Earth
          </p>
        </div>

        <div
          className="bg-white/5 rounded-lg p-3 border border-white/10"
          style={{
            borderLeft: `3px solid ${planet.color}`,
          }}
        >
          <p className="text-xs text-secondary uppercase tracking-widest">
            Distance
          </p>
          <p className="text-lg font-bold text-white mt-1">
            {planet.distance} AU
          </p>
        </div>

        <div
          className="bg-white/5 rounded-lg p-3 border border-white/10 col-span-2"
          style={{
            borderLeft: `3px solid ${planet.color}`,
          }}
        >
          <p className="text-xs text-secondary uppercase tracking-widest">
            Orbital Period
          </p>
          <p className="text-lg font-bold text-white mt-1">
            {planet.orbitalPeriod}
          </p>
        </div>
      </div>

      {/* Decorative line */}
      <div className="h-px bg-gradient-to-r from-white/10 via-white/20 to-white/10" />
    </motion.div>
  );
}
