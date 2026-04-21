"use client";

import Background from "@/components/Background";
import Logo from "@/components/Logo";
import Navigation from "@/components/Navigation";
import OrbitRing from "@/components/OrbitRing";
import PlanetDisplay from "@/components/PlanetDisplay";
import PlanetInfo from "@/components/PlanetInfo";
import { getAdjacentNavigationPlanets, planetInfo } from "@/data/planets";
import { usePlanetNavigation } from "@/hooks/usePlanetNavigation";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const { activePlanet, selectPlanet, swipeHandlers } = usePlanetNavigation();
  const { prev: prevPlanet, next: nextPlanet } =
    getAdjacentNavigationPlanets(activePlanet);

  return (
    <main
      className="relative h-screen w-full overflow-hidden touch-pan-y bg-[linear-gradient(135deg,#1D2948_0%,#141D33_25%,#0F1628_38%,#050A16_100%)]"
      {...swipeHandlers}
    >
      {/* Logo */}
      <Logo />

      {/* Planet Info */}
      <div className="mx-auto! w-full">
        <h1 className="text-5xl font-bold text-center">SUN</h1>
        <div className="planet-info flex items-center justify-center gap-x-10 text-center">
          {planetInfo.map((item) => (
            <div key={item.label}>
              <h4 className="text-3xl font-bold text-white/50 uppercase">{item.label}</h4>
              <p>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Background stars */}
      <Background />

      {/* Main content container */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-8 px-6 pb-40 md:flex-row md:px-12 md:pb-0">
        {/* Center planet display with orbit */}
        <div className="relative w-full md:flex-1 h-2/3 md:h-full flex items-center justify-center">
          {/* <OrbitRing color={activePlanet.color} /> */}
          <PlanetDisplay
            planet={activePlanet}
            prevPlanet={prevPlanet}
            nextPlanet={nextPlanet}
            onSelectPlanet={selectPlanet}
          />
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
