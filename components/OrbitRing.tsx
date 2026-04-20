"use client";

import { orbit } from "@/utils/animations";
import { SIZES } from "@/utils/constants";
import { motion } from "framer-motion";

interface OrbitRingProps {
  color: string;
  radius?: number;
}

export default function OrbitRing({
  color,
  radius = SIZES.orbitmaxRadius,
}: OrbitRingProps) {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      {...orbit}
    >
      <div
        className="border-2 border-dashed rounded-full"
        style={{
          width: radius * 2,
          height: radius * 2,
          borderColor: `${color}30`,
          boxShadow: `0 0 15px ${color}20, inset 0 0 15px ${color}10`,
        }}
      />

      {/* Animated particles along orbit */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: color,
              left: radius + x,
              top: radius + y,
              opacity: 0.3,
            }}
            animate={{
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        );
      })}
    </motion.div>
  );
}
