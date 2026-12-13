import type { Metadata } from "next";
import BookingPage from "@/components/brand/BookingPage";
import { getCopy } from "@/lib/nashmi";
import { pageMetadata } from "@/lib/meta";

const c = getCopy("ar");
export const metadata: Metadata = pageMetadata("ar", { title: c.book.metaTitle, description: c.book.metaDescription, path: "/book" });

export default function Page() {
  return <BookingPage lang="ar" />;
}
