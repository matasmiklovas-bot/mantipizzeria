"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

/** Telefone: du svarbiausi veiksmai, kai hero mygtukai jau nebematomi. */
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero-actions");
    if (!hero) return setShow(true);
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(hero);
    return () => io.disconnect();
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
