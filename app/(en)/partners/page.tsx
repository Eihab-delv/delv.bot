import type { Metadata } from "next";
import PartnersPage from "@/components/brand/PartnersPage";
import { getCopy } from "@/lib/nashmi";
import { pageMetadata } from "@/lib/meta";

const c = getCopy("en");
export const metadata: Metadata = pageMetadata("en", { title: c.partners.metaTitle, description: c.partners.metaDescription, path: "/partners" });

export default function Page() {
  return <PartnersPage lang="en" />;
}
