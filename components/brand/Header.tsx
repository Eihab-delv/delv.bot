"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { localize, switchLangPath, type Lang } from "@/lib/site";
import { getCopy } from "@/lib/nashmi";
import { track } from "@/lib/nashmi/track";

export default function Header({ lang }: { lang: Lang }) {
  const c = getCopy(lang);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";
  const other: Lang = lang === "en" ? "ar" : "en";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`print:hidden sticky top-0 z-40 transition-colors ${scrolled || open ? "bg-night/85 backdrop-blur-xl border-b border-night-line" : "bg-transparent"}`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href={localize(lang, "/")} prefetch={false} aria-label="Nashmi">
            <Logo />
          </Link>

          <ul className="hidden lg:flex items-center gap-7 text-sm">
            {c.nav.links.map((l) => (
              <li key={l.href}>
                <Link href={localize(lang, l.href)} className="text-sand-dim hover:text-sand transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href={switchLangPath(pathname, other)}
              prefetch={false}
              hrefLang={other}
              aria-label={c.common.langAria}
              className="rounded-full border border-night-line px-3 py-1.5 text-xs font-semibold text-sand hover:border-crimson transition-colors"
            >
              {c.common.langLabel}
            </Link>
            <Link
              href={localize(lang, "/book")}
              onClick={() => track("book_click", { from: "header" })}
              className="hidden sm:inline-flex rounded-full bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-light transition-colors"
            >
              {c.nav.cta}
            </Link>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={c.common.menu} className="lg:hidden text-sand">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-night-line py-4">
            <ul className="flex flex-col gap-1">
              {c.nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={localize(lang, l.href)} onClick={() => setOpen(false)} className="block py-2 text-sand-dim hover:text-sand">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localize(lang, "/book")}
                  onClick={() => {
                    setOpen(false);
                    track("book_click", { from: "menu" });
                  }}
                  className="mt-3 inline-flex rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white"
                >
                  {c.nav.cta}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
