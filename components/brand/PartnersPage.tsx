"use client";

import { useState } from "react";
import { Check, Instagram, Mail } from "lucide-react";
import NashmiFigure from "./NashmiFigure";
import { WhatsAppIcon } from "./WhatsAppFloat";
import { CONTACT } from "@/lib/nashmi/config";
import { getCopy } from "@/lib/nashmi";
import { track } from "@/lib/nashmi/track";
import type { Lang } from "@/lib/site";

export default function PartnersPage({ lang }: { lang: Lang }) {
  const c = getCopy(lang);
  const p = c.partners;
  const [interest, setInterest] = useState<string>(p.form.options[0]);
  const blocks = [
    { id: "ambassador", d: p.ambassador, look: "branded" as const },
    { id: "media", d: p.media, look: "custom" as const },
    { id: "agencies", d: p.agencies, look: "suit" as const },
  ];
  const msg = `${lang === "ar" ? "مرحبا فريق نشمي." : "Hello Nashmi team."} ${p.form.interest}: ${interest}`;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-crimson-light">{p.eyebrow}</p>
      <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-sand sm:text-6xl">{p.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-sand-dim">{p.body}</p>

      <div className="mt-14 space-y-8">
        {blocks.map(({ id, d, look }, i) => (
          <section
            key={id}
            id={id}
            className={`scroll-mt-24 grid items-center gap-8 rounded-[2rem] border p-8 sm:p-10 lg:grid-cols-12 ${i === 0 ? "border-crimson/50 bg-gradient-to-br from-crimson/15 via-night-card to-night" : "border-night-line bg-night-card"}`}
          >
            <div className="lg:col-span-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-crimson-light">{d.eyebrow}</p>
              <h2 className="font-display text-3xl font-bold text-sand">{d.title}</h2>
              <p className="mt-3 leading-relaxed text-sand-dim">{d.body}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {d.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-sm text-sand">
                    <Check size={16} className="mt-0.5 shrink-0 text-crimson-light" /> {pt}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-semibold text-cyan">{d.price}</p>
            </div>
            <div className="hidden justify-center lg:col-span-4 lg:flex">
              <NashmiFigure look={look} label={d.title} animate={i === 0} className="h-64 w-auto" />
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-night-line bg-night-card p-8">
          <h2 className="font-display text-2xl font-bold text-sand">{p.form.title}</h2>
          <p className="mt-2 text-sand-dim">{p.form.body}</p>
          <fieldset className="mt-5">
            <legend className="mb-2 text-sm font-medium text-sand">{p.form.interest}</legend>
            <div className="flex flex-wrap gap-2">
              {p.form.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setInterest(o)}
                  aria-pressed={interest === o}
                  className={`rounded-full border px-4 py-2 text-sm ${interest === o ? "border-crimson bg-crimson/15 text-sand" : "border-night-line text-sand-dim hover:text-sand"}`}
                >
                  {o}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("partner_enquiry", { method: "whatsapp", interest })}
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 font-semibold text-white hover:bg-crimson-light"
            >
              <WhatsAppIcon className="h-5 w-5" /> {p.form.whatsapp}
            </a>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Nashmi · ${interest}`)}`}
              onClick={() => track("partner_enquiry", { method: "email", interest })}
              className="inline-flex items-center gap-2 rounded-full border border-sand/25 px-6 py-3 font-semibold text-sand hover:border-sand/60"
            >
              <Mail size={18} /> {p.form.email}
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-[2rem] border border-night-line p-8">
          <h2 className="font-display text-2xl font-bold text-sand">{p.fans.title}</h2>
          <p className="mt-2 text-sand-dim">{p.fans.body}</p>
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-sand/25 px-6 py-3 font-semibold text-sand hover:border-sand/60"
          >
            <Instagram size={18} /> {c.watch.follow}
          </a>
        </div>
      </section>
    </div>
  );
}
