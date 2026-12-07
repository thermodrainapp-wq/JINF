import type { Product } from "../content/site";

/* Technical, blueprint-style line art. Drawn rather than photographed so the
   site ships with no external image dependencies and stays crisp at any size. */

type Props = { art: Product["art"]; className?: string };

const frame = {
  viewBox: "0 0 320 240",
  fill: "none",
  role: "img" as const,
};

const stroke = "stroke-brand";
const hair = "stroke-line";

function Hatch({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="7" className="stroke-brand/25" strokeWidth="1.6" />
      </pattern>
    </defs>
  );
}

export function ProductArt({ art, className }: Props) {
  const common = { strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  switch (art) {
    case "circle":
      return (
        <svg {...frame} className={className} aria-label="Circular manhole cover, plan and section">
          <Hatch id="h-circle" />
          <g {...common}>
            {/* plan view */}
            <circle cx="112" cy="112" r="78" className={stroke} />
            <circle cx="112" cy="112" r="68" className={stroke} fill="url(#h-circle)" />
            <circle cx="112" cy="112" r="24" className={stroke} />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const r1 = 28;
              const r2 = 64;
              const rad = (a * Math.PI) / 180;
              return (
                <line
                  key={a}
                  x1={112 + r1 * Math.cos(rad)}
                  y1={112 + r1 * Math.sin(rad)}
                  x2={112 + r2 * Math.cos(rad)}
                  y2={112 + r2 * Math.sin(rad)}
                  className="stroke-brand/60"
                />
              );
            })}
            <circle cx="112" cy="112" r="46" className="stroke-brand/40" strokeDasharray="3 5" />
            {/* lifting keyholes */}
            <rect x="96" y="40" width="32" height="9" rx="4.5" className={stroke} />
            <rect x="96" y="175" width="32" height="9" rx="4.5" className={stroke} />
            {/* section */}
            <g transform="translate(214 70)">
              <path d="M0 26h86" className={hair} strokeDasharray="4 4" />
              <path d="M4 10h78v12H4z" className={stroke} fill="url(#h-circle)" />
              <path d="M0 22h12v22H0zM74 22h12v22H74z" className={stroke} />
              <path d="M12 44h62" className="stroke-brand/40" strokeDasharray="3 4" />
              <text x="43" y="66" textAnchor="middle" className="fill-muted" fontSize="10" fontFamily="monospace">
                section
              </text>
            </g>
            <text x="112" y="222" textAnchor="middle" className="fill-muted" fontSize="10" fontFamily="monospace">
              plan
            </text>
          </g>
        </svg>
      );

    case "square":
      return (
        <svg {...frame} className={className} aria-label="Square cover, multi-leaf layout">
          <Hatch id="h-square" />
          <g {...common}>
            <rect x="34" y="34" width="172" height="172" rx="6" className={stroke} />
            <rect x="44" y="44" width="152" height="152" rx="4" className={stroke} fill="url(#h-square)" />
            <line x1="120" y1="44" x2="120" y2="196" className={stroke} />
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={52} y1={56 + i * 17} x2={188} y2={56 + i * 17} className="stroke-brand/35" />
            ))}
            <rect x="96" y="108" width="20" height="8" rx="4" className={stroke} />
            <rect x="124" y="108" width="20" height="8" rx="4" className={stroke} />
            <g transform="translate(228 96)">
              <path d="M0 0v48M56 0v48" className={hair} />
              <path d="M0 24h56" className="stroke-signal" strokeDasharray="0" />
              <path d="M6 20l-6 4 6 4M50 20l6 4-6 4" className="stroke-signal" />
              <text x="28" y="-8" textAnchor="middle" className="fill-muted" fontSize="10" fontFamily="monospace">
                clear
              </text>
            </g>
          </g>
        </svg>
      );

    case "grating":
      return (
        <svg {...frame} className={className} aria-label="Moulded grating panel">
          <g {...common}>
            <rect x="30" y="40" width="260" height="160" rx="5" className={stroke} />
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`v${i}`} x1={30 + 23.6 * (i + 1)} y1={40} x2={30 + 23.6 * (i + 1)} y2={200} className="stroke-brand/55" />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <line key={`h${i}`} x1={30} y1={40 + 22.8 * (i + 1)} x2={290} y2={40 + 22.8 * (i + 1)} className="stroke-brand/55" />
            ))}
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 5 }, (_, c) => (
                <circle key={`${r}-${c}`} cx={66 + c * 47} cy={63 + r * 22.8} r="1.3" className="fill-signal/70 stroke-none" />
              )),
            )}
            <rect x="30" y="40" width="260" height="160" rx="5" className={stroke} />
          </g>
        </svg>
      );

    case "channel":
      return (
        <svg {...frame} className={className} aria-label="Channel drain, section through run">
          <Hatch id="h-channel" />
          <g {...common}>
            <path d="M20 70h280" className={hair} strokeDasharray="5 5" />
            <path d="M70 78h180v18H70z" className={stroke} fill="url(#h-channel)" />
            {Array.from({ length: 11 }, (_, i) => (
              <line key={i} x1={78 + i * 16.5} y1={78} x2={78 + i * 16.5} y2={96} className="stroke-brand/50" />
            ))}
            <path d="M58 96v74q0 16 16 16h172q16 0 16-16V96" className={stroke} />
            <path d="M58 96h-14v90h14M262 96h14v90h-14" className="stroke-brand/45" />
            <path d="M84 186h152" className="stroke-accent" strokeDasharray="6 5" />
            <path d="M150 150l10 14 10-14" className="stroke-accent" />
            <path d="M160 126v34" className="stroke-accent" />
            <text x="160" y="218" textAnchor="middle" className="fill-muted" fontSize="10" fontFamily="monospace">
              invert / flow
            </text>
          </g>
        </svg>
      );

    case "box":
      return (
        <svg {...frame} className={className} aria-label="Meter chamber enclosure, isometric">
          <Hatch id="h-box" />
          <g {...common}>
            <path d="M60 96l100-50 100 50-100 50z" className={stroke} fill="url(#h-box)" />
            <path d="M60 96v66l100 50V146" className={stroke} />
            <path d="M260 96v66l-100 50" className={stroke} />
            <path d="M104 96l56-28 56 28-56 28z" className="stroke-brand/55" />
            <circle cx="160" cy="96" r="6" className="stroke-signal" />
            <path d="M60 128l22 11M260 128l-22 11" className="stroke-brand/40" />
            <path d="M74 171l16 8M246 171l-16 8" className="stroke-brand/40" />
          </g>
        </svg>
      );

    case "trench":
      return (
        <svg {...frame} className={className} aria-label="Cable trench covers in a run">
          <Hatch id="h-trench" />
          <g {...common}>
            <path d="M24 92h272M24 188h272" className={stroke} />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={30 + i * 66} y="92" width="60" height="96" className={stroke} fill="url(#h-trench)" />
                <text
                  x={60 + i * 66}
                  y="146"
                  textAnchor="middle"
                  className="fill-muted"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {`0${i + 1}`}
                </text>
              </g>
            ))}
            <path d="M24 92v-18M296 92v-18M24 188v18M296 188v18" className="stroke-brand/40" />
            <path d="M40 72h240" className="stroke-signal/70" strokeDasharray="5 4" />
          </g>
        </svg>
      );

    case "gully":
      return (
        <svg {...frame} className={className} aria-label="Gully grating with kerb detail">
          <Hatch id="h-gully" />
          <g {...common}>
            <rect x="52" y="52" width="150" height="150" rx="5" className={stroke} />
            <rect x="62" y="62" width="130" height="130" rx="3" className={stroke} fill="url(#h-gully)" />
            {Array.from({ length: 7 }, (_, i) => (
              <rect key={i} x={70} y={70 + i * 17.5} width="114" height="8" rx="4" className="stroke-brand/60" />
            ))}
            <path d="M212 52h56v150h-56z" className="stroke-brand/40" />
            <path d="M212 52h56v22h-56z" className={stroke} fill="url(#h-gully)" />
            <text x="240" y="190" textAnchor="middle" className="fill-muted" fontSize="10" fontFamily="monospace">
              kerb
            </text>
          </g>
        </svg>
      );

    case "recessed":
      return (
        <svg {...frame} className={className} aria-label="Recessed infill cover, section">
          <Hatch id="h-recessed" />
          <g {...common}>
            <path d="M20 84h280" className={hair} strokeDasharray="5 5" />
            <path d="M66 84h188v10H66z" className="stroke-brand/55" />
            {Array.from({ length: 6 }, (_, i) => (
              <line key={i} x1={66 + i * 37.6} y1={84} x2={66 + i * 37.6} y2={94} className="stroke-brand/45" />
            ))}
            <path d="M58 94h204v44H58z" className={stroke} fill="url(#h-recessed)" />
            <path d="M44 94h14v62H44zM262 94h14v62h-14z" className={stroke} />
            <path d="M80 138h160" className="stroke-brand/35" strokeDasharray="3 4" />
            <circle cx="120" cy="116" r="2.2" className="fill-signal stroke-none" />
            <circle cx="200" cy="116" r="2.2" className="fill-signal stroke-none" />
            <text x="160" y="186" textAnchor="middle" className="fill-muted" fontSize="10" fontFamily="monospace">
              infill depth
            </text>
          </g>
        </svg>
      );
  }
}

/** Decorative cover motif used in the hero. */
export function HeroArt({ className }: { className?: string }) {
  const rings = [148, 128, 104, 78, 50, 26];
  return (
    <svg viewBox="0 0 360 360" className={className} aria-hidden fill="none">
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.18" />
          <stop offset="70%" stopColor="var(--signal)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="180" cy="180" r="170" fill="url(#hero-glow)" />
      {rings.map((r, i) => (
        <circle
          key={r}
          cx="180"
          cy="180"
          r={r}
          className={i % 2 === 0 ? "stroke-brand/45" : "stroke-brand/20"}
          strokeWidth="1.6"
          strokeDasharray={i === 1 ? "6 6" : undefined}
        />
      ))}
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * 15 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={180 + 28 * Math.cos(a)}
            y1={180 + 28 * Math.sin(a)}
            x2={180 + 146 * Math.cos(a)}
            y2={180 + 146 * Math.sin(a)}
            className="stroke-brand/18"
            strokeWidth="1.4"
          />
        );
      })}
      {Array.from({ length: 8 }, (_, i) => {
        const a = ((i * 45 + 22) * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={180 + 116 * Math.cos(a)}
            cy={180 + 116 * Math.sin(a)}
            r="3.4"
            className="fill-signal/80"
          />
        );
      })}
      <circle cx="180" cy="180" r="12" className="stroke-signal" strokeWidth="2" />
    </svg>
  );
}
