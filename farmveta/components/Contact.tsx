import { site } from "@/lib/site";
import ContactForm from "./ContactForm";
import { ClockIcon, MailIcon, MobileIcon, PinIcon } from "./Icons";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="kontaktai" className="section">
      <div className="wrap">
        <Reveal as="header" className="section-head split">
          <h2>Kontaktai</h2>
          <p>Skambinkite darbo dienomis, {site.hours} – aptarsime jūsų stogą telefonu.</p>
        </Reveal>
        <div className="contact-layout">
          <Reveal className="cinfo cut">
            <ul className="cinfo-list">
              <li>
                <a href={site.phoneHref}>
                  <span className="ci-icon" aria-hidden="true">
                    <MobileIcon />
                  </span>
                  <span>
                    <small>Telefonas</small>
                    <strong>{site.phone}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <span className="ci-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <span>
                    <small>El. paštas</small>
                    <strong>{site.email}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.mapsLink} target="_blank" rel="noopener noreferrer">
                  <span className="ci-icon" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <span>
                    <small>Adresas</small>
                    <strong>
                      {site.address.street}, {site.address.city}
                    </strong>
                  </span>
                </a>
              </li>
              <li>
                <div>
                  <span className="ci-icon" aria-hidden="true">
                    <ClockIcon />
                  </span>
                  <span>
                    <small>Darbo laikas</small>
                    <strong>{site.hours}</strong>
                  </span>
                </div>
              </li>
            </ul>
            <div className="cmap">
              <iframe
                title={`Žemėlapis: ${site.address.street}, ${site.address.city}`}
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
