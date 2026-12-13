/** NASHMI | نشمي wordmark with the crimson heart emblem. */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span dir="ltr" className="inline-flex items-center gap-2">
      <svg viewBox="-16 -24 32 48" className={big ? "h-9 w-9" : "h-7 w-7"} aria-hidden="true">
        <path d="M0 20 C -28 4, -28 -20, -11 -20 C -4 -20, 0 -15, 0 -11 C 0 -15, 4 -20, 11 -20 C 28 -20, 28 4, 0 20 Z" fill="#b91c4a" />
        <text x="0" y="5" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="sans-serif">
          N
        </text>
      </svg>
      <span className={`font-display font-bold tracking-[0.18em] text-sand ${big ? "text-xl" : "text-base"}`}>NASHMI</span>
      <span className={`font-arabic font-bold text-crimson-light ${big ? "text-xl" : "text-base"}`}>نشمي</span>
    </span>
  );
}
