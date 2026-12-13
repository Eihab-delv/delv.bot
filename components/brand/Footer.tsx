import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { CONTACT } from "@/lib/nashmi/config";
import { fill, getCopy } from "@/lib/nashmi";
import { IMAGES, localize, type Lang } from "@/lib/site";

export default function Footer({ lang }: { lang: Lang }) {
  const c = getCopy(lang);
  const f = c.footer;
  return (
    <footer className="print:hidden border-t border-night-line bg-night-soft pt-14 pb-24 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo size="lg" />
            <p className="mt-4 font-display text-lg text-sand">{f.tagline}</p>
            <p className="mt-1 text-sm text-sand-dim">{f.location}</p>
          </div>
          <FooterCol title={f.explore} links={f.links} lang={lang} />
          <FooterCol title={f.work} links={f.workLinks} lang={lang} />
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson-light mb-4">{f.contact}</h2>
            <ul className="space-y-2 text-sm text-sand-dim">
              <li>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-sand">
                  <MessageCircle size={15} /> <bdi dir="ltr">{CONTACT.whatsappDisplay}</bdi>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-sand">
                  <Mail size={15} /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-sand">
                  <Instagram size={15} /> <bdi dir="ltr">@{CONTACT.instagram}</bdi>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-night-line pt-6 text-xs text-sand-dim sm:flex-row sm:items-center sm:justify-between">
          <p>{fill(f.rights, { year: new Date().getFullYear() })}</p>
          <a href={CONTACT.delvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-sand">
            <span>{f.poweredBy}</span>
            <Image src={IMAGES.delvLogo.src} alt="Delv Group" width={IMAGES.delvLogo.width} height={IMAGES.delvLogo.height} className="h-4 w-auto opacity-80" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, lang }: { title: string; links: readonly { label: string; href: string }[]; lang: Lang }) {
  return (
    <div className="md:col-span-3">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson-light mb-4">{title}</h2>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={localize(lang, l.href)} className="text-sm text-sand-dim hover:text-sand transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
