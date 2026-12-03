"use client";

import { inView, scroll } from "motion";
import { animate } from "motion/mini";
import { useEffect } from "react";

const ease = [0.25, 0.72, 0.32, 1] as const;

export function EditorialMotion() {
  useEffect(() => {
    const root = document.getElementById("contenido");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 64rem) and (hover: hover) and (pointer: fine)");
    const hero = root.querySelector<HTMLElement>("#inicio");
    const heroPicture = hero?.querySelector<HTMLElement>("[data-hero-parallax]");
    const active = new Set<ReturnType<typeof animate>>();
    const revealed = new WeakSet<Element>();
    let stopObserving: (() => void) | undefined;
    let stopScrolling: (() => void) | undefined;

    function enter(element: Element, keyframes: Parameters<typeof animate>[1], duration: number, delay = 0) {
      const playback = animate(element, keyframes, { duration, delay, ease });
      active.add(playback);
      void playback.finished.then(
        () => active.delete(playback),
        () => active.delete(playback),
      );
    }

    function clearParallax() {
      stopScrolling?.();
      stopScrolling = undefined;
      heroPicture?.style.removeProperty("transform");
    }

    function updateParallax() {
      clearParallax();
      if (!desktop.matches || reducedMotion.matches) return;

      if (hero && heroPicture) {
        stopScrolling = scroll((progress) => {
          heroPicture.style.transform = `translateY(${progress * 30}px)`;
        }, { target: hero, offset: ["start start", "end start"] });
      }
    }

    function updateMotion() {
      stopObserving?.();
      updateParallax();

      if (reducedMotion.matches) {
        for (const animation of active) animation.cancel();
        return;
      }

      const pending = [...document.querySelectorAll("#contenido [data-reveal], #pie [data-reveal]")]
        .filter((element) => !revealed.has(element));
      stopObserving = inView(pending, (block) => {
        revealed.add(block);
        const photo = block.querySelector("[data-photo-mask]");
        if (photo) {
          enter(photo, { clipPath: ["inset(0 0 34% 0)", "inset(0 0 0% 0)"] }, 1.24);
        }

        const group = [...block.querySelectorAll(":scope > [data-reveal-item]")];
        const delay = Number(block.getAttribute("data-reveal-delay") ?? 0) + Number(block.getAttribute("data-gallery-order") ?? 0) * 0.15;
        (group.length ? group : [block]).forEach((element, index) => {
          if (!element.contains(document.activeElement)) {
            const distance = desktop.matches ? (element.matches("[data-reveal-soft]") ? 22 : 58) : 25;
            const keyframes = element.matches("[data-reveal-line]")
              ? { opacity: [0.2, 1], clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"], transform: ["translateY(26px)", "translateY(0)"] }
              : { opacity: [0.28, 1], transform: [`translateY(${distance}px)`, "translateY(0)"] };
            enter(element, keyframes, photo ? 1.24 : 1.05, delay + index * 0.15);
          }
        });
      }, { amount: "some", margin: "0px 0px 2% 0px" });
    }

    updateMotion();
    reducedMotion.addEventListener("change", updateMotion);
    desktop.addEventListener("change", updateParallax);
    return () => {
      reducedMotion.removeEventListener("change", updateMotion);
      desktop.removeEventListener("change", updateParallax);
      stopObserving?.();
      clearParallax();
      for (const animation of active) animation.cancel();
    };
  }, []);

  return null;
}
