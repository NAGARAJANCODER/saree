import type { RackItem } from "@/lib/data";
import { BorderPattern, FoldGradient, SilkPattern, useSvgId, ZARI } from "./silk";

/** A saree, half saree or blouse hanging on a wooden hanger. viewBox 200 x 380. */
export function RackPiece({ item, view = "front", className }: { item: RackItem; view?: "front" | "back"; className?: string }) {
  const id = useSvgId("rk");
  const p = `${id}p`;
  const d = `${id}d`;
  const b = `${id}b`;
  const bv = `${id}v`;
  const f = `${id}f`;
  const wood = `${id}w`;
  const clip = `${id}c`;
  const clip2 = `${id}k`;
  const z = item.silk.zari ?? ZARI;
  const back = view === "back";

  const isBlouse = item.kind === "blouse-full" || item.kind === "blouse-half";
  const drape = "M40 94 Q100 86 160 94 L168 330 Q150 346 132 337 Q116 349 100 339 Q84 349 68 337 Q50 346 32 330 Z";
  const front = "M44 96 Q100 90 156 96 L160 286 Q130 300 100 292 Q70 300 40 286 Z";

  return (
    <svg viewBox="0 0 200 380" className={className} aria-hidden>
      <defs>
        <SilkPattern id={p} silk={item.silk} scale={0.9} />
        {item.dhavani && <SilkPattern id={d} silk={item.dhavani} scale={0.9} />}
        <BorderPattern id={b} silk={item.silk} scale={0.7} />
        <BorderPattern id={bv} silk={item.silk} scale={0.6} rotate={90} />
        <FoldGradient id={f} folds={isBlouse ? 3 : 8} strength={isBlouse ? 0.7 : 1.1} />
        <linearGradient id={wood} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#b5714a" />
          <stop offset="100%" stopColor="#7a4022" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={drape} />
        </clipPath>
        <clipPath id={clip2}>
          <path d={front} />
        </clipPath>
      </defs>

      {/* hook */}
      <path d="M93 20 A8.5 8.5 0 1 1 100 32 L100 52" stroke="#8c8f94" strokeWidth={3.2} fill="none" strokeLinecap="round" />

      {!isBlouse ? (
        <>
          {/* hanger behind the fabric */}
          <path d="M28 96 L100 52 L172 96" stroke={`url(#${wood})`} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {/* back layer */}
          <path d={drape} fill={`url(#${p})`} />
          <g clipPath={`url(#${clip})`}>
            <rect x={20} y={86} width={160} height={270} fill={`url(#${f})`} />
            <rect x={20} y={300} width={160} height={60} fill={`url(#${b})`} />
            {!back && <rect x={148} y={86} width={22} height={260} fill={`url(#${bv})`} />}
            {back && <rect x={30} y={86} width={22} height={260} fill={`url(#${bv})`} />}
          </g>
          {/* front fold */}
          <path d={front} fill={item.dhavani ? `url(#${d})` : `url(#${p})`} />
          <g clipPath={`url(#${clip2})`}>
            <rect x={30} y={90} width={140} height={210} fill={`url(#${f})`} />
            <rect x={30} y={260} width={140} height={40} fill={`url(#${b})`} />
            {back && <rect x={30} y={90} width={140} height={210} fill="#000" opacity={0.08} />}
          </g>
          <path d="M40 286 Q70 300 100 292 Q130 300 160 286" stroke="#000" strokeOpacity={0.18} strokeWidth={2} fill="none" />
          {/* bar over the fabric */}
          <rect x={30} y={90} width={140} height={10} rx={5} fill={`url(#${wood})`} />
          <rect x={30} y={91} width={140} height={2.5} rx={1} fill="#fff" opacity={0.25} />
        </>
      ) : (
        <Blouse
          full={item.kind === "blouse-full"}
          back={back}
          fill={`url(#${p})`}
          folds={`url(#${f})`}
          wood={`url(#${wood})`}
          zari={z}
        />
      )}
    </svg>
  );
}

function Blouse({ full, back, fill, folds, wood, zari }: { full: boolean; back: boolean; fill: string; folds: string; wood: string; zari: string }) {
  const sleeveR = full ? "L162 112 L178 262 L158 266 L146 152" : "L162 112 L176 170 L154 178 L146 146";
  const sleeveL = full ? "L54 152 L42 266 L22 262 L38 112" : "L54 146 L46 178 L24 170 L38 112";
  const bodice = `M62 100 Q100 ${back ? 150 : 128} 138 100 ${sleeveR} L146 236 Q100 250 54 236 ${sleeveL} Z`;
  const cuffR = full ? "M158 264 L178 260" : "M154 176 L176 168";
  const cuffL = full ? "M42 264 L22 260" : "M46 176 L24 168";
  return (
    <g>
      <path d="M26 104 L100 54 L174 104" stroke={wood} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={bodice} fill={fill} />
      <path d={bodice} fill={folds} />
      {back ? (
        <>
          <path d="M62 100 Q100 150 138 100" stroke={zari} strokeWidth={4} fill="none" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={100} cy={170 + i * 18} r={2.6} fill={zari} />
          ))}
          <path d="M100 158 L100 244" stroke="#000" strokeOpacity={0.2} strokeWidth={1.5} />
          <path d="M92 152 Q100 160 108 152" stroke={zari} strokeWidth={2} fill="none" />
          <path d="M100 160 L96 196 M100 160 L104 196" stroke={zari} strokeWidth={1.5} />
        </>
      ) : (
        <>
          <path d="M62 100 Q100 128 138 100" stroke={zari} strokeWidth={4} fill="none" />
          <path d="M80 160 Q100 170 120 160" stroke="#000" strokeOpacity={0.15} strokeWidth={2} fill="none" />
          <path d="M100 128 L100 240" stroke="#000" strokeOpacity={0.15} strokeWidth={1.5} />
        </>
      )}
      <path d="M54 236 Q100 250 146 236" stroke={zari} strokeWidth={5} fill="none" />
      <path d={cuffR} stroke={zari} strokeWidth={5} />
      <path d={cuffL} stroke={zari} strokeWidth={5} />
    </g>
  );
}
