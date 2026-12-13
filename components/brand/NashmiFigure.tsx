import type { LookTier, ThemeId } from "@/lib/nashmi/config";

type Look = LookTier | ThemeId;

/**
 * NashmiFigure — a light SVG illustration of Nashmi (a 1.32 m humanoid) that
 * can wear each look. Used until real photos are added in lib/nashmi/config.ts.
 */
export default function NashmiFigure({
  look = "signature",
  className = "",
  label,
  animate = true,
}: {
  look?: Look;
  className?: string;
  label: string;
  animate?: boolean;
}) {
  const metal = "#c9ced8";
  const metalDark = "#8a93a3";
  const joint = "#2a3247";
  return (
    <svg viewBox="0 0 200 360" className={className} role="img" aria-label={label}>
      <defs>
        <radialGradient id="nf-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#b91c4a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#b91c4a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nf-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={metalDark} />
          <stop offset="45%" stopColor="#eef1f6" />
          <stop offset="100%" stopColor={metalDark} />
        </linearGradient>
        <linearGradient id="nf-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141b2b" />
          <stop offset="100%" stopColor="#05080f" />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="170" rx="100" ry="170" fill="url(#nf-glow)" />
      <ellipse cx="100" cy="350" rx="56" ry="7" fill="#000" opacity="0.45" />

      {/* legs */}
      <g>
        <rect x="76" y="210" width="20" height="62" rx="9" fill="url(#nf-metal)" />
        <rect x="104" y="210" width="20" height="62" rx="9" fill="url(#nf-metal)" />
        <circle cx="86" cy="276" r="9" fill={joint} />
        <circle cx="114" cy="276" r="9" fill={joint} />
        <rect x="78" y="280" width="16" height="56" rx="7" fill="url(#nf-metal)" />
        <rect x="106" y="280" width="16" height="56" rx="7" fill="url(#nf-metal)" />
        <rect x="70" y="334" width="28" height="11" rx="5" fill={joint} />
        <rect x="102" y="334" width="28" height="11" rx="5" fill={joint} />
      </g>

      {/* hips */}
      <rect x="72" y="194" width="56" height="26" rx="10" fill={joint} />

      {/* left arm (static) */}
      <g>
        <circle cx="58" cy="110" r="11" fill={joint} />
        <rect x="48" y="112" width="18" height="52" rx="8" fill="url(#nf-metal)" />
        <circle cx="57" cy="168" r="7" fill={joint} />
        <rect x="49" y="170" width="16" height="44" rx="7" fill="url(#nf-metal)" />
        <rect x="48" y="212" width="18" height="18" rx="6" fill="#1b2233" />
      </g>

      {/* right arm (waves) */}
      <g className={animate ? "nf-wave" : undefined} style={{ transformOrigin: "142px 110px" }}>
        <circle cx="142" cy="110" r="11" fill={joint} />
        <rect x="134" y="112" width="18" height="52" rx="8" fill="url(#nf-metal)" />
        <circle cx="143" cy="168" r="7" fill={joint} />
        <rect x="135" y="170" width="16" height="44" rx="7" fill="url(#nf-metal)" />
        <rect x="134" y="212" width="18" height="18" rx="6" fill="#1b2233" />
      </g>

      {/* torso (base) */}
      <path d="M62 100 Q100 88 138 100 L132 198 Q100 206 68 198 Z" fill="url(#nf-metal)" />

      <Outfit look={look} />

      {/* neck + head */}
      <rect x="90" y="78" width="20" height="18" rx="6" fill={joint} />
      <g className={animate ? "nf-nod" : undefined} style={{ transformOrigin: "100px 80px" }}>
        <rect x="70" y="18" width="60" height="66" rx="28" fill={metal} />
        <rect x="74" y="26" width="52" height="46" rx="22" fill="url(#nf-visor)" />
        <ellipse cx="100" cy="49" rx="18" ry="16" fill="none" stroke="#5fd4e6" strokeWidth="3" className={animate ? "nf-pulse" : undefined} />
        <rect x="92" y="46" width="16" height="3" rx="1.5" fill="#5fd4e6" opacity="0.8" />
        {look === "heritage" && (
          <g>
            <path d="M66 30 Q100 2 134 30 L138 70 Q100 60 62 70 Z" fill="#f4f1ea" opacity="0.95" />
            <path d="M66 30 Q100 2 134 30" stroke="#b91c4a" strokeWidth="5" fill="none" strokeDasharray="4 3" />
            <rect x="68" y="22" width="64" height="7" rx="3.5" fill="#111" />
            <rect x="74" y="30" width="52" height="40" rx="18" fill="url(#nf-visor)" />
            <ellipse cx="100" cy="50" rx="16" ry="14" fill="none" stroke="#5fd4e6" strokeWidth="3" />
          </g>
        )}
      </g>
    </svg>
  );
}

function Outfit({ look }: { look: Look }) {
  switch (look) {
    case "signature":
      return <ChestPlate />;
    case "branded":
      return (
        <g>
          <path d="M60 100 Q100 88 140 100 L136 200 Q100 208 64 200 Z" fill="#b91c4a" />
          <rect x="80" y="126" width="40" height="26" rx="5" fill="#fff" opacity="0.95" />
          <text x="100" y="143" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b91c4a" fontFamily="sans-serif">
            LOGO
          </text>
        </g>
      );
    case "themed":
    case "labCoat":
      return (
        <g>
          <path d="M58 100 Q100 88 142 100 L140 214 L60 214 Z" fill="#f7f8fb" />
          <path d="M100 96 L100 214" stroke="#d7dbe4" strokeWidth="2" />
          <path d="M86 96 L100 130 L114 96" fill="#9fb4d6" />
          <rect x="112" y="140" width="16" height="10" rx="2" fill="#d7dbe4" />
          <circle cx="100" cy="150" r="2" fill="#9aa3b5" />
          <circle cx="100" cy="172" r="2" fill="#9aa3b5" />
        </g>
      );
    case "suit":
    case "celebration":
      return (
        <g>
          <path d="M58 100 Q100 88 142 100 L138 206 Q100 214 62 206 Z" fill="#141a28" />
          <path d="M84 96 L100 150 L116 96 Z" fill="#f4f5f8" />
          {look === "suit" ? (
            <path d="M96 104 L104 104 L106 140 L100 150 L94 140 Z" fill="#b91c4a" />
          ) : (
            <g fill="#d4a63a">
              <path d="M88 104 L100 110 L88 116 Z" />
              <path d="M112 104 L100 110 L112 116 Z" />
              <circle cx="100" cy="110" r="3" />
            </g>
          )}
          <path d="M84 96 L76 150 L100 150" stroke="#2b3550" strokeWidth="2" fill="none" />
          <path d="M116 96 L124 150 L100 150" stroke="#2b3550" strokeWidth="2" fill="none" />
        </g>
      );
    case "heritage":
      return (
        <g>
          <path d="M58 100 Q100 88 142 100 L140 214 L60 214 Z" fill="#1d1f24" />
          <path d="M74 98 L84 214 M126 98 L116 214" stroke="#d4a63a" strokeWidth="4" />
          <ChestPlate small />
        </g>
      );
    case "jersey":
      return (
        <g>
          <path d="M56 100 Q100 88 144 100 L138 204 Q100 212 62 204 Z" fill="#c8102e" />
          <path d="M56 100 L70 98 L68 124 L54 122 Z M144 100 L130 98 L132 124 L146 122 Z" fill="#fff" />
          <path d="M88 96 Q100 108 112 96" stroke="#fff" strokeWidth="4" fill="none" />
          <text x="100" y="168" textAnchor="middle" fontSize="38" fontWeight="800" fill="#fff" fontFamily="sans-serif">
            10
          </text>
        </g>
      );
    case "ramadan":
      return (
        <g>
          <path d="M58 100 Q100 88 142 100 L140 214 L60 214 Z" fill="#0f4c3a" />
          <path d="M100 96 L100 214" stroke="#d4a63a" strokeWidth="3" />
          <path d="M126 124 a12 12 0 1 1 -10 -18 a9 9 0 1 0 10 18 Z" fill="#d4a63a" />
          <circle cx="78" cy="118" r="2" fill="#d4a63a" />
          <circle cx="84" cy="130" r="1.5" fill="#d4a63a" />
        </g>
      );
    case "custom":
      return (
        <g>
          <ChestPlate />
          <path d="M56 96 Q100 82 144 96 L140 212 Q100 222 60 212 Z" fill="none" stroke="#5fd4e6" strokeWidth="2" strokeDasharray="6 5" />
          <g fill="#5fd4e6">
            <path d="M40 80 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
            <path d="M160 150 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z" />
          </g>
        </g>
      );
    default:
      return <ChestPlate />;
  }
}

/** The signature crimson heart with an "N" — Nashmi's chest emblem. */
function ChestPlate({ small = false }: { small?: boolean }) {
  const s = small ? 0.7 : 1;
  return (
    <g transform={`translate(100 ${small ? 132 : 136}) scale(${s})`}>
      <path d="M0 22 C -30 4, -30 -22, -12 -22 C -4 -22, 0 -16, 0 -12 C 0 -16, 4 -22, 12 -22 C 30 -22, 30 4, 0 22 Z" fill="#b91c4a" stroke="#7d0f30" strokeWidth="1.5" />
      <text x="0" y="5" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" fontFamily="sans-serif">
        N
      </text>
      {!small && (
        <text x="0" y="40" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="2" fill="#1b2233" fontFamily="sans-serif">
          NASHMI
        </text>
      )}
    </g>
  );
}
