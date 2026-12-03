"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeaderChrome({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    function update() {
      element?.toggleAttribute("data-scrolled", window.scrollY > 24);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header ref={header} className="site-header">{children}</header>;
}
