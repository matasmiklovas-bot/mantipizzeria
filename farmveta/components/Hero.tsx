import Image from "next/image";
import { images, services, site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero">
      <Image
        className="hero-bg"
        src={images.hero}
        alt=""
        fill
        priority
        quality={60}
        sizes="100vw"
      />
      <div className="wrap hero-inner">
        <div className="hero-text">
          <p className="hero-kicker">Stogų dengimas · Gargždai</p>
          <h1>Stogai, kurie atlaiko pajūrio orus</h1>
          <p className="hero-lead">
            Dengiame naujus stogus, keičiame senas dangas, skardiname ir montuojame latakus. Gargždai, Klaipėda ir visa Vakarų Lietuva.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg btn-call" href={site.phoneHref}>
              <PhoneIcon />
              {site.phone}
            </a>
          </div>
          <ul className="hero-trust" aria-label="Privalumai">
            <li>Aiški sąmata su terminais</li>
            <li>Garantija darbams</li>
            <li>Visa Vakarų Lietuva</li>
          </ul>
        </div>
        <div className="hero-cards">
          <nav className="hcard hcard-dark" aria-label="Paslaugos">
            <h2>Paslaugos</h2>
            <ul className="arrow-list">
              {services.map((s) => (
                <li key={s.title}>
                  <a href="#paslaugos">{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hcard hcard-accent">
            <h2>Susisiekite</h2>
            <ul className="arrow-list">
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.mapsLink} target="_blank" rel="noopener noreferrer">
                  {site.address.street}, {site.address.city}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
