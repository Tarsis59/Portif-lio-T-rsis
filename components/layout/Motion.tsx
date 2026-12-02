"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";

/** Inertial smooth scroll on desktop with a fine pointer; native scroll elsewhere. */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -72 }, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [reduce]);
  return null;
}

/** Thin cyan-to-violet bar along the top that fills with page progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-cyan-300 to-secondary shadow-[0_0_12px_rgba(9,191,237,0.7)]"
      style={{ scaleX }}
    />
  );
}

/**
 * Scroll-linked entrance: the section rises out of depth (tilted back, scaled
 * down, clipped into a rounded window) and settles flat as it reaches the
 * upper part of the viewport.
 */
export function ScrollScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const rotateX = useTransform(p, [0, 1], [18, 0]);
  const opacity = useTransform(p, [0, 0.6, 1], [0, 0.85, 1]);
  const inset = useTransform(p, [0, 1], [14, 0]);
  const radius = useTransform(p, [0, 1], [48, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]: number[]) => (i < 0.05 ? "none" : `inset(${i}% ${i / 2}% 0% ${i / 2}% round ${r}px)`));

  if (reduce) return <div className="w-full">{children}</div>;
  return (
    <div ref={ref} className="w-full [perspective:1600px]">
      <motion.div style={{ scale, rotateX, opacity, clipPath, transformOrigin: "50% 0%" }} className="w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
