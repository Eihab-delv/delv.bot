import Header from "./brand/Header";
import Footer from "./brand/Footer";
import WhatsAppFloat from "./brand/WhatsAppFloat";
import Analytics from "./brand/Analytics";
import { getCopy } from "@/lib/nashmi";
import type { Lang } from "@/lib/site";

/** Everything inside <body>: header, page, footer, WhatsApp button and analytics. */
export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const c = getCopy(lang);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:rounded-full focus:bg-crimson focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        {c.common.skip}
      </a>
      <Header lang={lang} />
      <main id="main" className="relative">
        {children}
      </main>
      <Footer lang={lang} />
      <WhatsAppFloat label={c.common.whatsappFloat} text={c.book.message.greeting} />
      <Analytics />
    </>
  );
}
