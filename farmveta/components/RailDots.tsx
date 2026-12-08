"use client";

import { useEffect, useRef, useState } from "react";

/** Telefono karuselės indikatorius: rodo, kad galima braukti, ir kur esate. */
export default function RailDots({ target, count }: { target: string; count: number }) {
  const [active, setActive] = useState(0);
  const railRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const rail = document.getElementById(target);
    if (!rail) return;
    railRef.current = rail;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const items = Array.from(rail.children) as HTMLElement[];
        const left = rail.getBoundingClientRect().left;
        let best = 0;
        let bestDist = Infinity;
        items.forEach((el, i) => {
          const d = Math.abs(el.getBoundingClientRect().left - left - 16);
          if (d < bestDist) { bestDist = d; best = i; }
        });
        // Paskutinė kortelė gali nepasiekti kairio krašto – tada aktyvi paskutinė
        if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) best = items.length - 1;
        setActive(best);
      });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [target]);

  const go = (i: number) => {
    const rail = railRef.current;
    const el = rail?.children[i] as HTMLElement | undefined;
    if (rail && el) rail.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <div className="rail-nav" aria-hidden="true">
      <div className="rail-dots">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} type="button" tabIndex={-1} className={i === active ? "on" : ""} onClick={() => go(i)} />
        ))}
      </div>
      <span className="rail-count">
        {active + 1} / {count}
      </span>
    </div>
  );
}
