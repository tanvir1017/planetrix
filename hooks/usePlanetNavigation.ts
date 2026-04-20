"use client";

import type { Planet } from "@/data/planets";
import { defaultPlanet, navigationPlanets } from "@/data/planets";
import { useCallback, useEffect, useRef, useState } from "react";

type SwipePoint = {
  x: number;
  y: number;
  pointerId: number;
};

const SWIPE_THRESHOLD = 48;

export function usePlanetNavigation() {
  const isInitializedRef = useRef(false);
  const swipeStartRef = useRef<SwipePoint | null>(null);
  const [activePlanet, setActivePlanet] = useState<Planet>(defaultPlanet);

  // Select planet
  const selectPlanet = useCallback((planet: Planet) => {
    setActivePlanet(planet);
  }, []);

  // Navigate to next planet
  const nextPlanet = useCallback(() => {
    setActivePlanet((current) => {
      const currentIndex = navigationPlanets.findIndex(
        (p) => p.id === current.id,
      );
      const nextIndex = (currentIndex + 1) % navigationPlanets.length;
      return navigationPlanets[nextIndex];
    });
  }, []);

  // Navigate to previous planet
  const previousPlanet = useCallback(() => {
    setActivePlanet((current) => {
      const currentIndex = navigationPlanets.findIndex(
        (p) => p.id === current.id,
      );
      const prevIndex =
        (currentIndex - 1 + navigationPlanets.length) %
        navigationPlanets.length;
      return navigationPlanets[prevIndex];
    });
  }, []);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") return;

      swipeStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        pointerId: event.pointerId,
      };
    },
    [],
  );

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      const start = swipeStartRef.current;
      if (!start || start.pointerId !== event.pointerId) return;

      const deltaX = event.clientX - start.x;
      const deltaY = event.clientY - start.y;
      swipeStartRef.current = null;

      if (
        Math.abs(deltaX) < SWIPE_THRESHOLD ||
        Math.abs(deltaX) < Math.abs(deltaY)
      ) {
        return;
      }

      if (deltaX < 0) {
        nextPlanet();
      } else {
        previousPlanet();
      }
    },
    [nextPlanet, previousPlanet],
  );

  const handlePointerCancel = useCallback(() => {
    swipeStartRef.current = null;
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (!isInitializedRef.current) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextPlanet();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        previousPlanet();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextPlanet, previousPlanet]);

  // Mark as initialized on client side
  useEffect(() => {
    isInitializedRef.current = true;
  }, []);

  return {
    activePlanet,
    selectPlanet,
    nextPlanet,
    previousPlanet,
    swipeHandlers: {
      onPointerDown: handlePointerDown,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerCancel,
    },
  };
}
