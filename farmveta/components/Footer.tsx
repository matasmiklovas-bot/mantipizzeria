import { nav, services, site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo size="lg" />
          <p>Stogų dengimas, renovacija, skardinimo darbai ir lietaus nuvedimo sistemos. Gargždai, Vakarų Lietuva.</p>
        </div>
        <div className="footer-services">
          <h3>Paslaugos</h3>
          <ul>
            {services.map((s) => (
              <li key={s.title}>
                <a href="#paslaugos">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-company">
          <h3>Įmonė</h3>
          <ul>
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-contacts">
          <h3>Kontaktai</h3>
          <ul>
            <li>
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              {site.address.street}, {site.address.city}
            </li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <nav className="footer-areas" aria-label="Aptarnaujami miestai">
          <b>Aptarnaujame:</b>
          {site.cities.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </nav>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}
            {/^0+$/.test(site.companyCode) ? null : <> · Įm. kodas {site.companyCode}</>}
          </span>
          <a href="#">↑ Į viršų</a>
        </div>
      </div>
    </footer>
  );
}
