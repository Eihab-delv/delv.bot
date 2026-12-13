import { CONTACT } from "@/lib/nashmi/config";
import { getCopy } from "@/lib/nashmi";
import type { Lang } from "@/lib/site";

export default function TermsPage({ lang }: { lang: Lang }) {
  const t = getCopy(lang).terms;
  const [before, after] = t.contact.split("{email}");
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-sand sm:text-5xl">{t.title}</h1>
      <p className="mt-3 text-sm text-sand-dim">{t.updated}</p>
      <p className="mt-6 leading-relaxed text-sand-dim">{t.intro}</p>
      <div className="mt-10 space-y-10">
        {t.sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-display text-xl font-bold text-sand">{s.h}</h2>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-sand-dim marker:text-crimson-light">
              {s.p.map((p) => (
                <li key={p} className="leading-relaxed">{p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-12 text-sm text-sand-dim">
        {before}
        <a href={`mailto:${CONTACT.email}`} className="text-sand underline underline-offset-2">{CONTACT.email}</a>
        {after}
      </p>
    </div>
  );
}
