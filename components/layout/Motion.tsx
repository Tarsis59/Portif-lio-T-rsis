"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";

const HEADER_OFFSET = 72;

/** Document top of an element, ignoring transforms still running on its ancestors. */
function layoutTop(el: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/**
 * Inertial smooth scroll on desktop with a fine pointer; native scroll elsewhere.
 * In-page links land the section just below the fixed header. The target is
 * measured from layout (offsetTop), so a section still mid-entrance does not
 * shift where the link lands.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    const smooth = !reduce && window.matchMedia("(pointer: fine)").matches;
    const lenis = smooth ? new Lenis({ duration: 1.15, smoothWheel: true }) : null;
    let id = 0;
    if (lenis) {
      const raf = (t: number) => {
        lenis.raf(t);
        id = requestAnimationFrame(raf);
      };
      id = requestAnimationFrame(raf);
    }

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      const hash = a?.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      const top = Math.max(0, layoutTop(target) - HEADER_OFFSET);
      if (lenis) lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", hash);
    };
    // Capture phase: runs before next/link, which then sees defaultPrevented and leaves it to us.
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      cancelAnimationFrame(id);
      lenis?.destroy();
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
 * Scroll-linked entrance: the section rises a little and fades in as its top
 * enters the lower part of the viewport. No tilt, scale or clipping, so tall
 * sections never spill over their neighbours, and once settled the wrapper has
 * no transform left (text stays sharp, fixed/sticky children keep working).
 */
export function ScrollScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.7"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const y = useTransform(p, (v) => (v > 0.995 ? 0 : (1 - v) * 56));
  const opacity = useTransform(p, [0, 1], [0.25, 1]);

  if (reduce) return <div className="w-full">{children}</div>;
  return (
    <div ref={ref} className="w-full">
      <motion.div style={{ y, opacity }} className="w-full">
        {children}
      </motion.div>
    </div>
  );
}
