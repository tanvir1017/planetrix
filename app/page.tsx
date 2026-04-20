"use client";

import Background from "@/components/Background";
import Navigation from "@/components/Navigation";
import OrbitRing from "@/components/OrbitRing";
import PlanetDisplay from "@/components/PlanetDisplay";
import PlanetInfo from "@/components/PlanetInfo";
import { usePlanetNavigation } from "@/hooks/usePlanetNavigation";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const { activePlanet, selectPlanet, swipeHandlers } = usePlanetNavigation();

  return (
    <main
      className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[--background-dark] via-[--background] to-[--background-light]"
      {...swipeHandlers}
      style={{ touchAction: "pan-y" }}
    >
      {/* Background stars */}
      <Background />

      {/* Main content container */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-8 px-6 pb-40 md:flex-row md:px-12 md:pb-0">
        {/* Center planet display with orbit */}
        <div className="relative w-full md:flex-1 h-2/3 md:h-full flex items-center justify-center">
          <OrbitRing color={activePlanet.color} />
          <AnimatePresence mode="wait">
            <PlanetDisplay key={activePlanet.id} planet={activePlanet} />
          </AnimatePresence>
        </div>

        {/* Info panel */}
        <div className="relative w-full md:w-auto h-auto md:h-full flex items-center md:items-center md:justify-end">
          <AnimatePresence mode="wait">
            <PlanetInfo key={activePlanet.id} planet={activePlanet} />
          </AnimatePresence>
        </div>
      </div>

      {/* Side navigation */}
      <Navigation activePlanet={activePlanet} onPlanetSelect={selectPlanet} />
    </main>
  );
}
