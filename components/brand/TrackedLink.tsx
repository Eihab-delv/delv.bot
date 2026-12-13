"use client";

import Link from "next/link";
import { track } from "@/lib/nashmi/track";

/** A link that records a "Book" click for analytics. */
export default function TrackedLink({
  href,
  from,
  className,
  children,
}: {
  href: string;
  from: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={className} onClick={() => track("book_click", { from })}>
      {children}
    </Link>
  );
}
