import type { MetadataRoute } from "next";
import { LANGS, SITE_URL, localize } from "@/lib/site";

export const dynamic = "force-static";

const PATHS = ["/", "/book", "/partners", "/terms"];

const abs = (p: string) => `${SITE_URL}${p === "/" ? "" : p}/`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return LANGS.flatMap((lang) =>
    PATHS.map((p) => ({
      url: abs(localize(lang, p)),
      lastModified: now,
      changeFrequency: p === "/terms" ? ("yearly" as const) : ("weekly" as const),
      priority: p === "/" ? 1 : p === "/book" ? 0.9 : 0.6,
      alternates: { languages: { en: abs(p), ar: abs(localize("ar", p)) } },
    })),
  );
}
