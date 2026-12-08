"use client";

import { useState } from "react";
import { services, site } from "@/lib/site";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);

    // Be Formspree – atidaroma el. pašto programa su paruoštu laišku
    if (!FORMSPREE_ID) {
      const body = [
        `Vardas: ${data.get("vardas")}`,
        `Kontaktai: ${data.get("kontaktas")}`,
        `Paslauga: ${data.get("paslauga")}`,
        `Objekto vieta: ${data.get("vieta")}`,
        "",
        `${data.get("zinute")}`,
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Užklausa: ${data.get("paslauga")}`
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form cform cut h-full" id="uzklausa" onSubmit={onSubmit} noValidate>
      <div className="cform-head">
        <h3>Užklausa</h3>
        <p>Aprašykite stogą ir darbus – pateiksime kainą ir terminus.</p>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Vardas *</span>
          <input name="vardas" type="text" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Telefonas arba el. paštas *</span>
          <input name="kontaktas" type="text" autoComplete="tel" required />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Paslauga</span>
          <select name="paslauga" defaultValue={services[0].title}>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Kita</option>
          </select>
        </label>
        <label className="field">
          <span>Objekto vieta</span>
          <input name="vieta" type="text" placeholder="Miestas, adresas" />
        </label>
      </div>
      <label className="field">
        <span>Žinutė *</span>
        <textarea name="zinute" rows={5} required placeholder="Stogo plotas, danga, kokių darbų reikia" />
      </label>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="form-foot">
        <button className="btn btn-primary btn-submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Siunčiama…" : "Siųsti užklausą"}
        </button>
        <small role="status" aria-live="polite">
          {status === "sent" && <span className="form-ok">Ačiū! Susisieksime artimiausiu metu.</span>}
          {status === "error" && <span className="form-err">Nepavyko išsiųsti – skambinkite {site.phone}.</span>}
          {(status === "idle" || status === "sending") &&
            (FORMSPREE_ID ? "Atsakysime darbo dienomis." : "Atsidarys jūsų el. pašto programa su paruoštu laišku.")}
        </small>
      </div>
    </form>
  );
}
