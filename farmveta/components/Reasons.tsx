import { reasons } from "@/lib/site";
import Reveal from "./Reveal";

/** Tamsus akcentas tarp šviesių sekcijų: kodėl Farmveta. */
export default function Reasons() {
  return (
    <section className="reasons" aria-labelledby="kodel">
      <div className="wrap">
        <Reveal as="header" className="reasons-head">
          <h2 id="kodel">Kodėl renkasi Farmvetą</h2>
        </Reveal>
        <ol className="reasons-grid">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.08}>
              <span className="reason-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
