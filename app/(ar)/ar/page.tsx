import type { Metadata } from "next";
import HomePage from "@/components/brand/HomePage";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata("ar", { path: "/" });

export default function Page() {
  return <HomePage lang="ar" />;
}
