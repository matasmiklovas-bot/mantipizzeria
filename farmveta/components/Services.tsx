import { services, site } from "@/lib/site";
import { ServiceGlyph } from "./Icons";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="paslaugos" className="section">
      <div className="wrap">
        <Reveal as="header" className="section-head split">
          <h2>Paslaugos</h2>
          <p>Dengiame naujus stogus, atnaujiname senus, atliekame skardinimo darbus ir montuojame lietaus nuvedimo sistemas.</p>
        </Reveal>
        <div className="svc-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} className="svc-item" delay={i * 0.08}>
              <a className="svc-card cut" href={site.phoneHref}>
                <div className="service-top" aria-hidden="true">
                  <span className="icon">
                    <ServiceGlyph name={s.icon} />
                  </span>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{s.title}</h3>
                <p className="svc-long">{s.text}</p>
                <p className="svc-short">{s.short}</p>
                <span className="more">Skambinti</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
