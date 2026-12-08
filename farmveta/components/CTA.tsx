import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

export default function CTA() {
  return (
    <section className="cta" aria-label="Užklausa">
      <div className="wrap cta-inner">
        <p className="cta-title">Reikia stogo? Paskambinkite – pasakysime kainą ir terminus.</p>
        <div className="actions">
          <a className="btn btn-dark btn-lg" href={site.phoneHref}>
            <PhoneIcon />
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
