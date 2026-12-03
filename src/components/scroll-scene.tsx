"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { createContext, useContext, useRef, useSyncExternalStore, type ReactNode } from "react";

const SceneProgress = createContext<MotionValue<number> | null>(null);
const subscribe = () => () => {};

const photoMotion = {
  study: { y: [-54, 54], zoom: [0, 0] },
  rooms: { y: [0, 0], zoom: [0, 0.115] },
  apartments: { y: [-34, 34], zoom: [0, 0] },
  gallery: { y: [16, -16], zoom: [0.105, 0.025] },
};

export function ScrollScene({ children, className }: { children: ReactNode; className?: string }) {
  const target = useRef<HTMLDivElement>(null);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 27, restDelta: 0.001, skipInitialAnimation: true });

  return (
    <SceneProgress.Provider value={progress}>
      <div ref={target} className={className} data-scroll-active={ready && !reducedMotion ? "true" : undefined}>
        {children}
      </div>
    </SceneProgress.Provider>
  );
}

function useSceneProgress() {
  const progress = useContext(SceneProgress);
  if (!progress) throw new Error("Scroll layers must be rendered inside a ScrollScene.");
  return progress;
}

export function ScrollPhoto({ children, variant }: { children: ReactNode; variant: keyof typeof photoMotion }) {
  const progress = useSceneProgress();
  const settings = photoMotion[variant];
  const y = useTransform(progress, [0, 1], settings.y);
  const zoom = useTransform(progress, [0.08, 0.87], settings.zoom);

  return (
    <motion.span
      className="scroll-photo"
      data-scroll-photo={variant}
      style={{ "--photo-travel": y, "--photo-zoom": zoom } as MotionStyle}
    >
      {children}
    </motion.span>
  );
}

export function ScrollLine({ children, second = false }: { children: ReactNode; second?: boolean }) {
  const progress = useSceneProgress();
  const range = second ? [0.18, 0.43] : [0.08, 0.34];
  const y = useTransform(progress, range, [105, 0]);
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <span className="scroll-title-line">
      <motion.span style={{ "--line-travel": y, "--line-opacity": opacity } as MotionStyle}>
        {children}
      </motion.span>
    </span>
  );
}
