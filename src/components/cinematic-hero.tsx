import { ArrowDown, ArrowDownRight, MessageCircle } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { CinematicHeroPhoto } from "./cinematic-hero-photo";
import styles from "./cinematic-hero.module.css";

export function CinematicHero({ photo, alt, caption, whatsappHref }: {
  photo: StaticImageData;
  alt: string;
  caption: string;
  whatsappHref: string;
}) {
  return (
    <section id="inicio" aria-labelledby="hero-title" className={`hero ${styles.intro}`} tabIndex={-1}>
      <div className={`hero-art ${styles.aperture}`} data-cinematic-aperture>
        <Image src={photo} alt="" fill sizes="320px" className="hero-atmosphere" />
        <div className="hero-parallax" data-hero-parallax>
          <div className={`hero-picture ${styles.camera}`}>
            <CinematicHeroPhoto photo={photo} alt={alt} />
          </div>
        </div>
      </div>
      <div className={styles.brandMoment} aria-hidden="true">
        <span className={styles.isotype}>
          <Image src="/branding/Logo_Blanco.png" alt="" width={1316} height={1598} loading="eager" unoptimized />
        </span>
      </div>
      <div className="site-container hero-inner">
        <div className="hero-content">
          <p className={`eyebrow hero-location ${styles.interface} ${styles.location}`}>Huancayo, Perú</p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line"><span className={styles.line}>Don Quisho</span></span>{" "}
            <span className="hero-line hero-line-accent"><span className={`${styles.line} ${styles.secondLine}`}>Residencial</span></span>
          </h1>
          <p className={`hero-copy ${styles.interface} ${styles.copy}`}>Habitaciones amobladas y departamentos en Huancayo.</p>
          <div className="hero-actions">
            <a href="#residenciales" className={`button button-primary inline-flex ${styles.interface} ${styles.explore}`}>Ver residenciales <ArrowDownRight aria-hidden="true" size={18} /></a>
            <a href={whatsappHref} className={`button button-outline inline-flex ${styles.interface} ${styles.whatsapp}`}>WhatsApp <MessageCircle aria-hidden="true" size={17} /></a>
          </div>
        </div>
        <div className={`hero-meta ${styles.interface} ${styles.meta}`}>
          <a href="#presentacion" className="scroll-link"><span className="scroll-icon"><ArrowDown size={16} aria-hidden="true" /></span> Explorar</a>
          <p>{caption}</p>
        </div>
      </div>
    </section>
  );
}
