import type { SceneKind, Silk } from "@/lib/data";
import { SareeFigure } from "./figure";
import { useSvgId } from "./silk";

interface SceneProps {
  scene: SceneKind;
  silk: Silk;
  blouse: string;
  skin: string;
  className?: string;
  /** Figure height as a fraction of the frame (default .82). */
  zoom?: number;
  pose?: 0 | 1;
  figureX?: number;
}

const W = 300;
const H = 420;

const palettes: Record<SceneKind, [string, string, string]> = {
  palace: ["#efe1c6", "#d9c3a0", "#b89a72"],
  garden: ["#5a7a3a", "#2f4a22", "#1f3318"],
  temple: ["#5a1f1a", "#3a120f", "#21090a"],
  marigold: ["#c98a2a", "#8a4a12", "#4a220a"],
  studio: ["#efe9df", "#dcd3c4", "#bfb3a0"],
  sea: ["#bcd6dc", "#8fb6c0", "#d9c9a8"],
  lamp: ["#6a2a14", "#3a140a", "#1a0805"],
  olive: ["#a8a05a", "#7a7a3a", "#4a5a3a"],
};

/** A small photographic-feeling backdrop with a figure, used where a lifestyle photo would go. */
export function Scene({ scene, silk, blouse, skin, className, zoom = 0.82, pose = 0, figureX = 0.5 }: SceneProps) {
  const id = useSvgId("sc");
  const [a, b, c] = palettes[scene];
  const fh = H * zoom;
  const fw = fh * (200 / 520);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="72%" stopColor={b} />
          <stop offset="100%" stopColor={c} />
        </linearGradient>
        <radialGradient id={`${id}lt`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fff6dc" stopOpacity={scene === "lamp" || scene === "temple" ? 0.35 : 0.28} />
          <stop offset="100%" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}vg`} cx="50%" cy="50%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
        <filter id={`${id}bl`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}bg)`} />

      <g filter={`url(#${id}bl)`}>
        {scene === "palace" && (
          <>
            <path d="M40 330 L40 120 Q40 50 110 40 Q180 50 180 120 L180 330Z" fill="#c9ad86" opacity={0.7} />
            <path d="M200 330 L200 150 Q200 90 250 84 Q300 90 300 150 L300 330Z" fill="#b8996e" opacity={0.6} />
            <rect y={330} width={W} height={90} fill="#a88a62" />
            <rect x={20} y={250} width={18} height={80} fill="#4a6a3a" opacity={0.8} />
          </>
        )}
        {scene === "garden" &&
          [
            [40, 60, 70],
            [140, 30, 90],
            [250, 80, 80],
            [90, 160, 60],
            [230, 190, 70],
          ].map(([cx, cy, rr]) => <circle key={cx + cy} cx={cx} cy={cy} r={rr} fill="#7a9a4a" opacity={0.55} />)}
        {scene === "garden" && <rect y={320} width={W} height={100} fill="#3f5a22" />}
        {scene === "temple" && (
          <>
            <path d="M70 340 L70 150 Q70 70 150 56 Q230 70 230 150 L230 340Z" fill="#7a2a1a" />
            <path d="M70 340 L70 150 Q70 70 150 56 Q230 70 230 150 L230 340Z" fill="none" stroke="#d6a945" strokeWidth={6} />
            <circle cx={40} cy={110} r={14} fill="#ffcf6a" />
            <circle cx={260} cy={110} r={14} fill="#ffcf6a" />
          </>
        )}
        {scene === "marigold" &&
          Array.from({ length: 9 }).map((_, i) => (
            <g key={i}>
              {Array.from({ length: 10 }).map((__, j) => (
                <circle key={j} cx={18 + i * 34} cy={j * 22} r={9} fill={j % 3 === 0 ? "#f6d23a" : "#f08a1e"} />
              ))}
            </g>
          ))}
        {scene === "studio" && <ellipse cx={150} cy={140} rx={120} ry={90} fill="#fff" opacity={0.6} />}
        {scene === "sea" && (
          <>
            <rect y={230} width={W} height={60} fill="#5f97a8" />
            <rect y={290} width={W} height={130} fill="#d9c9a8" />
            <circle cx={240} cy={70} r={26} fill="#fff4d8" />
          </>
        )}
        {scene === "lamp" &&
          [
            [60, 120],
            [240, 90],
            [160, 60],
          ].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={34} fill="#ff9a3a" opacity={0.75} />)}
        {scene === "olive" && (
          <>
            <rect y={250} width={W} height={12} fill="#2a5a3a" />
            <rect y={262} width={W} height={158} fill="#c8c0a0" />
            <rect x={210} y={210} width={60} height={110} fill="#6a3a1a" opacity={0.8} />
          </>
        )}
      </g>
      <rect width={W} height={H} fill={`url(#${id}lt)`} />

      <SareeFigure
        silk={silk}
        blouse={blouse}
        skin={skin}
        pose={pose}
        x={W * figureX - fw / 2}
        y={H - fh - H * 0.02}
        width={fw}
        height={fh}
      />
      <rect width={W} height={H} fill={`url(#${id}vg)`} />
    </svg>
  );
}
