"use client";

import { m } from "framer-motion";
import { steps } from "@/lib/site";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="kaip-dirbame" className="section">
      <div className="wrap">
        <Reveal as="header" className="section-head split">
          <h2>Kaip dirbame</h2>
          <p>Aiškus procesas nuo pirmo skambučio iki garantijos – žinote kainą, terminus ir kas vyksta objekte.</p>
        </Reveal>
        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08}>
              {/* Oranžinė linija „nubrėžiama“ etapas po etapo */}
              <m.span
                className="step-bar"
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.08 + 0.25 }}
              />
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
