"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, FileDown, Mail, Minus, Plus } from "lucide-react";
import NashmiFigure from "./NashmiFigure";
import { WhatsAppIcon } from "./WhatsAppFloat";
import {
  BOOKED_DATES,
  CITIES,
  CONTACT,
  DEPOSIT_RATE,
  EXTRAS,
  LOOK_ORDER,
  LOOK_PRICES,
  MIN_NOTICE_DAYS,
  PLANS,
  THEMES,
  getPlan,
  type ExtraId,
  type LookTier,
  type PlanId,
  type ThemeId,
} from "@/lib/nashmi/config";
import { estimate, extraIncluded, fill, getCopy, lookIncluded, money, type Currency, type Line } from "@/lib/nashmi";
import { track } from "@/lib/nashmi/track";
import { localize, type Lang } from "@/lib/site";

const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function BookingPage({ lang }: { lang: Lang }) {
  const c = getCopy(lang);
  const b = c.book;

  const [plan, setPlan] = useState<PlanId>("showtime");
  const [look, setLook] = useState<LookTier>("branded");
  const [theme, setTheme] = useState<ThemeId>("suit");
  const [extras, setExtras] = useState<Partial<Record<ExtraId, number>>>({});
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [city, setCity] = useState("amman");
  const [venue, setVenue] = useState("");
  const [guests, setGuests] = useState("");
  const [type, setType] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [agree, setAgree] = useState(false);
  const [currency, setCurrency] = useState<Currency>("JOD");
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState("");
  const [minDate, setMinDate] = useState("");

  // Pre-select a plan from ?plan=… and set dates on the client only.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("plan") as PlanId | null;
    if (p && PLANS.some((x) => x.id === p)) {
      setPlan(p);
      setLook(getPlan(p).look);
    }
    const d = new Date();
    d.setDate(d.getDate() + MIN_NOTICE_DAYS);
    setMinDate(iso(d));
    setRef(`NSH-${iso(new Date()).replace(/-/g, "").slice(2)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function choosePlan(p: PlanId) {
    setPlan(p);
    setLook((cur) => (lookIncluded(p, cur) ? getPlan(p).look : cur));
  }

  const est = useMemo(() => estimate({ plan, look, extras, city }), [plan, look, extras, city]);
  const booked = date !== "" && BOOKED_DATES.includes(date);
  const tooSoon = date !== "" && minDate !== "" && date < minDate;
  const m = (n: number) => money(n, currency, lang);

  const lookName = (l: LookTier) => (l === "themed" ? `${c.looks.tiers.themed.name}: ${c.looks.themes[theme]}` : c.looks.tiers[l].name);
  const cityName = (id: string) => b.date.cities[id as keyof typeof b.date.cities] ?? id;

  function lineLabel(l: Line): string {
    const [kind, id] = l.key.split(":");
    if (kind === "plan") return `${c.experiences.plans[id as PlanId].name} · ${c.experiences.plans[id as PlanId].duration}`;
    if (kind === "look") return `${b.review.look}: ${lookName(id as LookTier)}`;
    if (kind === "extra") {
      const n = b.extras.items[id as ExtraId].name;
      return l.qty ? `${n} (${fill(b.extras.hours, { n: l.qty })})` : n;
    }
    return `${b.review.travel}: ${cityName(id)}`;
  }
  function lineAmount(l: Line): string {
    if (l.included) return c.common.included;
    if (l.amount === null) return c.common.quoted;
    return `${l.from ? `${c.common.from} ` : ""}${m(l.amount)}`;
  }

  function summaryText(): string {
    const rows = [
      `${b.message.greeting}`,
      `${b.message.ref}: ${ref}`,
      "",
      ...est.lines.map((l) => `• ${lineLabel(l)}: ${lineAmount(l)}`),
      `${b.review.total}: ${m(est.total)}${est.hasQuoted ? " +" : ""}`,
      "",
      `${b.date.date}: ${date || b.review.notSet}${time ? ` ${time}` : ""}`,
      `${b.date.city}: ${cityName(city)}${venue ? ` · ${venue}` : ""}`,
      type ? `${b.date.type}: ${type}` : "",
      guests ? `${b.date.guests}: ${guests}` : "",
      "",
      `${b.request.name}: ${name}${company ? ` (${company})` : ""}`,
      `${b.request.phone}: ${phone}`,
      email ? `${b.request.email}: ${email}` : "",
      notes ? `${b.request.notes} ${notes}` : "",
    ];
    return rows.filter((r, i, a) => r !== "" || (a[i - 1] ?? "") !== "").join("\n");
  }

  function valid() {
    const ok = name.trim() && phone.trim() && date && agree && !booked && !tooSoon;
    setError(!ok);
    return !!ok;
  }
  function sendWhatsApp() {
    if (!valid()) return;
    track("booking_request", { method: "whatsapp", plan, value: est.total, currency: "JOD" });
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(summaryText())}`, "_blank", "noopener");
    setSent(true);
  }
  function sendEmail() {
    if (!valid()) return;
    track("booking_request", { method: "email", plan, value: est.total, currency: "JOD" });
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${b.metaTitle} · ${ref}`)}&body=${encodeURIComponent(summaryText())}`;
    setSent(true);
  }
  function printQuote() {
    track("quote_pdf", { plan, value: est.total });
    window.print();
  }

  const toggleExtra = (id: ExtraId) => setExtras((e) => ({ ...e, [id]: e[id] ? 0 : 1 }));
  const setHours = (n: number) => setExtras((e) => ({ ...e, extraHour: Math.max(0, Math.min(4, n)) }));

  const input =
    "w-full rounded-xl border border-night-line bg-night px-4 py-3 text-sand placeholder:text-sand-dim/60 focus:border-crimson focus:outline-none";
  const label = "mb-1.5 block text-sm font-medium text-sand";

  const Summary = (
    <div className="rounded-3xl border border-night-line bg-night-card p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-sand">{b.review.title}</h2>
        <div className="flex items-center gap-1 rounded-full border border-night-line p-1 text-xs" role="group" aria-label={b.review.currency}>
          {(["JOD", "USD"] as Currency[]).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrency(cur)}
              aria-pressed={currency === cur}
              className={`rounded-full px-3 py-1 font-semibold ${currency === cur ? "bg-crimson text-white" : "text-sand-dim"}`}
            >
              {cur === "JOD" ? c.common.jod : c.common.usd}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-4 flex justify-center rounded-2xl bg-night py-3">
        <NashmiFigure look={look === "themed" ? theme : look} label={lookName(look)} className="h-44 w-auto" />
      </div>
      <ul className="space-y-2 text-sm">
        {est.lines.map((l) => (
          <li key={l.key} className="flex justify-between gap-4">
            <span className="text-sand-dim">{lineLabel(l)}</span>
            <bdi className={`shrink-0 ${l.included ? "text-cyan" : "text-sand"}`}>{lineAmount(l)}</bdi>
          </li>
        ))}
        <li className="flex justify-between gap-4 text-sand-dim">
          <span>{b.review.date}</span>
          <bdi className="text-sand">{date || b.review.notSet}</bdi>
        </li>
      </ul>
      <div className="mt-4 border-t border-night-line pt-4">
        <div className="flex items-baseline justify-between">
          <span className="font-semibold text-sand">{b.review.total}</span>
          <bdi className="font-display text-3xl font-bold text-sand">
            {m(est.total)}
            {est.hasQuoted ? "+" : ""}
          </bdi>
        </div>
        <div className="mt-1 flex justify-between text-sm text-sand-dim">
          <span>{b.review.deposit}</span>
          <bdi>{m(Math.round(est.total * DEPOSIT_RATE))}</bdi>
        </div>
        <p className="mt-3 text-xs text-sand-dim">{b.review.estimateNote}</p>
        {est.hasQuoted && <p className="mt-1 text-xs text-sand-dim">{b.review.quotedNote}</p>}
        {currency === "USD" && <p className="mt-1 text-xs text-sand-dim">{b.review.usdNote}</p>}
      </div>
    </div>
  );

  return (
    <>
      <div className="print:hidden mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 lg:px-8 lg:pb-20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-crimson-light">{b.eyebrow}</p>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-sand sm:text-6xl">{b.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-sand-dim">{b.body}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7 xl:col-span-8">
            {/* 1 · Experience */}
            <Step n={1} title={b.steps[0]}>
              <div className="grid gap-3 sm:grid-cols-2">
                {PLANS.map((p) => {
                  const t = c.experiences.plans[p.id];
                  const on = plan === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => choosePlan(p.id)}
                      aria-pressed={on}
                      className={`relative rounded-2xl border p-5 text-start transition-colors ${on ? "border-crimson bg-crimson/10" : "border-night-line bg-night-card hover:border-sand/30"}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-display text-lg font-bold text-sand">{t.name}</span>
                        {p.popular && <span className="rounded-full bg-crimson px-2 py-0.5 text-[11px] font-semibold text-white">{c.experiences.popular}</span>}
                      </div>
                      <p className="mt-1 text-sm text-cyan">{t.duration}</p>
                      <p className="mt-3 text-sand">
                        {p.from && <span className="me-1 text-xs text-sand-dim">{c.common.from}</span>}
                        <bdi className="font-display text-2xl font-bold">{m(p.price)}</bdi>
                      </p>
                      <p className="mt-2 text-xs text-sand-dim">{t.bestFor}</p>
                      {on && <Check size={18} className="absolute bottom-4 end-4 text-crimson-light" />}
                    </button>
                  );
                })}
              </div>
            </Step>

            {/* 2 · Date */}
            <Step n={2} title={b.steps[1]}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className={label}>{b.date.date}</label>
                  <input id="date" type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} className={`${input} [color-scheme:dark]`} />
                  {booked && <p className="mt-2 text-sm text-crimson-light">{b.date.booked}</p>}
                  {tooSoon && <p className="mt-2 text-sm text-crimson-light">{fill(b.date.notice, { days: MIN_NOTICE_DAYS })}</p>}
                </div>
                <div>
                  <label htmlFor="time" className={label}>{b.date.time}</label>
                  <input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className={`${input} [color-scheme:dark]`} />
                </div>
                <div>
                  <label htmlFor="city" className={label}>{b.date.city}</label>
                  <select id="city" value={city} onChange={(e) => setCity(e.target.value)} className={input}>
                    {CITIES.map((ct) => (
                      <option key={ct.id} value={ct.id}>
                        {cityName(ct.id)}
                        {ct.travel ? ` (+${m(ct.travel)})` : ""}
                      </option>
                    ))}
                  </select>
                  {city === "other" && <p className="mt-2 text-xs text-sand-dim">{b.date.outside}</p>}
                </div>
                <div>
                  <label htmlFor="type" className={label}>{b.date.type}</label>
                  <select id="type" value={type} onChange={(e) => setType(e.target.value)} className={input}>
                    <option value="">{b.date.choose}</option>
                    {b.date.types.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="venue" className={label}>{b.date.venue} <span className="text-sand-dim">({c.book.request.optional})</span></label>
                  <input id="venue" value={venue} onChange={(e) => setVenue(e.target.value)} placeholder={b.date.venuePh} className={input} />
                </div>
                <div>
                  <label htmlFor="guests" className={label}>{b.date.guests} <span className="text-sand-dim">({c.book.request.optional})</span></label>
                  <input id="guests" type="number" min={1} inputMode="numeric" value={guests} onChange={(e) => setGuests(e.target.value)} className={input} />
                </div>
              </div>
            </Step>

            {/* 3 · Look */}
            <Step n={3} title={b.steps[2]}>
              <p className="mb-4 text-sm text-sand-dim">
                {fill(b.look.includedNote, { plan: c.experiences.plans[plan].name, look: c.looks.tiers[getPlan(plan).look].name })}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {LOOK_ORDER.map((l) => {
                  const on = look === l;
                  const inc = lookIncluded(plan, l);
                  const lp = LOOK_PRICES[l];
                  return (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLook(l)}
                      aria-pressed={on}
                      className={`flex items-center gap-4 rounded-2xl border p-4 text-start transition-colors ${on ? "border-crimson bg-crimson/10" : "border-night-line bg-night-card hover:border-sand/30"}`}
                    >
                      <NashmiFigure look={l === "themed" ? theme : l} label={c.looks.tiers[l].name} animate={false} className="h-24 w-auto shrink-0" />
                      <span className="flex-1">
                        <span className="block font-semibold text-sand">{c.looks.tiers[l].name}</span>
                        <span className="mt-1 block text-xs text-sand-dim">{c.looks.tiers[l].body}</span>
                        <span className={`mt-2 block text-sm font-semibold ${inc ? "text-cyan" : "text-sand"}`}>
                          {inc ? c.common.included : `+${lp.from ? `${c.common.from} ` : ""}${m(lp.price)}`}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              {look === "themed" && (
                <div className="mt-5">
                  <p className={label}>{b.look.theme}</p>
                  <div className="flex flex-wrap gap-2">
                    {THEMES.map((th) => (
                      <button
                        key={th}
                        type="button"
                        onClick={() => setTheme(th)}
                        aria-pressed={theme === th}
                        className={`rounded-full border px-4 py-2 text-sm ${theme === th ? "border-crimson bg-crimson/15 text-sand" : "border-night-line text-sand-dim hover:text-sand"}`}
                      >
                        {c.looks.themes[th]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Step>

            {/* 4 · Extras */}
            <Step n={4} title={b.steps[3]}>
              <div className="grid gap-3">
                {EXTRAS.map((e) => {
                  const t = b.extras.items[e.id];
                  const inc = extraIncluded(plan, e.id);
                  const qty = extras[e.id] ?? 0;
                  if (e.perUnit) {
                    return (
                      <div key={e.id} className="flex items-center gap-4 rounded-2xl border border-night-line bg-night-card p-4">
                        <div className="flex-1">
                          <p className="font-semibold text-sand">{t.name}</p>
                          <p className="text-xs text-sand-dim">{t.body}</p>
                          <p className="mt-1 text-sm text-sand">
                            +{m(e.price)} {c.common.perHour}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => setHours(qty - 1)} aria-label="−" className="flex h-9 w-9 items-center justify-center rounded-full border border-night-line text-sand disabled:opacity-40" disabled={qty === 0}>
                            <Minus size={16} />
                          </button>
                          <bdi className="w-10 text-center font-semibold text-sand">{fill(b.extras.hours, { n: qty })}</bdi>
                          <button type="button" onClick={() => setHours(qty + 1)} aria-label="+" className="flex h-9 w-9 items-center justify-center rounded-full border border-night-line text-sand disabled:opacity-40" disabled={qty >= (e.max ?? 4)}>
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  }
                  const on = inc || qty > 0;
                  return (
                    <button
                      key={e.id}
                      type="button"
                      disabled={inc}
                      onClick={() => toggleExtra(e.id)}
                      aria-pressed={on}
                      className={`flex items-center gap-4 rounded-2xl border p-4 text-start transition-colors ${on ? "border-crimson/60 bg-crimson/10" : "border-night-line bg-night-card hover:border-sand/30"} disabled:cursor-default`}
                    >
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${on ? "border-crimson bg-crimson text-white" : "border-sand/30"}`}>
                        {on && <Check size={14} />}
                      </span>
                      <span className="flex-1">
                        <span className="block font-semibold text-sand">{t.name}</span>
                        <span className="block text-xs text-sand-dim">{t.body}</span>
                      </span>
                      <span className={`shrink-0 text-sm font-semibold ${inc ? "text-cyan" : "text-sand"}`}>{inc ? c.common.included : `+${m(e.price)}`}</span>
                    </button>
                  );
                })}
              </div>
            </Step>

            {/* 5 · Review (mobile shows it here; desktop has it in the sidebar too) */}
            <Step n={5} title={b.steps[4]}>
              <div className="lg:hidden">{Summary}</div>
              <p className="hidden text-sm text-sand-dim lg:block">{b.review.estimateNote}</p>
            </Step>

            {/* 6 · Request */}
            <Step n={6} title={b.steps[5]}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>{b.request.name}</label>
                  <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
                </div>
                <div>
                  <label htmlFor="company" className={label}>{b.request.company} <span className="text-sand-dim">({b.request.optional})</span></label>
                  <input id="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className={input} />
                </div>
                <div>
                  <label htmlFor="phone" className={label}>{b.request.phone}</label>
                  <input id="phone" type="tel" dir="ltr" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${input} rtl:text-right`} />
                </div>
                <div>
                  <label htmlFor="email" className={label}>{b.request.email} <span className="text-sand-dim">({b.request.optional})</span></label>
                  <input id="email" type="email" dir="ltr" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${input} rtl:text-right`} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className={label}>{b.request.notes} <span className="text-sand-dim">({b.request.optional})</span></label>
                  <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={b.request.notesPh} className={input} />
                </div>
              </div>
              <label className="mt-4 flex items-center gap-3 text-sm text-sand-dim">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="h-5 w-5 accent-[#b91c4a]" />
                <span>
                  {b.request.agree.split("{terms}")[0]}
                  <Link href={localize(lang, "/terms")} target="_blank" className="text-sand underline underline-offset-2">
                    {b.request.terms}
                  </Link>
                  {b.request.agree.split("{terms}")[1]}
                </span>
              </label>

              {error && <p className="mt-4 rounded-xl bg-crimson/15 p-3 text-sm text-crimson-light" role="alert">{b.request.required}</p>}
              {sent && <p className="mt-4 rounded-xl bg-cyan/10 p-3 text-sm text-cyan" role="status">{b.request.sent}</p>}

              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={sendWhatsApp} className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3.5 font-semibold text-white hover:bg-crimson-light">
                  <WhatsAppIcon className="h-5 w-5" /> {b.request.whatsapp}
                </button>
                <button type="button" onClick={sendEmail} className="inline-flex items-center gap-2 rounded-full border border-sand/25 px-6 py-3.5 font-semibold text-sand hover:border-sand/60">
                  <Mail size={18} /> {b.request.email_btn}
                </button>
                <button type="button" onClick={printQuote} className="inline-flex items-center gap-2 rounded-full border border-sand/25 px-6 py-3.5 font-semibold text-sand hover:border-sand/60">
                  <FileDown size={18} /> {b.request.pdf}
                </button>
              </div>
              <p className="mt-3 text-xs text-sand-dim">{b.request.nothingCharged}</p>
            </Step>
          </div>

          <aside className="hidden lg:col-span-5 lg:block xl:col-span-4">
            <div className="sticky top-24">{Summary}</div>
          </aside>
        </div>
      </div>

      {/* Mobile total bar */}
      <div className="print:hidden fixed inset-x-0 bottom-0 z-30 border-t border-night-line bg-night/95 px-4 py-3 pe-24 backdrop-blur lg:hidden">
        <a href="#step-5" className="flex items-baseline justify-between gap-3">
          <span className="text-xs text-sand-dim">{b.review.total}</span>
          <bdi className="font-display text-xl font-bold text-sand">
            {m(est.total)}
            {est.hasQuoted ? "+" : ""}
          </bdi>
        </a>
      </div>

      {/* Printable quote (used by "Download quote (PDF)") */}
      <div className="hidden print:block p-10 text-black">
        <div className="flex items-center justify-between border-b border-gray-300 pb-4">
          <div>
            <p className="text-2xl font-bold">NASHMI | نشمي</p>
            <p className="text-sm text-gray-600">{c.footer.poweredBy} · {c.footer.location}</p>
          </div>
          <div className="text-end text-sm">
            <p className="font-semibold">{b.message.ref} {ref}</p>
            <p>{iso(new Date())}</p>
          </div>
        </div>
        <table className="mt-6 w-full text-sm">
          <tbody>
            {est.lines.map((l) => (
              <tr key={l.key} className="border-b border-gray-200">
                <td className="py-2">{lineLabel(l)}</td>
                <td className="py-2 text-end">{lineAmount(l)}</td>
              </tr>
            ))}
            <tr>
              <td className="pt-4 font-bold">{b.review.total}</td>
              <td className="pt-4 text-end font-bold">{m(est.total)}{est.hasQuoted ? "+" : ""}</td>
            </tr>
            <tr>
              <td className="py-1">{b.review.deposit}</td>
              <td className="py-1 text-end">{m(Math.round(est.total * DEPOSIT_RATE))}</td>
            </tr>
          </tbody>
        </table>
        <div className="mt-6 grid grid-cols-2 gap-2 text-sm">
          <p>{b.date.date}: {date || b.review.notSet} {time}</p>
          <p>{b.date.city}: {cityName(city)} {venue && `· ${venue}`}</p>
          {type && <p>{b.date.type}: {type}</p>}
          {guests && <p>{b.date.guests}: {guests}</p>}
          {name && <p>{b.request.name}: {name} {company && `(${company})`}</p>}
        </div>
        <p className="mt-8 text-xs text-gray-600">{b.review.estimateNote} {est.hasQuoted ? b.review.quotedNote : ""}</p>
        <p className="mt-1 text-xs text-gray-600">{CONTACT.email} · {CONTACT.whatsappDisplay} · nashmi.bot</p>
      </div>
    </>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={`step-${n}`} className="scroll-mt-24">
      <h2 className="mb-5 flex items-center gap-3 font-display text-2xl font-bold text-sand">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-crimson text-base text-white">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
