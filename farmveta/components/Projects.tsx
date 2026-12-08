import Image from "next/image";
import { projects, site } from "@/lib/site";
import Reveal from "./Reveal";
import RailDots from "./RailDots";

export default function Projects() {
  return (
    <section id="projektai" className="section section-alt">
      <div className="wrap">
        <Reveal as="header" className="section-head split">
          <h2>Projektai</h2>
          <div>
            <p>Dalis mūsų atliktų stogų Gargžduose, Klaipėdoje ir kituose Vakarų Lietuvos miestuose.</p>
            <a className="more" href={site.phoneHref}>
              Skambinti {site.phone}
            </a>
          </div>
        </Reveal>
        <div className="projects" id="projektu-juosta">
          {projects.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.08}>
              <article className="project">
                <div className="project-media">
                  <Image
                    src={p.src}
                    alt={`${p.title}, ${p.location}`}
                    fill
                    quality={70}
                    sizes="(min-width: 1184px) 373px, (min-width: 1000px) 31vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p className="project-meta">{p.meta}</p>
                  <p className="project-text">{p.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <RailDots target="projektu-juosta" count={projects.length} />
      </div>
    </section>
  );
}
