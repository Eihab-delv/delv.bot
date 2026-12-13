import type { Lang } from "../site";
import { en, type NashmiCopy } from "./copy-en";
import { ar } from "./copy-ar";
import {
  CITIES,
  DEPOSIT_RATE,
  EXTRAS,
  LOOK_PRICES,
  USD_PER_JOD,
  getPlan,
  lookIndex,
  planIndex,
  type ExtraId,
  type LookTier,
  type PlanId,
} from "./config";

export type { NashmiCopy };

export function getCopy(lang: Lang): NashmiCopy {
  return lang === "ar" ? ar : en;
}

/** Fill "{name}" placeholders. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export type Currency = "JOD" | "USD";

/** Format a JOD amount (Western digits in both languages, as used in Jordan). */
export function money(jod: number, currency: Currency = "JOD", lang: Lang = "en"): string {
  const value = currency === "USD" ? Math.round((jod * USD_PER_JOD) / 5) * 5 : jod;
  const n = value.toLocaleString("en-US");
  if (currency === "USD") return lang === "ar" ? `${n} $` : `$${n}`;
  return lang === "ar" ? `${n} دينار` : `${n} JOD`;
}

export type Selection = {
  plan: PlanId;
  look: LookTier;
  extras: Partial<Record<ExtraId, number>>; // quantity (0/1, or hours for extraHour)
  city: string;
};

export type Line = { key: string; amount: number | null; included?: boolean; qty?: number; from?: boolean };

/** Is this extra already part of the chosen plan? */
export function extraIncluded(plan: PlanId, id: ExtraId): boolean {
  const e = EXTRAS.find((x) => x.id === id);
  return !!e?.includedFrom && planIndex(plan) >= planIndex(e.includedFrom);
}

export function lookIncluded(plan: PlanId, look: LookTier): boolean {
  return lookIndex(look) <= lookIndex(getPlan(plan).look);
}

/** Itemised estimate. `amount: null` means quoted separately. */
export function estimate(sel: Selection) {
  const plan = getPlan(sel.plan);
  const lines: Line[] = [{ key: `plan:${plan.id}`, amount: plan.price, from: plan.from }];

  const lookPrice = LOOK_PRICES[sel.look];
  lines.push(
    lookIncluded(sel.plan, sel.look)
      ? { key: `look:${sel.look}`, amount: 0, included: true }
      : { key: `look:${sel.look}`, amount: lookPrice.price, from: lookPrice.from },
  );

  for (const e of EXTRAS) {
    const qty = sel.extras[e.id] ?? 0;
    if (!qty) continue;
    if (extraIncluded(sel.plan, e.id)) lines.push({ key: `extra:${e.id}`, amount: 0, included: true });
    else lines.push({ key: `extra:${e.id}`, amount: e.price * qty, qty: e.perUnit ? qty : undefined });
  }

  const city = CITIES.find((c) => c.id === sel.city);
  if (city && city.travel !== 0) lines.push({ key: `travel:${city.id}`, amount: city.travel });

  const total = lines.reduce((s, l) => s + (l.amount ?? 0), 0);
  const hasQuoted = lines.some((l) => l.amount === null || l.from);
  return { lines, total, deposit: Math.round(total * DEPOSIT_RATE), hasQuoted };
}
