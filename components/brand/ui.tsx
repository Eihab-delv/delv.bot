import Link from "next/link";

export function Section({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, body, center = false }: { eyebrow?: string; title: string; body?: string; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-crimson-light">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold leading-tight text-sand sm:text-5xl">{title}</h2>
      {body && <p className="mt-4 text-base leading-relaxed text-sand-dim sm:text-lg">{body}</p>}
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const cls =
    variant === "primary"
      ? "bg-crimson text-white hover:bg-crimson-light"
      : "border border-sand/25 text-sand hover:border-sand/60 bg-night/30 backdrop-blur";
  const all = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${cls} ${className}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={all}>
      {children}
    </a>
  ) : (
    <Link href={href} className={all}>
      {children}
    </Link>
  );
}
