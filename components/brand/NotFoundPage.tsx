import Link from "next/link";
import NashmiFigure from "./NashmiFigure";
import { localize, type Lang } from "@/lib/site";

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <NashmiFigure label="Nashmi" className="h-64 w-auto" />
      <h1 className="mt-8 font-display text-4xl font-bold text-sand">{ar ? "نشمي ما لقى هالصفحة." : "Nashmi couldn't find that page."}</h1>
      <p className="mt-3 text-sand-dim">{ar ? "يمكن انتقلت أو ما كانت موجودة أصلًا." : "It may have moved, or it never existed."}</p>
      <Link href={localize(lang, "/")} className="mt-8 rounded-full bg-crimson px-6 py-3 font-semibold text-white hover:bg-crimson-light">
        {ar ? "ارجع للرئيسية" : "Back to home"}
      </Link>
    </div>
  );
}
