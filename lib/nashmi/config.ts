/**
 * Nashmi — business settings in ONE place.
 *
 * Prices, extras, looks, cities, booked dates, contact details and media
 * slots all live here, so the team can change them without touching pages.
 * Every price is in Jordanian dinars (JOD).
 *
 * ⚠️ Package prices come from Sam's review (Dec 2026). Look-upgrade and
 *    extra prices marked "PLACEHOLDER" are estimates — confirm before launch.
 */

export const CONTACT = {
  whatsapp: "962797317700",
  whatsappDisplay: "+962 79 731 7700",
  phoneHref: "tel:+962797317700",
  email: "sam@delv.com",
  instagram: "nashmi.bot",
  instagramUrl: "https://instagram.com/nashmi.bot",
  delvUrl: "https://www.delv.group",
} as const;

/** Approximate rate used only to show a USD guide price next to JOD. */
export const USD_PER_JOD = 1.41;

/** Share of the total collected as a deposit once availability is confirmed. */
export const DEPOSIT_RATE = 0.5;

/** Minimum notice (days) the date picker allows. */
export const MIN_NOTICE_DAYS = 3;

/**
 * Dates Nashmi is already booked (YYYY-MM-DD). Add a date here when a booking
 * is confirmed and redeploy — the booking page will show it as unavailable.
 */
export const BOOKED_DATES: string[] = [];

export type PlanId = "spotlight" | "showtime" | "headliner" | "campaign";
export type LookTier = "signature" | "branded" | "themed" | "custom";
export type ExtraId = "extraHour" | "script" | "knowledge" | "dance" | "music" | "shoot" | "rehearsal";

export const PLANS: { id: PlanId; price: number; from?: boolean; hours: number; look: LookTier; popular?: boolean }[] = [
  { id: "spotlight", price: 350, hours: 1, look: "signature" },
  { id: "showtime", price: 850, hours: 3, look: "branded", popular: true },
  { id: "headliner", price: 1250, hours: 5, look: "themed" },
  { id: "campaign", price: 1800, from: true, hours: 8, look: "custom" },
];

export const PLAN_ORDER: PlanId[] = ["spotlight", "showtime", "headliner", "campaign"];
export const LOOK_ORDER: LookTier[] = ["signature", "branded", "themed", "custom"];

/** Upgrade price when a look is above what the plan includes. PLACEHOLDER. */
export const LOOK_PRICES: Record<LookTier, { price: number; from?: boolean }> = {
  signature: { price: 0 },
  branded: { price: 100 },
  themed: { price: 200 },
  custom: { price: 750, from: true },
};

/** Themed costumes available under the "themed" tier. */
export const THEMES = ["labCoat", "suit", "heritage", "jersey", "ramadan", "celebration"] as const;
export type ThemeId = (typeof THEMES)[number];

/**
 * Extras. `includedFrom` = the first plan that already includes it.
 * `perUnit` extras get a quantity (e.g. extra hours). PLACEHOLDER prices.
 */
export const EXTRAS: { id: ExtraId; price: number; includedFrom?: PlanId; perUnit?: boolean; max?: number }[] = [
  { id: "extraHour", price: 200, perUnit: true, max: 4 },
  { id: "script", price: 100, includedFrom: "showtime" },
  { id: "dance", price: 120, includedFrom: "showtime" },
  { id: "music", price: 60, includedFrom: "showtime" },
  { id: "knowledge", price: 250, includedFrom: "headliner" },
  { id: "rehearsal", price: 120, includedFrom: "headliner" },
  { id: "shoot", price: 400, includedFrom: "campaign" },
];

/** Travel supplement by city. `null` = quoted separately. PLACEHOLDER. */
export const CITIES: { id: string; travel: number | null }[] = [
  { id: "amman", travel: 0 },
  { id: "zarqa", travel: 50 },
  { id: "salt", travel: 50 },
  { id: "madaba", travel: 50 },
  { id: "irbid", travel: 100 },
  { id: "jerash", travel: 100 },
  { id: "deadSea", travel: 100 },
  { id: "aqaba", travel: 300 },
  { id: "other", travel: null },
];

/**
 * Real media. Drop files in /public/nashmi/ and put their paths here
 * (e.g. "/nashmi/hero.mp4"). Empty = the site shows the illustration instead.
 */
export const MEDIA = {
  heroVideo: "",
  heroPoster: "",
  /** Real photo shown in the hero while there is no video. */
  heroPhoto: { src: "/nashmi/ju-walk.webp", caption: { en: "University of Jordan", ar: "الجامعة الأردنية" } },
  /** Real photos for look cards (others fall back to the illustration). */
  lookPhotos: { signature: "/nashmi/ju-closeup.webp", themed: "/nashmi/rugby-keffiyeh.webp" } as Partial<Record<string, string>>,
  /** Real moments gallery (from @nashmi.bot). */
  gallery: [
    { src: "/nashmi/ju-red-carpet.webp", en: "Walking the red carpet at the University of Jordan", ar: "على السجادة الحمراء بالجامعة الأردنية" },
    { src: "/nashmi/ju-students.webp", en: "Meeting students on campus", ar: "مع الطلاب بالحرم الجامعي" },
    { src: "/nashmi/rugby-ball.webp", en: "Game face on at the Jordan Rugby final, Aqaba", ar: "جاهز للمباراة بنهائي الرغبي بالعقبة" },
    { src: "/nashmi/rugby-interview.webp", en: "Giving a TV interview in Aqaba", ar: "مقابلة تلفزيونية بالعقبة" },
    { src: "/nashmi/ju-crowd.webp", en: "Everyone wants a photo", ar: "الكل بدّه صورة معه" },
    { src: "/nashmi/ju-photo.webp", en: "A photo moment with guests", ar: "لحظة تصوير مع الضيوف" },
  ],
  /** Instagram post or reel links, e.g. "https://www.instagram.com/reel/XXXX/". */
  instagramPosts: [
    "https://www.instagram.com/reel/DgK43bRok_P/", // Istishari Hospital visit
    "https://www.instagram.com/reel/DfP2VnwjUUH/", // Radio JU 94.9 · Laylat Samar
    "https://www.instagram.com/p/DfhRQujDufR/", // Jordan Rugby final, Aqaba
  ] as string[],
} as const;

/** Real client logos/names only — never invent these. */
export const SEEN_AT = ["962", "University of Jordan", "Jordan Create"] as const;

/** Real quotes only, with permission. Section is hidden while this is empty. */
export const TESTIMONIALS: { quote: { en: string; ar: string }; name: string; role: { en: string; ar: string } }[] = [];

/** Optional tracking IDs — set them as GitHub repository variables. */
export const ANALYTICS = {
  ga: process.env.NEXT_PUBLIC_GA_ID ?? "",
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
};

export const planIndex = (p: PlanId) => PLAN_ORDER.indexOf(p);
export const lookIndex = (l: LookTier) => LOOK_ORDER.indexOf(l);
export const getPlan = (id: PlanId) => PLANS.find((p) => p.id === id)!;
