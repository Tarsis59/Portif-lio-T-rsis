"use client";

import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useEffect, useMemo, useState } from "react";
import { ScrollProgress, SmoothScroll } from "./Motion";

interface ClientWrapperProps {
  children: React.ReactNode;
}

/* ── Preloader particles (pre-computed random values) ── */
const PARTICLE_COUNT = 20;

const PreloaderParticles = React.memo(() => {
  const particles = useMemo(() =>
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      initX: `${(i * 37 + 13) % 100}%`,
      initY: `${(i * 53 + 7) % 100}%`,
      animX: `${(i * 67 + 29) % 100}%`,
      animY: `${(i * 41 + 19) % 100}%`,
      duration: 2 + ((i * 0.7) % 3),
      delay: (i * 0.35) % 1.5,
    })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-primary rounded-full"
          initial={{ x: p.initX, y: p.initY, opacity: 0, scale: 0 }}
          animate={{ x: p.animX, y: p.animY, opacity: [0, 0.8, 0], scale: [0, 1, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
});

PreloaderParticles.displayName = "PreloaderParticles";

const HOVER_SELECTOR =
  'a, button, [data-cursor="hover"], [role="button"], input[type="button"], input[type="submit"], label, select';

export const ClientWrapper: React.FC<ClientWrapperProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [preloaderPhase, setPreloaderPhase] = useState<"enter" | "exit">("enter");
  // The custom cursor is on only while a real mouse is in use. A touchscreen
  // notebook reports touch support too, so we decide per pointer event
  // instead of by device: mouse movement turns it on, a touch turns it off.
  const [mouseActive, setMouseActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, { stiffness: 900, damping: 36, mass: 0.45 });
  const cursorY = useSpring(mouseY, { stiffness: 900, damping: 36, mass: 0.45 });
  const trailX = useSpring(mouseX, { stiffness: 220, damping: 20, mass: 1 });
  const trailY = useSpring(mouseY, { stiffness: 220, damping: 20, mass: 1 });

  const hoverTarget = useMotionValue(1);
  const hoverScale = useSpring(hoverTarget, { stiffness: 260, damping: 28, mass: 0.6 });
  const trailScale = useTransform(hoverScale, (v) => Math.max(0.9, v * 0.95));

  /* ── Preloader ── */
  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const exitTimer = setTimeout(() => setPreloaderPhase("exit"), 1800);
    const doneTimer = setTimeout(() => {
      setLoading(false);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }, 2300);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, []);

  /* ── Cursor: follow the mouse, switch off on touch or small screens ── */
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (min-width: 768px)");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches) {
        setMouseActive(false);
        return;
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setMouseActive(true);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        setMouseActive(false);
        return;
      }
      hoverTarget.set(1.9);
      setTimeout(() => hoverTarget.set(1), 90);
    };
    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null;
      hoverTarget.set(el?.closest?.(HOVER_SELECTOR) ? 1.8 : 1);
    };
    const onLeaveWindow = () => setMouseActive(false);
    const onMedia = () => !fine.matches && setMouseActive(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    fine.addEventListener("change", onMedia);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      fine.removeEventListener("change", onMedia);
    };
  }, [mouseX, mouseY, hoverTarget]);

  const showCursor = mouseActive && !loading;

  // The native cursor is hidden only while the custom one is actually drawn.
  useEffect(() => {
    document.documentElement.classList.toggle("has-custom-cursor", showCursor);
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [showCursor]);

  const trailSize = 72;
  const coreSize = 12;

  return (
    <MotionConfig reducedMotion="user">
      {/* ════════ PRELOADER ════════ */}
      <AnimatePresence>
        {loading && (
          <motion.div
            aria-hidden={false}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#030014]"
            initial={{ clipPath: "circle(150% at 50% 50%)" }}
            exit={{ clipPath: "circle(0% at 50% 50%)", filter: "blur(6px)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <PreloaderParticles />

            <motion.div
              className="flex flex-col items-center gap-6 px-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Logo with morphing ring */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  className="absolute w-24 h-24 rounded-full border-2 border-primary/30"
                  animate={{
                    rotate: 360,
                    scale: preloaderPhase === "exit" ? [1, 1.5] : 1,
                    opacity: preloaderPhase === "exit" ? [1, 0] : 1,
                  }}
                  transition={{
                    rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                    scale: { duration: 0.6, ease: "easeIn" },
                    opacity: { duration: 0.6, ease: "easeIn" },
                  }}
                />
                <motion.div
                  className="absolute w-16 h-16 rounded-full border border-secondary/40"
                  animate={{
                    rotate: -360,
                    scale: preloaderPhase === "exit" ? [1, 1.8] : 1,
                    opacity: preloaderPhase === "exit" ? [1, 0] : 1,
                  }}
                  transition={{
                    rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                    scale: { duration: 0.5, delay: 0.1, ease: "easeIn" },
                    opacity: { duration: 0.5, delay: 0.1, ease: "easeIn" },
                  }}
                />
                <motion.div
                  className="h-14 w-14 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.25)]"
                  animate={{
                    scale: preloaderPhase === "exit" ? [1, 0.5] : [0.95, 1.05, 0.95],
                  }}
                  transition={{
                    scale: preloaderPhase === "exit"
                      ? { duration: 0.5, ease: "easeIn" }
                      : { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <motion.span
                    className="text-lg font-bold text-white"
                    animate={{ opacity: preloaderPhase === "exit" ? [1, 0] : 1 }}
                  >
                    TB
                  </motion.span>
                </motion.div>
              </div>

              <motion.p
                className="text-sm text-white/50 font-medium tracking-widest uppercase"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {preloaderPhase === "enter" ? "Carregando" : "Bem-vindo"}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ════════ CUSTOM CURSOR ════════ */}
      {showCursor && (
        <>
          {/* Trail glow */}
          <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[9998]"
            style={{ x: trailX, y: trailY }}
          >
            <motion.div
              className="rounded-full"
              style={{
                width: trailSize,
                height: trailSize,
                translateX: "-50%",
                translateY: "-50%",
                scale: trailScale,
                background: "rgba(0, 229, 255, 0.12)",
                boxShadow: "0 0 90px 30px rgba(0, 200, 255, 0.3)",
                filter: "blur(10px)",
              }}
            />
          </motion.div>

          {/* Core dot */}
          <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[9999]"
            style={{ x: cursorX, y: cursorY }}
          >
            <motion.div
              className="rounded-full"
              style={{
                width: coreSize,
                height: coreSize,
                translateX: "-50%",
                translateY: "-50%",
                scale: hoverScale,
                backgroundColor: "rgba(0, 200, 255, 1)",
                boxShadow: "0 0 16px 3px rgba(255,255,255,0.9)",
              }}
            />
          </motion.div>
        </>
      )}

      {/* ════════ CONTENT ════════ */}
      <SmoothScroll />
      <ScrollProgress />
      <div className="relative">{children}</div>
    </MotionConfig>
  );
};

export default ClientWrapper;
