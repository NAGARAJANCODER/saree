import type { PieceKind, Silk } from "@/lib/data";
import { BorderPattern, SilkPattern, useSvgId, ZARI } from "./silk";

const GOLD = ZARI;
const GOLD_DARK = "#9a6a18";

/** Small product shot for an item in the "In this look" panel. viewBox 80 x 80. */
export function PieceThumb({ kind, silk, blouse }: { kind: PieceKind; silk: Silk; blouse: string }) {
  const id = useSvgId("th");
  return (
    <svg viewBox="0 0 80 80" aria-hidden>
      <defs>
        <SilkPattern id={`${id}p`} silk={silk} scale={0.6} />
        <BorderPattern id={`${id}b`} silk={silk} scale={0.35} />
      </defs>
      {kind === "saree" && (
        <g>
          <path d="M16 20 L56 14 L66 58 L26 66 Z" fill={`url(#${id}p)`} />
          <path d="M20 36 L60 30 L66 58 L26 66 Z" fill="#000" opacity={0.06} />
          <path d="M24 56 L64 50 L66 58 L26 66 Z" fill={`url(#${id}b)`} />
          <path d="M16 20 L56 14" stroke={GOLD} strokeWidth={3} />
        </g>
      )}
      {kind === "blouse" && (
        <g>
          <path d="M26 22 Q40 34 54 22 L66 28 L70 44 L60 46 L58 40 L58 60 Q40 66 22 60 L22 40 L20 46 L10 44 L14 28 Z" fill={blouse} />
          <path d="M26 22 Q40 34 54 22" stroke={GOLD} strokeWidth={2.4} fill="none" />
          <path d="M22 60 Q40 66 58 60 M10 44 L20 46 M60 46 L70 44" stroke={GOLD} strokeWidth={2.4} fill="none" />
        </g>
      )}
      {kind === "choker" && (
        <g>
          <path d="M14 30 Q40 58 66 30" stroke={GOLD} strokeWidth={5} fill="none" strokeLinecap="round" />
          {[18, 26, 34, 40, 46, 54, 62].map((x, i) => {
            const y = 30 + Math.sin(((x - 14) / 52) * Math.PI) * 15;
            return (
              <g key={x}>
                <circle cx={x} cy={y + 5} r={i === 3 ? 5 : 3} fill={i % 2 ? "#d44a7a" : GOLD} stroke={GOLD_DARK} strokeWidth={0.8} />
                <circle cx={x} cy={y + (i === 3 ? 13 : 10)} r={1.6} fill="#fff8e8" />
              </g>
            );
          })}
        </g>
      )}
      {kind === "jhumkas" && (
        <g>
          {[26, 54].map((x) => (
            <g key={x}>
              <circle cx={x} cy={18} r={5} fill="#c43a5a" stroke={GOLD} strokeWidth={2} />
              <path d={`M${x - 11} 44 Q${x} 18 ${x + 11} 44 Z`} fill={GOLD} stroke={GOLD_DARK} strokeWidth={1} />
              <path d={`M${x - 11} 44 L${x + 11} 44`} stroke={GOLD_DARK} strokeWidth={1.5} />
              {[-8, -4, 0, 4, 8].map((d) => (
                <circle key={d} cx={x + d} cy={49} r={2} fill="#fff8e8" stroke="#e8dcc4" strokeWidth={0.5} />
              ))}
            </g>
          ))}
        </g>
      )}
      {kind === "ottiyanam" && (
        <g>
          <path d="M6 42 Q40 30 74 42 L74 50 Q40 38 6 50 Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth={1} />
          <ellipse cx={40} cy={40} rx={11} ry={8} fill={GOLD} stroke={GOLD_DARK} strokeWidth={1.2} />
          <circle cx={40} cy={40} r={3.4} fill="#b3122d" />
          {[14, 24, 56, 66].map((x) => (
            <circle key={x} cx={x} cy={43} r={1.6} fill="#b3122d" />
          ))}
        </g>
      )}
      {kind === "bangles" && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={20} y={14 + i * 6.4} width={40} height={5.2} rx={2.6} fill={i % 3 === 1 ? "#d4607a" : GOLD} stroke={GOLD_DARK} strokeWidth={0.6} />
          ))}
        </g>
      )}
    </svg>
  );
}
