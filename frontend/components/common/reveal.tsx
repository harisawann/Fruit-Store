"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Fade-and-rise when scrolled into view, once. Respects the visitor's reduced-motion setting:
 * <Providers> wraps the app in <MotionConfig reducedMotion="user">, which removes the movement.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
