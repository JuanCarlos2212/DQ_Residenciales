"use client";

import { ArrowUpRight, MapPin, MessageCircle, Navigation } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import styles from "./contact-location.module.css";

type LocationOption = {
  label: string;
  address: string;
  mapUrl: string;
  searchUrl: string;
  directionsUrl: string;
  visitUrl: string;
  isAddressSearch: boolean;
};

export function PropertyLocationPicker({ locations, children }: {
  locations: readonly [LocationOption, ...LocationOption[]];
  children: ReactNode;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const groupName = useId();
  const selected = locations[selectedIndex];

  return (
    <div className={styles.layout}>
      <div className={styles.details} data-reveal>
        <p className="eyebrow" data-reveal-item>Ubicación y visitas</p>
        <h2 id="location-title" className="section-title editorial-heading" data-reveal-item>En Huancayo</h2>
        <fieldset className={styles.selector} data-reveal-item>
          <legend className="sr-only">Elige una residencial</legend>
          {locations.map(({ label }, index) => (
            <label key={label} className={styles.option}>
              <input type="radio" name={groupName} className="sr-only" checked={selectedIndex === index} onChange={() => setSelectedIndex(index)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <div className={styles.address} data-reveal-item>
          <MapPin size={20} aria-hidden="true" />
          <div aria-live="polite" aria-atomic="true">
            <h3>Residencial de {selected.label.toLowerCase()}</h3>
            <address>{selected.address}</address>
          </div>
        </div>
      </div>

      <div className={styles.mapCard} data-reveal>
        <iframe
          key={selected.mapUrl}
          className={styles.map}
          src={selected.mapUrl}
          title={`${selected.label} de Don Quisho Residencial en Google Maps`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <div className={styles.mapFooter}>
          <div className={styles.actions}>
            <a href={selected.directionsUrl} target="_blank" rel="noopener noreferrer" className="button button-primary inline-flex">
              Cómo llegar <Navigation size={16} aria-hidden="true" />
            </a>
            <a href={selected.visitUrl} target="_blank" rel="noopener noreferrer" className="button button-outline inline-flex">
              Coordinar visita por WhatsApp <MessageCircle size={17} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.mapContext}>
            {selected.isAddressSearch && <p>Búsqueda por dirección. El punto mostrado puede ser aproximado.</p>}
            <a href={selected.searchUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              Ver en Google Maps <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.visits} data-reveal>{children}</div>
    </div>
  );
}
