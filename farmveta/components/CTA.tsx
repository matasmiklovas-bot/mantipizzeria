import { site } from "@/lib/site";

export default function CTA() {
  return (
    <section className="cta" aria-label="Užklausa">
      <div className="wrap cta-inner">
        <p className="cta-title">Atsiųskite projekto aprašymą – pateiksime kainą ir terminus.</p>
        <div className="actions">
          <a className="btn btn-dark" href="#uzklausa">
            Pateikti užklausą
          </a>
          <a className="btn btn-outline-dark" href={site.phoneHref}>
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
