"use client";

import type { Planet } from "@/data/planets";
import { planetTransition, slowRotate } from "@/utils/animations";
import { SIZES } from "@/utils/constants";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface PlanetDisplayProps {
  planet: Planet;
  prevPlanet: Planet;
  nextPlanet: Planet;
  onSelectPlanet: (planet: Planet) => void;
}

function sidePlanetDiameter(p: Planet) {
  return Math.max(56, Math.min(112, 150 / Math.sqrt(p.size)));
}

function centerPlanetDiameter(p: Planet) {
  return Math.max(
    120,
    Math.min(SIZES.planetsMaxSize, 360 / Math.sqrt(p.size)),
  );
}

function PlanetGlobe({
  planet,
  diameter,
  priority = false,
}: {
  planet: Planet;
  diameter: number;
  priority?: boolean;
}) {
  return (
    <div
      className="relative shrink-0 rounded-full shadow-2xl overflow-hidden"
      style={{
        width: diameter,
        height: diameter,
        boxShadow: `0 0 40px ${planet.color}35, inset -12px -12px 28px rgba(0,0,0,0.45)`,
      }}
    >
      <Image
        src={planet.imagePath}
        alt={planet.name}
        fill
        className="object-cover"
        priority={priority}
        sizes={`${Math.round(diameter)}px`}
      />
    </div>
  );
}

function PeekHalf({
  planet,
  side,
  diameter,
  onPress,
}: {
  planet: Planet;
  side: "left" | "right";
  diameter: number;
  onPress: () => void;
}) {
  const half = Math.round(diameter / 2);

  return (
    <button
      type="button"
      onClick={onPress}
      className="group relative flex shrink-0 cursor-pointer items-center border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
      aria-label={`View ${planet.name}`}
    >
      <div
        className="relative overflow-hidden"
        style={{ width: half, height: diameter }}
      >
        <div
          className="absolute"
          style={
            side === "left"
              ? { left: 0, top: "50%", transform: "translate(-50%, -50%)" }
              : { right: 0, top: "50%", transform: "translate(50%, -50%)" }
          }
        >
          <motion.div
            className="relative"
            style={{ width: diameter, height: diameter }}
            {...slowRotate}
            key={planet.id}
          >
            <PlanetGlobe planet={planet} diameter={diameter} />
          </motion.div>
        </div>
      </div>
    </button>
  );
}

export default function PlanetDisplay({
  planet,
  prevPlanet,
  nextPlanet,
  onSelectPlanet,
}: PlanetDisplayProps) {
  const centerSize = centerPlanetDiameter(planet);
  const prevSize = sidePlanetDiameter(prevPlanet);
  const nextSize = sidePlanetDiameter(nextPlanet);

  return (
    <div className="relative flex h-full w-full max-w-6xl items-center justify-center gap-2 px-1 md:gap-4 md:px-4">
      {/* Previous: peek + label (toward center) */}
      <div className="flex min-w-0 max-w-[30%] flex-1 items-center justify-end gap-2 md:max-w-[26%] md:gap-4">
        <PeekHalf
          planet={prevPlanet}
          side="left"
          diameter={prevSize}
          onPress={() => onSelectPlanet(prevPlanet)}
        />
        <button
          type="button"
          onClick={() => onSelectPlanet(prevPlanet)}
          className="min-w-0 text-left text-[10px] font-medium uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 md:text-xs"
        >
          {prevPlanet.name}
        </button>
      </div>

      {/* Center: focused planet */}
      <div className="relative z-10 flex min-h-[min(55vh,480px)] min-w-0 flex-[1.15] items-center justify-center md:flex-[1.25]">
        <AnimatePresence mode="wait">
          <motion.div
            key={planet.id}
            className="relative flex items-center justify-center"
            {...planetTransition}
          >
            <motion.div
              className="relative"
              style={{ width: centerSize, height: centerSize }}
              {...slowRotate}
            >
              <PlanetGlobe planet={planet} diameter={centerSize} priority />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Next: label + peek */}
      <div className="flex min-w-0 max-w-[30%] flex-1 items-center justify-start gap-2 md:max-w-[26%] md:gap-4">
        <button
          type="button"
          onClick={() => onSelectPlanet(nextPlanet)}
          className="min-w-0 text-right text-[10px] font-medium uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40 md:text-xs"
        >
          {nextPlanet.name}
        </button>
        <PeekHalf
          planet={nextPlanet}
          side="right"
          diameter={nextSize}
          onPress={() => onSelectPlanet(nextPlanet)}
        />
      </div>
    </div>
  );
}
