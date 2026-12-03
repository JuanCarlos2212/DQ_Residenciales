import { ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import { contact, whatsappLink } from "@/lib/contact";

const year = new Date().getFullYear();

export function SiteFooter({ navigation }: { navigation: ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <footer id="pie" className="site-footer">
      <div className="site-container footer-shell">
        <div className="footer-intro">
          <a href="#inicio" className="footer-brand" aria-label="Don Quisho Residencial, inicio" data-reveal data-reveal-soft>
            <Image src="/branding/Logo_Blanco.png" alt="" width={1316} height={1598} sizes="96px" />
          </a>
          <div className="footer-message">
            <h2 className="footer-title" data-reveal>
              <span data-reveal-item data-reveal-line>Tu próximo espacio</span>{" "}
              <span data-reveal-item data-reveal-line>comienza aquí.</span>
            </h2>
            <p className="section-copy" data-reveal data-reveal-soft data-reveal-delay="0.3">Habitaciones amobladas y departamentos en Huancayo, Perú.</p>
          </div>
          <div className="footer-action" data-reveal data-reveal-soft>
            <a href={whatsappLink()} className="button button-primary inline-flex">
              <MessageCircle aria-hidden="true" size={17} /> Escríbenos por WhatsApp <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>

        <div className="footer-columns" data-reveal>
          <nav aria-labelledby="footer-navigation" data-reveal-item>
            <h3 id="footer-navigation" className="eyebrow">Explora</h3>
            <ul className="footer-links">
              {navigation.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
              <li><a href="#contacto">Contacto y visitas</a></li>
            </ul>
          </nav>

          <section aria-labelledby="footer-contact" data-reveal-item>
            <h3 id="footer-contact" className="eyebrow">Contacto</h3>
            <address>
              <ul className="footer-links">
                <li><a href={contact.phoneHref}>{contact.phone}</a></li>
                <li><a href={contact.emailHref}>{contact.email}</a></li>
                <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={15} aria-hidden="true" /></a></li>
                <li className="footer-address">{contact.address}</li>
              </ul>
            </address>
          </section>

          <section aria-labelledby="footer-visits" data-reveal-item>
            <h3 id="footer-visits" className="eyebrow">Horario de visitas</h3>
            <dl className="footer-hours">
              {contact.visitHours.map(({ day, intervals }) => (
                <div key={day}>
                  <dt>{day}</dt>
                  {intervals.map((interval) => <dd key={interval}>{interval}</dd>)}
                </div>
              ))}
            </dl>
            <a href={whatsappLink("visit")} className="footer-coordination">Solo previa coordinación <ArrowUpRight size={15} aria-hidden="true" /></a>
          </section>
        </div>

        <div className="footer-wordmark" aria-hidden="true">Don Quisho</div>

        <div className="footer-bottom">
          <p>© {year} Don Quisho Residencial</p>
          <a href="#inicio" className="text-link">Volver arriba <ArrowUp aria-hidden="true" size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
