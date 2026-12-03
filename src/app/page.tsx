import { ArrowDown, ArrowDownRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import Image from "next/image";
import { EditorialMotion } from "@/components/editorial-motion";
import { HeaderChrome } from "@/components/header-chrome";
import { MobileMenu } from "@/components/mobile-menu";
import { PhotoGallery, type GalleryPhoto } from "@/components/photo-gallery";
import { ScrollLine, ScrollPhoto, ScrollScene } from "@/components/scroll-scene";
import { SiteFooter } from "@/components/site-footer";
import { contact, whatsappLink } from "@/lib/contact";

const navigation = [
  { label: "Residenciales", href: "#residenciales" },
  { label: "Galería", href: "#galeria" },
  { label: "Ubicación", href: "#ubicacion" },
];

const rooms = [
  "Habitaciones amobladas",
  "Baño propio",
  "Agua caliente las 24 horas",
  "Kitchenette compartida",
  "Área de lavandería",
  "Terraza",
];

const apartments = [
  "Cocina y campana extractora",
  "Terma eléctrica",
  "Servicios independientes de agua y luz",
];

const photos = {
  apartments: { src: "/images/departaments/dq1.png", caption: "Fachada de la residencial de departamentos", alt: "Fachada de la residencial de departamentos Don Quisho, con balcones y acceso desde la calle" },
  exterior: { src: "/images/cuartos/Fachada_moderna.png", caption: "Fachada de la residencial", alt: "Fachada de varios pisos de la residencial de habitaciones Don Quisho", position: "center 40%" },
  room: { src: "/images/cuartos/cuarto.png", caption: "Habitación amoblada", alt: "Habitación con cama, escritorio y armario de madera", position: "center 60%" },
  study: { src: "/images/cuartos/Escritorio2.png", caption: "Zona de estudio", alt: "Escritorio de madera junto a la ventana", position: "center 60%" },
  bath: { src: "/images/cuartos/bano.png", caption: "Baño propio", alt: "Baño de la habitación con ducha, lavamanos e inodoro" },
  entry: { src: "/images/cuartos/entrada_cuarto.png", caption: "Entrada de la habitación", alt: "Vista de la cama y la lámpara desde la puerta abierta" },
  desk: { src: "/images/cuartos/Escritorio.png", caption: "Detalle del escritorio", alt: "Primer plano del escritorio de madera con la silla al fondo", position: "center 65%" },
} satisfies Record<string, GalleryPhoto>;

const landmarks = [
  "Centro de Videovigilancia de Huancayo",
  "Nuevo Poder Judicial",
  "Parque Túpac Amaru (a unas cuadras)",
];

function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="Don Quisho Residencial, inicio">
      <Image src="/branding/Logo_Blanco.png" alt="" width={1316} height={1598} sizes="48px" />
    </a>
  );
}

function NavigationLinks() {
  return navigation.map(({ label, href }) => (
    <li key={href}><a className="nav-link" href={href}>{label}</a></li>
  ));
}

function Header() {
  return (
    <HeaderChrome>
      <div className="site-container header-row">
        <Brand />
        <nav aria-label="Navegación principal" className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10"><NavigationLinks /></ul>
        </nav>
        <a href="#contacto" className="button button-outline hidden md:inline-flex">
          Contacto <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        <MobileMenu>
          <ul className="site-container grid gap-1 py-4">
            <NavigationLinks />
            <li><a href="#contacto" className="nav-link">Contacto <ArrowUpRight aria-hidden="true" size={16} /></a></li>
          </ul>
        </MobileMenu>
      </div>
    </HeaderChrome>
  );
}

function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="hero" tabIndex={-1}>
      <div className="hero-art">
        <Image src={photos.apartments.src} alt="" fill sizes="320px" className="hero-atmosphere" />
        <div className="hero-parallax" data-hero-parallax>
          <div className="hero-picture">
            <Image src={photos.apartments.src} alt={photos.apartments.alt} fill preload sizes="(min-width: 768px) min(100vw, 134svh), 100vw" />
          </div>
        </div>
      </div>
      <div className="site-container hero-inner">
        <div className="hero-content">
          <p className="eyebrow hero-location">Huancayo, Perú</p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line"><span>Don Quisho</span></span>{" "}
            <span className="hero-line hero-line-accent"><span>Residencial</span></span>
          </h1>
          <p className="hero-copy">Habitaciones amobladas y departamentos en Huancayo.</p>
          <div className="hero-actions">
            <a href="#residenciales" className="button button-primary inline-flex">Ver residenciales <ArrowDownRight aria-hidden="true" size={18} /></a>
            <a href={whatsappLink()} className="button button-outline inline-flex">WhatsApp <MessageCircle aria-hidden="true" size={17} /></a>
          </div>
        </div>
        <div className="hero-meta">
          <a href="#presentacion" className="scroll-link"><span className="scroll-icon"><ArrowDown size={16} aria-hidden="true" /></span> Explorar</a>
          <p>{photos.apartments.caption}</p>
        </div>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section id="presentacion" tabIndex={-1} aria-labelledby="about-title">
      <ScrollScene className="site-container section-spacing introduction">
        <div data-reveal>
          <p className="eyebrow" data-reveal-item>Sobre Don Quisho</p>
          <h2 id="about-title" className="section-title mt-5">
            <ScrollLine>Dos maneras de</ScrollLine>{" "}
            <ScrollLine second>vivir en Huancayo</ScrollLine>
          </h2>
          <p className="section-copy mt-6 max-w-[40ch]" data-reveal-item>
            En Don Quisho ofrecemos habitaciones amobladas con baño propio y departamentos con servicios independientes. Conoce lo que incluye cada residencial.
          </p>
        </div>
        <figure className="editorial-figure introduction-photo" data-reveal>
          <div className="editorial-image" data-photo-mask>
            <ScrollPhoto variant="study">
              <Image src={photos.study.src} alt={photos.study.alt} fill sizes="(min-width: 1180px) 465px, (min-width: 768px) 41vw, calc(100vw - 40px)" className="object-[center_64%]" />
            </ScrollPhoto>
          </div>
          <figcaption>Zona de estudio · Residencial de habitaciones</figcaption>
        </figure>
      </ScrollScene>
    </section>
  );
}

function Residences() {
  return (
    <section id="residenciales" tabIndex={-1} aria-labelledby="residences-title" className="residences-rule">
      <div className="site-container section-spacing">
        <h2 id="residences-title" className="eyebrow residences-label" data-reveal>Nuestras residenciales</h2>
        <article id="habitaciones" aria-labelledby="habitaciones-title">
          <ScrollScene className="rooms-layout">
            <div className="rooms-visual">
              <figure className="editorial-figure rooms-photo" data-reveal>
                <div className="rooms-images" data-photo-mask>
                  <div className="editorial-image rooms-facade">
                    <ScrollPhoto variant="rooms">
                      <Image src={photos.exterior.src} alt={photos.exterior.alt} fill sizes="(min-width: 1340px) 430px, (min-width: 900px) 36vw, 63vw" />
                    </ScrollPhoto>
                  </div>
                  <div className="editorial-image rooms-interior">
                    <Image src={photos.room.src} alt={photos.room.alt} fill sizes="(min-width: 1340px) 250px, (min-width: 900px) 20vw, 37vw" style={{ objectPosition: photos.room.position }} />
                  </div>
                </div>
                <figcaption>Fachada e interior de la residencial de habitaciones</figcaption>
              </figure>
            </div>
            <div className="rooms-copy" data-reveal>
              <h3 id="habitaciones-title" className="section-title" data-reveal-item>Habitaciones</h3>
              <p className="section-copy mt-4" data-reveal-item>Espacios adecuados para estudiantes, trabajadores independientes y ejecutivos.</p>
              <ul className="amenities" data-reveal>
                {rooms.map((label) => <li key={label} data-reveal-item data-reveal-soft>{label}</li>)}
              </ul>
              <div className="property-actions" data-reveal-item>
                <a href={whatsappLink("rooms")} className="button button-primary inline-flex">Consultar por habitaciones <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a href="#galeria" className="text-link">Ver fotos <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </ScrollScene>
        </article>
        <article id="departamentos" aria-labelledby="departamentos-title" className="apartments-layout">
          <ScrollScene className="apartments-photo">
            <figure className="editorial-figure" data-reveal>
              <div className="editorial-image" data-photo-mask>
                <ScrollPhoto variant="apartments">
                  <Image src={photos.apartments.src} alt={photos.apartments.alt} fill sizes="(min-width: 1450px) 710px, (min-width: 900px) 54vw, calc(100vw - 40px)" />
                </ScrollPhoto>
              </div>
              <figcaption>{photos.apartments.caption}</figcaption>
            </figure>
          </ScrollScene>
          <div className="apartments-copy" data-reveal>
            <h3 id="departamentos-title" className="section-title" data-reveal-item>Departamentos</h3>
            <ul className="apartments-list" data-reveal-item>
              {apartments.map((label) => <li key={label}>{label}</li>)}
            </ul>
            <div className="property-actions" data-reveal-item>
              <a href={whatsappLink("apartments")} className="button button-primary inline-flex">Consultar por departamentos <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="galeria" tabIndex={-1} aria-labelledby="gallery-title" className="gallery-section section-spacing">
      <div className="site-container">
        <div className="gallery-heading" data-reveal>
          <p className="eyebrow" data-reveal-item>Galería fotográfica</p>
          <h2 id="gallery-title" className="section-title mt-5" data-reveal-item>Dentro de la residencial<br className="hidden md:block" /> de habitaciones</h2>
        </div>
        <PhotoGallery photos={[photos.room, photos.exterior, photos.bath, photos.entry, photos.desk, photos.study]} />
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="ubicacion" tabIndex={-1} aria-labelledby="location-title" className="site-container section-spacing location-layout">
      <div data-reveal>
        <p className="eyebrow flex items-center gap-2" data-reveal-item><MapPin aria-hidden="true" size={16} /> Ubicación general</p>
        <h2 id="location-title" className="section-title mt-5" data-reveal-item>En Huancayo</h2>
        <div className="location-address" data-reveal-item>
          <p className="eyebrow">Dirección de contacto</p>
          <address>{contact.address}</address>
        </div>
      </div>
      <div data-reveal>
        <p className="section-copy mb-4" data-reveal-item>Referencias cerca de la residencial de habitaciones</p>
        <ul className="landmarks" aria-label="Puntos de referencia cercanos" data-reveal-item>
          {landmarks.map((label) => <li key={label}>{label}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" tabIndex={-1} aria-labelledby="contact-title" className="contact-section section-spacing">
      <div className="site-container contact-layout">
        <div className="contact-intro" data-reveal>
          <p className="eyebrow" data-reveal-item>Contacto</p>
          <h2 id="contact-title" className="section-title mt-5" data-reveal-item>Consulta<br className="hidden sm:block" /> disponibilidad</h2>
          <p className="contact-copy mt-5" data-reveal-item>Conversemos sobre la habitación o el departamento que buscas en Huancayo.</p>
          <div className="mt-6" data-reveal-item>
            <a href={whatsappLink()} className="button button-dark inline-flex">
              <MessageCircle aria-hidden="true" size={17} /> Escribir por WhatsApp <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
          <address className="contact-details" data-reveal-item>
            <a href={contact.phoneHref}><Phone size={18} aria-hidden="true" /><span>{contact.phone}</span></a>
            <a href={contact.emailHref}><Mail size={18} aria-hidden="true" /><span>{contact.email}</span></a>
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer"><Share2 size={18} aria-hidden="true" /><span>Facebook</span><ArrowUpRight size={15} aria-hidden="true" /></a>
            <p><MapPin size={18} aria-hidden="true" /><span>{contact.address}<br /><small>Dirección de contacto</small></span></p>
          </address>
        </div>
        <section id="visitas" aria-labelledby="visits-title" className="visits" data-reveal>
          <h3 id="visits-title" className="visits-title" data-reveal-item>Visitas previa coordinación</h3>
          <p className="contact-copy mt-4" data-reveal-item>Las visitas a habitaciones y departamentos se realizan previa coordinación por llamada o WhatsApp.</p>
          <dl className="visit-hours" data-reveal-item>
            {contact.visitHours.map(({ day, intervals }) => (
              <div key={day}>
                <dt>{day}</dt>
                {intervals.map((interval) => <dd key={interval}>{interval}</dd>)}
              </div>
            ))}
          </dl>
          <div data-reveal-item><a href={whatsappLink("visit")} className="button button-visit inline-flex">Coordinar una visita <ArrowUpRight size={17} aria-hidden="true" /></a></div>
        </section>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Introduction />
        <Residences />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <SiteFooter navigation={navigation} />
      <a href={whatsappLink()} className="floating-whatsapp" aria-label="Abrir WhatsApp de Don Quisho Residencial" title="Abrir WhatsApp">
        <span className="floating-whatsapp-icon" aria-hidden="true">
          <MessageCircle size={25} />
          <Phone size={11} />
        </span>
      </a>
      <EditorialMotion />
    </>
  );
}
