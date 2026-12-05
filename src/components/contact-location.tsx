import { contact, propertyLocations, propertyVisitLink } from "@/lib/contact";
import { PropertyLocationPicker } from "./property-location-picker";
import styles from "./contact-location.module.css";

const landmarks = [
  "Centro de Videovigilancia de Huancayo",
  "Nuevo Poder Judicial",
  "Parque Túpac Amaru (a unas cuadras)",
];

function getEmbedUrl(configured?: string) {
  if (!configured?.trim()) return null;

  try {
    const url = new URL(configured.trim());
    if (url.origin === "https://www.google.com" && !url.username && !url.password
      && url.pathname === "/maps/embed" && url.searchParams.get("pb")) {
      return url.href;
    }
  } catch {
    // An unavailable embed falls back to the property's address search.
  }
  return null;
}

function getLocation(property: keyof typeof propertyLocations, embedUrl: string | null) {
  const location = propertyLocations[property];
  const search = new URLSearchParams({ api: "1", query: location.address });
  const directions = new URLSearchParams({ api: "1", destination: location.address });
  const map = new URLSearchParams({ q: location.address, hl: "es", z: "16", output: "embed" });

  return {
    ...location,
    mapUrl: embedUrl ?? `https://maps.google.com/maps?${map}`,
    searchUrl: `https://www.google.com/maps/search/?${search}`,
    directionsUrl: `https://www.google.com/maps/dir/?${directions}`,
    visitUrl: propertyVisitLink(property),
    isAddressSearch: !embedUrl,
  };
}

export function ContactLocation() {
  const apartmentEmbed = getEmbedUrl(process.env.GOOGLE_MAPS_APARTMENTS_EMBED_URL) ?? getEmbedUrl(process.env.GOOGLE_MAPS_EMBED_URL);
  const roomsEmbed = getEmbedUrl(process.env.GOOGLE_MAPS_ROOMS_EMBED_URL);

  return (
    <section id="ubicacion" tabIndex={-1} aria-labelledby="location-title" className={`site-container section-spacing ${styles.section}`}>
      <PropertyLocationPicker locations={[getLocation("apartments", apartmentEmbed), getLocation("rooms", roomsEmbed)]}>
        <h3 data-reveal-item>Horarios de visita</h3>
        <dl className={styles.hours} data-reveal-item>
          {contact.visitHours.map(({ day, intervals }) => (
            <div key={day}>
              <dt>{day}</dt>
              <dd>{intervals.map((interval) => <span key={interval}>{interval}</span>)}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.notice} data-reveal-item>
          Atención previa coordinación por WhatsApp o <a href={contact.phoneHref}>llamada</a>
        </p>
      </PropertyLocationPicker>

      <div className={styles.references} data-reveal>
        <h3 className="eyebrow" data-reveal-item>Referencias de la residencial de habitaciones</h3>
        <ul className={styles.landmarks} data-reveal-item>
          {landmarks.map((label) => <li key={label}>{label}</li>)}
        </ul>
      </div>
    </section>
  );
}
