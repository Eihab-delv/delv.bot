import type { Metadata } from "next";
import TermsPage from "@/components/brand/TermsPage";
import { getCopy } from "@/lib/nashmi";
import { pageMetadata } from "@/lib/meta";

const c = getCopy("ar");
export const metadata: Metadata = pageMetadata("ar", { title: c.terms.metaTitle, description: undefined, path: "/terms" });

export default function Page() {
  return <TermsPage lang="ar" />;
}
