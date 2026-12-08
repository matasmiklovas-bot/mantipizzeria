import Image from "next/image";
import { images, site } from "@/lib/site";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

/** „Apie įmonę“ su skaičiais (count-up) ir laiptuota nuotrauka. */
export default function Stats() {
  return (
    <section id="apie" className="about2">
      <Reveal className="about2-text">
        <h2>Apie įmonę</h2>
        <p>
          UAB „Farmveta“ – stogų dengimo įmonė iš Gargždų. Dirbame Klaipėdoje, Kretingoje, Palangoje, Plungėje ir aplinkiniuose rajonuose.
        </p>
        <p>Visus stogo darbus atliekame patys: nuo konstrukcijų ir dangos iki skardinimo bei latakų. Vienas rangovas – viena atsakomybė.</p>
        <dl className="about-nums">
          <div>
            <dt>Darbuotojai</dt>
            <dd>
              <CountUp prefix="51–" from={51} to={100} />
            </dd>
          </div>
          <div>
            <dt>Metų patirtis</dt>
            <dd>
              <CountUp to={site.experienceYears} suffix="+" />
            </dd>
          </div>
          <div>
            <dt>Miestai regione</dt>
            <dd>
              <CountUp to={site.cities.length} />
            </dd>
          </div>
        </dl>
        <a className="more" href="#kontaktai">
          Susisiekti
        </a>
      </Reveal>
      <figure className="about2-media">
        <Image
          src={images.about}
          alt="Stogdengys dirba ant šlaitinio stogo"
          fill
          quality={70}
          sizes="(min-width: 900px) 50vw, 100vw"
        />
      </figure>
    </section>
  );
}
