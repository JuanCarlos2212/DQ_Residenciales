"use client";

import { Menu, X } from "lucide-react";
import { useRef, type ReactNode } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  return (
    <details
      ref={disclosure}
      className="group md:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          trigger.current?.focus();
        }
      }}
    >
      <summary
        ref={trigger}
        aria-label="Menú de navegación"
        className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-dq-text/55 text-dq-text [&::-webkit-details-marker]:hidden"
      >
        <Menu aria-hidden="true" size={20} className="group-open:hidden" />
        <X aria-hidden="true" size={20} className="hidden group-open:block" />
      </summary>
      <nav
        aria-label="Navegación principal"
        className="mobile-panel absolute inset-x-0 top-full hidden border-b border-dq-text/18 bg-dq-card shadow-xl group-open:block"
        onClick={(event) => {
          const link = event.target instanceof Element ? event.target.closest("a") : null;
          if (!link || !disclosure.current) return;

          disclosure.current.open = false;
          document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
        }}
      >
        {children}
      </nav>
    </details>
  );
}
