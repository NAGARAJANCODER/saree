import type { Silk } from "@/lib/data";
import { BorderPattern, FoldGradient, SilkPattern, useSvgId, ZARI } from "./silk";

export interface FigureProps {
  silk: Silk;
  blouse: string;
  skin?: string;
  hair?: string;
  mannequin?: boolean;
  pose?: 0 | 1;
  className?: string;
  /** Render as a nested <svg> placed inside another SVG. */
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

/** A saree-draped figure in a flat fashion-illustration style. viewBox 200 x 520. */
export function SareeFigure({
  silk,
  blouse,
  skin = "#bd855e",
  hair = "#1b1210",
  mannequin = false,
  pose = 0,
  className,
  x,
  y,
  width,
  height,
}: FigureProps) {
  const id = useSvgId("fig");
  const body = `${id}b`;
  const border = `${id}r`;
  const folds = `${id}f`;
  const skirtClip = `${id}c`;
  const glow = `${id}g`;
  const tone = mannequin ? "#f3eee8" : skin;
  const z = silk.zari ?? ZARI;
  const skirt = "M78 160 Q74 230 66 330 Q60 420 55 470 Q100 483 145 470 Q140 420 134 330 Q126 230 122 160 Z";
  const rightArm = pose === 1 ? "M134 122 Q156 168 166 214" : "M134 122 Q146 172 140 230";
  const rightHand: [number, number] = pose === 1 ? [167, 219] : [140, 235];

  return (
    <svg
      viewBox="0 0 200 520"
      className={className}
      x={x}
      y={y}
      width={width}
      height={height}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden
    >
      <defs>
        <SilkPattern id={body} silk={silk} scale={0.8} />
        <BorderPattern id={border} silk={silk} scale={0.55} />
        <FoldGradient id={folds} folds={7} />
        <radialGradient id={glow}>
          <stop offset="0%" stopColor="#000" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <clipPath id={skirtClip}>
          <path d={skirt} />
        </clipPath>
      </defs>

      <ellipse cx={100} cy={482} rx={70} ry={10} fill={`url(#${glow})`} />

      {/* pallu falling behind the left shoulder */}
      <path d="M124 96 L148 104 L162 340 Q150 352 135 345 Z" fill={`url(#${body})`} />
      <path d="M124 96 L148 104 L162 340 Q150 352 135 345 Z" fill={`url(#${folds})`} />
      <path d="M147 104 L161 340" stroke={`url(#${border})`} strokeWidth={9} />
      <path d="M136 344 Q150 352 162 340" stroke={z} strokeWidth={6} fill="none" />

      {/* feet */}
      <ellipse cx={86} cy={477} rx={9} ry={4} fill={tone} />
      <ellipse cx={114} cy={477} rx={9} ry={4} fill={tone} />

      {/* skirt with pleats and zari hem */}
      <path d={skirt} fill={`url(#${body})`} />
      <g clipPath={`url(#${skirtClip})`}>
        <rect x={50} y={150} width={100} height={340} fill={`url(#${folds})`} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${100 + i * 3} 236 L${100 + i * 7.5} 476`}
            stroke={i % 2 ? "#000" : "#fff"}
            strokeOpacity={i % 2 ? 0.2 : 0.22}
            strokeWidth={2}
          />
        ))}
        <path d={`M88 236 L104 236 L112 476 L80 476Z`} fill={`url(#${border})`} opacity={0.25} />
        <rect x={40} y={440} width={120} height={50} fill={`url(#${border})`} />
      </g>

      {/* arms */}
      <path d="M66 122 Q54 172 60 230" stroke={tone} strokeWidth={12} strokeLinecap="round" fill="none" />
      <path d={rightArm} stroke={tone} strokeWidth={12} strokeLinecap="round" fill="none" />
      <ellipse cx={60} cy={235} rx={6.5} ry={8} fill={tone} />
      <ellipse cx={rightHand[0]} cy={rightHand[1]} rx={6.5} ry={8} fill={tone} />
      {[206, 211, 216].map((yy) => (
        <path key={yy} d={`M53 ${yy} L67 ${yy + 1}`} stroke={ZARI} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      {[0, 5, 10].map((d) =>
        pose === 1 ? (
          <path key={d} d={`M${152 + d * 0.4} ${192 + d} L${165 + d * 0.4} ${188 + d}`} stroke={ZARI} strokeWidth={2.4} strokeLinecap="round" />
        ) : (
          <path key={d} d={`M${134} ${206 + d} L${148} ${205 + d}`} stroke={ZARI} strokeWidth={2.4} strokeLinecap="round" />
        ),
      )}

      {/* neck */}
      <rect x={93} y={68} width={14} height={26} rx={6} fill={tone} />

      {/* blouse */}
      <path
        d="M72 94 Q86 86 100 92 Q114 86 128 94 L138 104 L141 127 L128 129 L124 152 Q100 158 76 152 L72 129 L59 127 L62 104 Z"
        fill={blouse}
      />
      <path d="M72 94 Q86 86 100 92 Q114 86 128 94 L138 104 L141 127 L128 129 L124 152 Q100 158 76 152 L72 129 L59 127 L62 104 Z" fill="#000" opacity={0.08} />
      <path d="M88 91 Q100 106 112 91 Q106 92 100 93 Q94 92 88 91Z" fill={tone} />
      <path d="M59 126 L72 128 M128 128 L141 126" stroke={z} strokeWidth={3.5} />

      {/* midriff */}
      <path d="M77 150 Q100 156 123 150 L123 165 L77 165 Z" fill={tone} />

      {/* pallu across the torso */}
      <path d="M74 156 L98 172 L136 104 Q131 92 122 92 Z" fill={`url(#${body})`} />
      <path d="M74 156 L98 172 L136 104 Q131 92 122 92 Z" fill="#fff" opacity={0.08} />
      <path d="M98 172 L136 104" stroke={`url(#${border})`} strokeWidth={8} />
      <path d="M80 160 L124 96" stroke="#000" strokeOpacity={0.12} strokeWidth={2} />

      {/* ottiyanam */}
      <rect x={75} y={158} width={50} height={8} rx={3} fill={ZARI} />
      <rect x={75} y={158} width={50} height={2.4} rx={1} fill="#fff3c0" opacity={0.7} />
      <circle cx={100} cy={162} r={5.4} fill={ZARI} stroke="#9a6a18" strokeWidth={1} />
      <circle cx={100} cy={162} r={2} fill="#b3122d" />

      {/* head */}
      <ellipse cx={100} cy={48} rx={17} ry={21} fill={tone} />
      {!mannequin && (
        <>
          <path d="M82 52 Q80 25 100 25 Q121 25 118 52 Q115 35 100 34 Q85 35 82 52Z" fill={hair} />
          <path d="M83 46 Q72 82 80 112 Q88 106 88 66 Z" fill={hair} />
          {[
            [117, 31],
            [120, 37],
            [121, 43],
            [119, 49],
          ].map(([cx, cy]) => (
            <circle key={cx * cy} cx={cx} cy={cy} r={2.4} fill="#fffaf0" />
          ))}
          <circle cx={100} cy={40} r={1.3} fill="#b3122d" />
          <circle cx={83} cy={60} r={2.6} fill={ZARI} />
          <circle cx={117} cy={60} r={2.6} fill={ZARI} />
        </>
      )}

      {/* jewellery */}
      <path d="M90 86 Q100 97 110 86" stroke={ZARI} strokeWidth={3.6} fill="none" strokeLinecap="round" />
      <circle cx={100} cy={95} r={2.6} fill="#b3122d" stroke={ZARI} strokeWidth={1.2} />
      <path d="M88 89 Q100 124 112 89" stroke={ZARI} strokeWidth={1.6} fill="none" />
    </svg>
  );
}
