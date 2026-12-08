"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

/**
 * Telefone: du svarbiausi veiksmai, kai hero mygtukai jau nebematomi.
 * Paslepiama virš užklausos formos ir poraštės – ten ji tik uždengtų turinį.
 */
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero-actions");
    const blockers = Array.from(document.querySelectorAll("#uzklausa, .site-footer"));
    let pastHero = !hero;
    const covered = new Set<Element>();
    const update = () => setShow(pastHero && covered.size === 0);

    const heroIo = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    const blockIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? covered.add(e.target) : covered.delete(e.target)));
      update();
    });
    if (hero) heroIo.observe(hero);
    blockers.forEach((b) => blockIo.observe(b));
    update();
    return () => {
      heroIo.disconnect();
      blockIo.disconnect();
    };
  }, []);
  return (
    <div className={`mbar${show ? " show" : ""}`} role="region" aria-label="Greiti veiksmai" aria-hidden={!show}>
      <a className="btn btn-dark" href={site.phoneHref} tabIndex={show ? 0 : -1}>
        <PhoneIcon />
        Skambinti
      </a>
      <a className="btn btn-primary" href="#uzklausa" tabIndex={show ? 0 : -1}>
        Gauti pasiūlymą
      </a>
    </div>
  );
}
