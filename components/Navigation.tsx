"use client";

import type { Planet } from "@/data/planets";
import { navigationPlanets } from "@/data/planets";
import { hoverPlanet, navPlanet } from "@/utils/animations";
import { motion } from "framer-motion";
import Image from "next/image";

type NavigationProps = {
  activePlanet: Planet;
  onPlanetSelect: (planet: Planet) => void;
};

export default function Navigation({
  activePlanet,
  onPlanetSelect,
}: NavigationProps) {
  return (
    <motion.div
      className="fixed inset-x-0 bottom-4 z-20 flex justify-center px-4 md:inset-x-auto md:right-8 md:top-1/2 md:-translate-y-1/2 md:px-0"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex w-full max-w-[min(100vw-2rem,28rem)] gap-3 overflow-x-auto rounded-full border border-white/10 bg-[rgba(10,14,39,0.72)] p-2 backdrop-blur-md md:w-auto md:max-w-none md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 md:flex-col md:gap-6">
        {navigationPlanets.map((planet) => {
          const isActive = activePlanet.id === planet.id;

          return (
            <motion.button
              key={planet.id}
              type="button"
              className="group relative flex w-16 flex-none flex-col items-center gap-1 md:w-auto md:gap-0"
              onClick={() => onPlanetSelect(planet)}
              variants={navPlanet}
              animate={isActive ? "active" : "inactive"}
              transition={navPlanet.transition}
              whileHover={hoverPlanet.whileHover}
              aria-label={`Select ${planet.name}`}
              aria-pressed={isActive}
            >
              <div
                className="relative h-12 w-12 overflow-hidden rounded-full border-2 transition-all md:h-14 md:w-14"
                style={{
                  borderColor: isActive
                    ? planet.color
                    : "rgba(255,255,255,0.2)",
                  boxShadow: isActive
                    ? `0 0 20px ${planet.color}60, inset 0 0 10px ${planet.color}40`
                    : "none",
                }}
              >
                <Image
                  src={planet.imagePath}
                  alt={planet.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>

              <span className="text-[10px] font-medium tracking-wide text-white/75 md:hidden">
                {planet.name}
              </span>

              {isActive && (
                <motion.div
                  className="absolute inset-0 hidden rounded-full border-2 md:block"
                  style={{ borderColor: planet.color }}
                  animate={{ scale: [0.95, 1.05] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}

              <div className="absolute right-full mr-4 top-1/2 hidden -translate-y-1/2 whitespace-nowrap opacity-0 transition-opacity pointer-events-none group-hover:opacity-100 md:block">
                <div className="rounded-lg bg-black/80 px-3 py-2 text-sm text-white">
                  {planet.name}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
