"use client";

import { animate } from "motion/mini";
import Image, { type StaticImageData } from "next/image";

export function CinematicHeroPhoto({ photo, alt }: { photo: StaticImageData; alt: string }) {
  return (
    <Image
      src={photo}
      alt={alt}
      fill
      preload
      placeholder="blur"
      sizes="(min-width: 768px) min(100vw, 134svh), 100vw"
      onLoad={({ currentTarget }) => {
        const aperture = currentTarget.closest("[data-cinematic-aperture]");
        if (!aperture || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        if (aperture.getAnimations().length || aperture.getBoundingClientRect().bottom <= 0) return;

        // A slow image can settle into the revealed composition without replaying the intro.
        animate(currentTarget, { opacity: [0.24, 1] }, { duration: 0.5, ease: "easeOut" });
      }}
    />
  );
}
