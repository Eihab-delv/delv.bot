import type { Metadata } from "next";
import TermsPage from "@/components/brand/TermsPage";
import { getCopy } from "@/lib/nashmi";
import { pageMetadata } from "@/lib/meta";

const c = getCopy("en");
export const metadata: Metadata = pageMetadata("en", { title: c.terms.metaTitle, description: undefined, path: "/terms" });

export default function Page() {
  return <TermsPage lang="en" />;
}
