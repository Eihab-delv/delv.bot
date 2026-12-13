import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Check,
  Clapperboard,
  GraduationCap,
  Hand,
  HeartPulse,
  Instagram,
  LayoutGrid,
  MessageCircle,
  Mic,
  Music,
  PartyPopper,
  Rocket,
  Sparkles,
  Store,
} from "lucide-react";
import NashmiFigure from "./NashmiFigure";
import TrackedLink from "./TrackedLink";
import { Button, Heading, Section } from "./ui";
import { WhatsAppIcon } from "./WhatsAppFloat";
import { CONTACT, LOOK_ORDER, MEDIA, PLANS, TESTIMONIALS, THEMES } from "@/lib/nashmi/config";
import { fill, getCopy, money } from "@/lib/nashmi";
import { BASE, localize, type Lang } from "@/lib/site";

const TRAIT_ICONS = { talks: MessageCircle, moves: Hand, plays: Music, knows: Brain } as const;
const USE_ICONS = {
  conference: Mic,
  opening: Store,
  launch: Rocket,
  university: GraduationCap,
  health: HeartPulse,
  wedding: PartyPopper,
  content: Clapperboard,
  exhibition: LayoutGrid,
} as const;

export default function HomePage({ lang }: { lang: Lang }) {
  const c = getCopy(lang);
  const L = (h: string) => localize(lang, h);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative -mt-16 flex min-h-[100svh] items-center overflow-hidden pt-16">
        <div className="absolute inset-0 -z-10">
          {MEDIA.heroVideo ? (
            <video
              className="h-full w-full object-cover opacity-60"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={MEDIA.heroPoster ? `${BASE}${MEDIA.heroPoster}` : undefined}
            >
              <source src={`${BASE}${MEDIA.heroVideo}`} type="video/mp4" />
            </video>
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_70%_35%,rgba(185,28,74,0.28),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(95,212,230,0.10),transparent_50%)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/30 to-night" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p dir="ltr" className="mb-5 inline-block text-sm font-semibold tracking-[0.3em] text-crimson-light">
              {c.hero.eyebrow}
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.02] text-sand sm:text-7xl">{c.hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand-dim sm:text-xl">{c.hero.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <TrackedLink
                href={L("/book")}
                from="hero"
                className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-base font-semibold text-white hover:bg-crimson-light transition-colors"
              >
                {c.hero.primary} <ArrowRight size={18} className="rtl:rotate-180" />
              </TrackedLink>
              <Button href="#watch" variant="ghost" className="px-7 py-3.5 text-base">
                {c.hero.secondary}
              </Button>
            </div>
            <p className="mt-7 text-sm text-sand-dim">{c.hero.tags}</p>
          </div>
          {!MEDIA.heroVideo && (
            <div className="relative lg:col-span-5">
              <figure className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-sand/10 shadow-2xl shadow-crimson/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${BASE}${MEDIA.heroPhoto.src}`} alt={c.hero.title} className="aspect-[9/10] w-full object-cover" fetchPriority="high" />
                <figcaption className="absolute bottom-4 start-4 rounded-full bg-night/80 px-3 py-1 text-xs font-semibold text-sand backdrop-blur">
                  {MEDIA.heroPhoto.caption[lang]}
                </figcaption>
              </figure>
            </div>
          )}
        </div>
      </section>

      {/* ── Seen at ──────────────────────────────────────────────────────── */}
      <section className="border-y border-night-line bg-night-soft/60 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.22em] text-sand-dim">{c.seenAt.label}</p>
          <ul className="grid gap-6 sm:grid-cols-3">
            {c.seenAt.items.map((s) => (
              <li key={s.name} className="text-center">
                <p className="font-display text-2xl font-bold text-sand">{s.name}</p>
                <p className="mt-1 text-sm text-sand-dim">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Meet Nashmi ─────────────────────────────────────────────────── */}
      <Section id="meet">
        <Heading eyebrow={c.meet.eyebrow} title={c.meet.title} body={c.meet.body} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.meet.traits.map((t) => {
            const Icon = TRAIT_ICONS[t.key as keyof typeof TRAIT_ICONS];
            return (
              <div key={t.key} className="rounded-3xl border border-night-line bg-night-card p-6">
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-crimson/15 text-crimson-light">
                  <Icon size={22} />
                </span>
                <h3 className="font-display text-xl font-semibold text-sand">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand-dim">{t.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-crimson-light">{c.roles.eyebrow}</p>
          <h3 className="mb-6 font-display text-2xl font-bold text-sand sm:text-3xl">{c.roles.title}</h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.roles.items.map((r) => (
              <li key={r.title} className="rounded-2xl border border-night-line p-5">
                <p className="font-semibold text-sand">{r.title}</p>
                <p className="mt-1 text-sm text-sand-dim">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Use cases ────────────────────────────────────────────────────── */}
      <Section className="bg-night-soft/50">
        <Heading eyebrow={c.useCases.eyebrow} title={c.useCases.title} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.useCases.items.map((u) => {
            const Icon = USE_ICONS[u.key as keyof typeof USE_ICONS];
            return (
              <div key={u.key} className="rounded-3xl border border-night-line bg-night p-6">
                <Icon size={22} className="text-cyan" />
                <h3 className="mt-4 font-semibold text-sand">{u.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand-dim">{u.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── Experiences (pricing) ───────────────────────────────────────── */}
      <Section id="experiences">
        <Heading eyebrow={c.experiences.eyebrow} title={c.experiences.title} body={c.experiences.body} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p, i) => {
            const t = c.experiences.plans[p.id];
            const prev = i > 0 ? c.experiences.plans[PLANS[i - 1].id].name : null;
            return (
              <article
                key={p.id}
                className={`relative flex flex-col rounded-3xl border p-6 ${p.popular ? "border-crimson bg-crimson/[0.07]" : "border-night-line bg-night-card"}`}
              >
                {p.popular && (
                  <span className="absolute -top-3 start-6 rounded-full bg-crimson px-3 py-1 text-xs font-semibold text-white">{c.experiences.popular}</span>
                )}
                <h3 className="font-display text-2xl font-bold text-sand">{t.name}</h3>
                <p className="mt-1 text-sm text-cyan">{t.duration}</p>
                <p className="mt-5">
                  {p.from && <span className="me-1 text-sm text-sand-dim">{c.common.from}</span>}
                  <bdi className="font-display text-4xl font-bold text-sand">{money(p.price, "JOD", lang)}</bdi>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-sand-dim">{t.pitch}</p>
                {prev && <p className="mt-5 text-xs font-semibold text-sand">{fill(c.experiences.everything, { plan: prev })}</p>}
                <ul className={`${prev ? "mt-2" : "mt-5"} flex-1 space-y-2`}>
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-sand-dim">
                      <Check size={16} className="mt-0.5 shrink-0 text-crimson-light" /> {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-sand-dim">
                  <span className="font-semibold text-sand">{c.experiences.bestFor}: </span>
                  {t.bestFor}
                </p>
                <TrackedLink
                  href={`${L("/book")}?plan=${p.id}`}
                  from={`plan-${p.id}`}
                  className={`mt-6 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors ${p.popular ? "bg-crimson text-white hover:bg-crimson-light" : "border border-sand/25 text-sand hover:border-sand/60"}`}
                >
                  {fill(c.experiences.book, { plan: t.name })}
                </TrackedLink>
              </article>
            );
          })}
        </div>
      </Section>

      {/* ── Dress Nashmi ─────────────────────────────────────────────────── */}
      <Section id="looks" className="bg-night-soft/50">
        <Heading eyebrow={c.looks.eyebrow} title={c.looks.title} body={c.looks.body} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LOOK_ORDER.map((l) => (
            <div key={l} className="overflow-hidden rounded-3xl border border-night-line bg-night">
              {MEDIA.lookPhotos[l] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`${BASE}${MEDIA.lookPhotos[l]}`} alt={c.looks.tiers[l].name} loading="lazy" className="h-64 w-full object-cover object-[center_40%]" />
              ) : (
                <div className="flex h-64 items-end justify-center bg-gradient-to-b from-night-card to-night pt-4">
                  <NashmiFigure look={l} label={c.looks.tiers[l].name} animate={false} className="h-60 w-auto" />
                </div>
              )}
              <div className="p-5">
                <h3 className="font-semibold text-sand">{c.looks.tiers[l].name}</h3>
                <p className="mt-1 text-sm text-sand-dim">{c.looks.tiers[l].body}</p>
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {THEMES.map((th) => (
            <li key={th} className="rounded-2xl border border-night-line bg-night p-3 text-center">
              <NashmiFigure look={th} label={c.looks.themes[th]} animate={false} className="mx-auto h-28 w-auto" />
              <p className="mt-2 text-xs text-sand-dim">{c.looks.themes[th]}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={`${L("/book")}#step-3`}>{c.looks.cta}</Button>
        </div>
      </Section>

      {/* ── Knowledge Pack ───────────────────────────────────────────────── */}
      <Section>
        <div className="grid items-center gap-10 rounded-[2rem] border border-crimson/40 bg-gradient-to-br from-crimson/15 via-night-card to-night p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-crimson-light">{c.knowledge.eyebrow}</p>
            <h2 className="font-display text-3xl font-bold text-sand sm:text-4xl">{c.knowledge.title}</h2>
            <p className="mt-4 leading-relaxed text-sand-dim">{c.knowledge.body}</p>
            <div className="mt-7">
              <Button href={`${L("/book")}?plan=headliner#step-4`}>{c.knowledge.cta}</Button>
            </div>
          </div>
          <ul className="space-y-3">
            {c.knowledge.points.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-night/60 p-4 text-sand">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-cyan" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Watch him in action ──────────────────────────────────────────── */}
      <Section id="watch" className="bg-night-soft/50">
        <Heading eyebrow={c.watch.eyebrow} title={c.watch.title} body={c.watch.body} />
        {MEDIA.gallery.length > 0 && (
          <ul className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {MEDIA.gallery.map((g) => (
              <li key={g.src} className="group relative overflow-hidden rounded-3xl border border-night-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${BASE}${g.src}`} alt={g[lang]} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-4 pt-10 text-sm font-medium text-sand">{g[lang]}</p>
              </li>
            ))}
          </ul>
        )}
        {MEDIA.instagramPosts.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MEDIA.instagramPosts.map((u) => (
              <iframe
                key={u}
                src={`${u.replace(/\/?$/, "/")}embed`}
                title="Nashmi on Instagram"
                loading="lazy"
                className="h-[620px] w-full rounded-3xl border border-night-line bg-white"
                allow="encrypted-media"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-night-line bg-night p-10 text-center sm:flex-row sm:text-start">
            <NashmiFigure label="Nashmi" className="h-40 w-auto shrink-0" />
            <p className="flex-1 text-sand-dim">{c.watch.placeholder}</p>
          </div>
        )}
        <div className="mt-8">
          <Button href={CONTACT.instagramUrl} variant="ghost" external>
            <Instagram size={18} /> {c.watch.follow}
          </Button>
        </div>
      </Section>

      {TESTIMONIALS.length > 0 && (
        <Section>
          <Heading eyebrow={c.testimonials.eyebrow} title={c.testimonials.title} />
          <div className="grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-3xl border border-night-line bg-night-card p-6">
                <blockquote className="text-sand">“{t.quote[lang]}”</blockquote>
                <figcaption className="mt-4 text-sm text-sand-dim">
                  {t.name} · {t.role[lang]}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* ── Three ways to work with Nashmi ───────────────────────────────── */}
      <Section>
        <Heading eyebrow={c.streams.eyebrow} title={c.streams.title} />
        <div className="grid gap-5 md:grid-cols-3">
          {c.streams.items.map((s) => (
            <Link key={s.key} href={L(s.href)} className="group flex flex-col rounded-3xl border border-night-line bg-night-card p-7 hover:border-crimson transition-colors">
              <h3 className="font-display text-2xl font-bold text-sand">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-sand-dim">{s.body}</p>
              <p className="mt-5 text-sm font-semibold text-cyan">{s.price}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sand group-hover:text-crimson-light">
                {s.cta} <ArrowRight size={16} className="rtl:rotate-180" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <Section className="bg-night-soft/50">
        <Heading eyebrow={c.how.eyebrow} title={c.how.title} />
        <ol className="grid gap-5 md:grid-cols-4">
          {c.how.steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-night-line bg-night p-6">
              <span className="font-display text-4xl font-bold text-crimson-light">{i + 1}</span>
              <h3 className="mt-3 font-semibold text-sand">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sand-dim">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading eyebrow={c.faq.eyebrow} title={c.faq.title} />
          </div>
          <div className="space-y-3 lg:col-span-8">
            {c.faq.items.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-night-line bg-night-card p-5 open:border-crimson/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-sand">
                  {f.q}
                  <span className="text-crimson-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-sand-dim">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <FinalCta lang={lang} />
    </>
  );
}

export function FinalCta({ lang }: { lang: Lang }) {
  const c = getCopy(lang);
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-crimson px-8 py-14 text-center sm:px-14">
        <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{c.cta.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/85">{c.cta.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <TrackedLink href={localize(lang, "/book")} from="cta" className="rounded-full bg-white px-7 py-3.5 font-semibold text-crimson hover:bg-sand transition-colors">
            {c.cta.primary}
          </TrackedLink>
          <a
            href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(c.book.message.greeting)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-semibold text-white hover:border-white"
          >
            <WhatsAppIcon className="h-5 w-5" /> {c.cta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
