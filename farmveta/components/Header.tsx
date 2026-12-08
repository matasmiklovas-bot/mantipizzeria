"use client";

import { useEffect, useState } from "react";
import { nav, services, site } from "@/lib/site";
import Logo from "./Logo";
import { CaretIcon, PhoneIcon, ServiceGlyph } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 980px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);
  const [first, ...rest] = nav;

  return (
    <header className={`site-header${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="header-bar">
        <a href="#" className="brand" aria-label="Farmveta stogų dengimas – į pradžią" onClick={close}>
          <Logo />
        </a>

        <nav className="nav" aria-label="Pagrindinė navigacija">
          <div className="nav-item">
            <a href={first.href}>
              {first.label}
              <CaretIcon />
            </a>
            <div className="sub">
              <div className="sub-panel">
                <div className="sub-grid">
                  {services.map((s) => (
                    <a key={s.title} className="sub-link" href="#paslaugos">
                      <span className="sub-ico">
                        <ServiceGlyph name={s.icon} />
                      </span>
                      <span className="sub-txt">
                        <b>{s.title}</b>
                        <small>{s.short}</small>
                      </span>
                    </a>
                  ))}
                </div>
                <div className="sub-foot">
                  <a href="#kaip-dirbame">Kaip dirbame</a>
                  <a className="more" href="#paslaugos">
                    Visos paslaugos
                  </a>
                </div>
              </div>
            </div>
          </div>
          {rest.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-primary btn-sm" href={site.phoneHref} aria-label={`Skambinti ${site.phone}`}>
          <PhoneIcon />
          <span>{site.phone}</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mnav"
          aria-label={open ? "Uždaryti meniu" : "Meniu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav className="mnav" id="mnav" aria-label="Mobilioji navigacija" hidden={!open}>
        <a href={first.href} className="has-sub" onClick={close}>
          {first.label}
        </a>
        <div className="mnav-sub">
          {services.map((s) => (
            <a key={s.title} href="#paslaugos" onClick={close}>
              {s.title}
            </a>
          ))}
        </div>
        {rest.map((item) => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
        <a className="mnav-phone" href={site.phoneHref} onClick={close}>
          {site.phone}
        </a>
      </nav>
    </header>
  );
}
