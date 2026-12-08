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
          <p className="hero-kicker">UAB „Farmveta“ · Gargždai</p>
          <h1>Stogų dengimas, kuriuo galite pasitikėti</h1>
          <p className="hero-lead">
            Stogų dengimas, renovacija, skardinimo darbai ir lietaus nuvedimo sistemos visoje Vakarų Lietuvoje.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="#uzklausa">
              Nemokama apžiūra ir sąmata
            </a>
            <a className="btn btn-glass btn-lg" href={site.phoneHref}>
              <PhoneIcon />
              {site.phone}
            </a>
          </div>
          <ul className="hero-trust" aria-label="Privalumai">
            <li>Nemokama apžiūra</li>
            <li>Aiški sąmata su terminais</li>
            <li>Garantija darbams</li>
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
            <h2>Užklausa</h2>
            <ul className="arrow-list">
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href="#uzklausa">Užklausos forma</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
