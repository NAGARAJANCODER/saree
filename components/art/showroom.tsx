import type { Silk } from "@/lib/data";
import { SareeFigure } from "./figure";
import { BorderPattern, SilkPattern, useSvgId } from "./silk";

const SILKS = [
  "#c2185b", "#e65100", "#2e7d32", "#f9a825", "#6a1b9a", "#00838f", "#d84315", "#ad1457",
  "#1565c0", "#9e9d24", "#bf360c", "#4a148c", "#00695c", "#c62828", "#ef6c00", "#f2c14e",
];

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** One perspective wall of cubbies stacked with folded silks. */
function ShelfWall({ side, seed }: { side: "left" | "right"; seed: number }) {
  const rand = rng(seed);
  const xsL = [0, 150, 270, 370, 450, 515, 565, 600];
  const xs = side === "left" ? xsL : xsL.map((x) => 1600 - x);
  const top = (x: number) => {
    const t = side === "left" ? x / 600 : (1600 - x) / 600;
    return lerp(70, 262, t);
  };
  const bottom = (x: number) => {
    const t = side === "left" ? x / 600 : (1600 - x) / 600;
    return lerp(760, 540, t);
  };
  const rows = 7;
  const at = (x: number, f: number) => lerp(top(x), bottom(x), f);
  const cells: React.ReactNode[] = [];

  for (let c = 0; c < xs.length - 1; c++) {
    const xa = xs[c] + (side === "left" ? 8 : -8);
    const xb = xs[c + 1] + (side === "left" ? -4 : 4);
    for (let r = 0; r < rows; r++) {
      const f0 = r / rows + 0.012;
      const f1 = (r + 1) / rows - 0.012;
      cells.push(
        <polygon key={`c${c}${r}`} points={pts([[xa, at(xa, f0)], [xb, at(xb, f0)], [xb, at(xb, f1)], [xa, at(xa, f1)]])} fill="#2a1408" />,
      );
      const stacks = 5;
      for (let s = 0; s < stacks; s++) {
        const g0 = lerp(f0, f1, 0.18 + (s / stacks) * 0.8);
        const g1 = lerp(f0, f1, 0.18 + ((s + 1) / stacks) * 0.8) - 0.003;
        const col = SILKS[Math.floor(rand() * SILKS.length)];
        cells.push(
          <polygon key={`s${c}${r}${s}`} points={pts([[xa + 3, at(xa, g0)], [xb - 3, at(xb, g0)], [xb - 3, at(xb, g1)], [xa + 3, at(xa, g1)]])} fill={col} />,
        );
        if (rand() > 0.45)
          cells.push(
            <polygon key={`z${c}${r}${s}`} points={pts([[xa + 3, at(xa, g1) - 1.6], [xb - 3, at(xb, g1) - 1.6], [xb - 3, at(xb, g1)], [xa + 3, at(xa, g1)]])} fill="#e7bf5a" opacity={0.9} />,
          );
      }
    }
  }
  const outer = side === "left" ? 0 : 1600;
  const inner = side === "left" ? 600 : 1000;
  return (
    <g>
      <polygon points={pts([[outer, top(outer) - 30], [inner, top(inner) - 10], [inner, bottom(inner) + 30], [outer, bottom(outer) + 140]])} fill="#6b3a1c" />
      {cells}
      {/* carved cornice */}
      <polygon points={pts([[outer, top(outer) - 40], [inner, top(inner) - 14], [inner, top(inner) - 2], [outer, top(outer) - 6]])} fill="#8a5428" />
    </g>
  );
}

const HANGING: { x: number; len: number; w: number; silk: Silk }[] = [
  { x: 360, len: 300, w: 62, silk: { body: "#c2185b", accent: "#f2c14e", pattern: "buttis" } },
  { x: 470, len: 250, w: 52, silk: { body: "#d84315", accent: "#2e7d32", pattern: "temple" } },
  { x: 690, len: 180, w: 36, silk: { body: "#00838f", accent: "#c2185b", pattern: "stripes" } },
  { x: 1150, len: 240, w: 50, silk: { body: "#ad1457", accent: "#f2c14e", pattern: "brocade" } },
  { x: 1250, len: 320, w: 64, silk: { body: "#2e7d32", accent: "#c62828", pattern: "checks" } },
];

/** The hero showroom: shelves of silk, hanging sarees, mannequins and a temple back wall. viewBox 1600 x 900. */
export function Showroom({ className }: { className?: string }) {
  const id = useSvgId("sr");
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}ceil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a2a12" />
          <stop offset="100%" stopColor="#c89a52" />
        </linearGradient>
        <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbb89c" />
          <stop offset="100%" stopColor="#efe6d6" />
        </linearGradient>
        <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a1f1a" />
          <stop offset="100%" stopColor="#4a100e" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0%" stopColor="#fff7dc" stopOpacity="1" />
          <stop offset="40%" stopColor="#ffd98a" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}warm`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffcf7a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffcf7a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}shadeL`} x1="0" x2="1">
          <stop offset="0%" stopColor="#140604" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#140604" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#140604" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}shadeB`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="45%" stopColor="#140604" stopOpacity="0" />
          <stop offset="100%" stopColor="#140604" stopOpacity="0.65" />
        </linearGradient>
        {HANGING.map((h, i) => (
          <g key={i}>
            <SilkPattern id={`${id}h${i}`} silk={h.silk} scale={1.4} />
            <BorderPattern id={`${id}hb${i}`} silk={h.silk} scale={0.6} rotate={90} />
          </g>
        ))}
      </defs>

      {/* ceiling */}
      <rect width={1600} height={300} fill={`url(#${id}ceil)`} />
      <polygon points="560,250 1040,250 1180,180 420,180" fill="#e8c47a" opacity={0.45} />
      {[0.15, 0.35, 0.55, 0.75].map((t) =>
        [-1, -0.45, 0.45, 1].map((s) => {
          const y = lerp(30, 230, t);
          const x = 800 + s * lerp(640, 170, t);
          const r = lerp(14, 5, t);
          return <circle key={`${t}${s}`} cx={x} cy={y} r={r * 2.4} fill={`url(#${id}glow)`} />;
        }),
      )}

      {/* back wall */}
      <rect x={590} y={240} width={420} height={330} fill={`url(#${id}wall)`} />
      <rect x={748} y={318} width={104} height={136} fill="#d6a945" />
      <rect x={756} y={326} width={88} height={120} fill="#8a3a1a" />
      <circle cx={800} cy={376} r={22} fill="#e8b84a" opacity={0.85} />
      <path d="M786 430 Q800 398 814 430 Z" fill="#e8b84a" opacity={0.7} />
      {[650, 950].map((x) => (
        <g key={x}>
          <rect x={x - 28} y={340} width={56} height={84} fill="#d6a945" />
          <rect x={x - 22} y={346} width={44} height={72} fill="#6a1f12" />
        </g>
      ))}
      <circle cx={800} cy={290} r={46} fill={`url(#${id}glow)`} />
      {[-24, -12, 0, 12, 24].map((d) => (
        <circle key={d} cx={800 + d} cy={292 + Math.abs(d) * 0.2} r={4} fill="#fff4cc" />
      ))}
      {/* sofa */}
      <rect x={700} y={500} width={200} height={40} rx={8} fill="#9a1a24" />
      <rect x={690} y={486} width={220} height={22} rx={8} fill="#b0222e" />

      {/* floor */}
      <polygon points="0,900 1600,900 1010,560 590,560" fill={`url(#${id}floor)`} />
      <polygon points="700,900 900,900 840,560 760,560" fill="#fff" opacity={0.25} />
      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1={lerp(590, 0, t)} y1={lerp(560, 900, t)} x2={lerp(1010, 1600, t)} y2={lerp(560, 900, t)} stroke="#b8a488" strokeOpacity={0.35} />
      ))}

      <ShelfWall side="left" seed={7} />
      <ShelfWall side="right" seed={19} />

      {/* counters */}
      <polygon points="300,640 560,602 560,622 300,668" fill="#f4efe6" />
      <polygon points="300,668 560,622 560,680 300,742" fill="#d8cdb8" />
      <polygon points="1300,640 1040,602 1040,622 1300,668" fill="#f4efe6" />
      <polygon points="1300,668 1040,622 1040,680 1300,742" fill="#d8cdb8" />

      {/* hanging sarees */}
      {HANGING.map((h, i) => (
        <g key={i} className="sway" style={{ transformOrigin: `${h.x}px 0px`, animationDelay: `${i * -1.3}s` }}>
          <rect x={h.x - h.w / 2} y={-10} width={h.w} height={h.len} fill={`url(#${id}h${i})`} />
          <rect x={h.x + h.w / 2 - h.w * 0.22} y={-10} width={h.w * 0.22} height={h.len} fill={`url(#${id}hb${i})`} />
          <rect x={h.x - h.w / 2} y={h.len - 40} width={h.w} height={40} fill="#e7bf5a" opacity={0.85} />
          <rect x={h.x - h.w / 2} y={-10} width={h.w} height={h.len} fill="#000" opacity={0.12} />
        </g>
      ))}

      {/* mannequins */}
      <SareeFigure mannequin silk={{ body: "#2e7d32", accent: "#c62828", pattern: "temple" }} blouse="#c62828" x={1000} y={390} width={110} height={290} />
      <SareeFigure mannequin silk={{ body: "#7a1f3a", accent: "#e7bf5a", pattern: "buttis" }} blouse="#e7bf5a" x={856} y={400} width={96} height={250} />
      <SareeFigure mannequin silk={{ body: "#c2185b", accent: "#f2c14e", pattern: "brocade" }} blouse="#c2185b" x={150} y={420} width={130} height={340} />
      <SareeFigure
        mannequin
        pose={1}
        silk={{ body: "#b8281e", accent: "#e8a83a", zari: "#ecc45a", pattern: "brocade" }}
        blouse="#a01a24"
        x={1160}
        y={160}
        width={330}
        height={860}
      />

      <rect width={1600} height={900} fill={`url(#${id}warm)`} />
      <rect width={1600} height={900} fill={`url(#${id}shadeL)`} />
      <rect width={1600} height={900} fill={`url(#${id}shadeB)`} />
    </svg>
  );
}
