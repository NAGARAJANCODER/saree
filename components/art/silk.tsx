import { useId } from "react";
import type { Silk } from "@/lib/data";

export const ZARI = "#d6a945";

/** A DOM-safe unique id for SVG defs. */
export function useSvgId(prefix: string) {
  return prefix + useId().replace(/[^a-zA-Z0-9]/g, "");
}

/** Woven body pattern of a silk. */
export function SilkPattern({ id, silk, scale = 1 }: { id: string; silk: Silk; scale?: number }) {
  const z = silk.zari ?? ZARI;
  const { body, accent } = silk;
  const t = `scale(${scale})`;
  switch (silk.pattern) {
    case "checks":
      return (
        <pattern id={id} width={30} height={30} patternUnits="userSpaceOnUse" patternTransform={t}>
          <rect width={30} height={30} fill={body} />
          <rect width={30} height={11} fill={accent} opacity={0.72} />
          <rect width={11} height={30} fill={accent} opacity={0.72} />
          <rect y={14} width={30} height={1.3} fill={z} />
          <rect x={14} width={1.3} height={30} fill={z} />
          <rect y={22} width={30} height={0.7} fill="#fff" opacity={0.35} />
        </pattern>
      );
    case "stripes":
      return (
        <pattern id={id} width={26} height={10} patternUnits="userSpaceOnUse" patternTransform={t}>
          <rect width={26} height={10} fill={body} />
          <rect width={6} height={10} fill={accent} />
          <rect x={10} width={1.6} height={10} fill={z} />
          <rect x={13} width={1} height={10} fill={z} opacity={0.7} />
        </pattern>
      );
    case "buttis":
      return (
        <pattern id={id} width={22} height={22} patternUnits="userSpaceOnUse" patternTransform={t}>
          <rect width={22} height={22} fill={body} />
          {[
            [11, 8.4],
            [11, 13.6],
            [8.4, 11],
            [13.6, 11],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.7} fill={z} />
          ))}
          <circle cx={11} cy={11} r={1.2} fill={accent} />
          {[0, 22].map((x) => [0, 22].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={1.1} fill={z} />))}
        </pattern>
      );
    case "floral":
      return (
        <pattern id={id} width={34} height={34} patternUnits="userSpaceOnUse" patternTransform={t}>
          <rect width={34} height={34} fill={body} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx={17} cy={12.5} rx={2.2} ry={4.2} fill={accent} opacity={0.9} transform={`rotate(${a} 17 17)`} />
          ))}
          <circle cx={17} cy={17} r={2.2} fill={z} />
          <path d="M0 34 Q4 27 9 28" stroke={z} strokeWidth={1} fill="none" opacity={0.8} />
          <circle cx={0} cy={0} r={2} fill={accent} opacity={0.7} />
          <circle cx={34} cy={34} r={2} fill={accent} opacity={0.7} />
        </pattern>
      );
    case "brocade":
      return (
        <pattern id={id} width={18} height={18} patternUnits="userSpaceOnUse" patternTransform={t}>
          <rect width={18} height={18} fill={body} />
          <rect width={18} height={18} fill={z} opacity={0.18} />
          <path d="M9 0 L18 9 L9 18 L0 9Z" fill="none" stroke={z} strokeWidth={1.1} />
          <path d="M9 4 L14 9 L9 14 L4 9Z" fill={accent} opacity={0.35} />
          <circle cx={9} cy={9} r={2} fill={z} />
          <circle cx={0} cy={0} r={1.4} fill={z} />
          <circle cx={18} cy={18} r={1.4} fill={z} />
          <circle cx={18} cy={0} r={1.4} fill={z} />
          <circle cx={0} cy={18} r={1.4} fill={z} />
        </pattern>
      );
    case "temple":
      return (
        <pattern id={id} width={24} height={18} patternUnits="userSpaceOnUse" patternTransform={t}>
          <rect width={24} height={18} fill={body} />
          <circle cx={12} cy={9} r={1.4} fill={z} />
          <circle cx={0} cy={0} r={1} fill={z} opacity={0.8} />
          <circle cx={24} cy={0} r={1} fill={z} opacity={0.8} />
          <circle cx={0} cy={18} r={1} fill={z} opacity={0.8} />
          <circle cx={24} cy={18} r={1} fill={z} opacity={0.8} />
          <path d="M8 18 L12 13 L16 18Z" fill={accent} opacity={0.35} />
        </pattern>
      );
    default:
      return (
        <pattern id={id} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform={t}>
          <rect width={6} height={6} fill={body} />
          <rect width={1} height={6} fill="#fff" opacity={0.07} />
        </pattern>
      );
  }
}

/** The temple (gopuram) zari border woven along a saree's edge. Horizontal band, 40 tall. */
export function BorderPattern({ id, silk, scale = 1, rotate = 0 }: { id: string; silk: Silk; scale?: number; rotate?: number }) {
  const z = silk.zari ?? ZARI;
  const deep = silk.pattern === "brocade" ? "#5a3a0a" : silk.accent;
  return (
    <pattern
      id={id}
      width={20}
      height={40}
      patternUnits="userSpaceOnUse"
      patternTransform={`rotate(${rotate}) scale(${scale})`}
    >
      <rect width={20} height={40} fill={z} />
      <rect y={2} width={20} height={2.2} fill={deep} opacity={0.75} />
      <rect y={7} width={20} height={1} fill={deep} opacity={0.6} />
      <path d="M0 40 L10 14 L20 40Z" fill={deep} opacity={0.85} />
      <path d="M5 40 L10 27 L15 40Z" fill={z} />
      <circle cx={10} cy={11} r={1.6} fill={deep} />
      <rect y={37} width={20} height={1.2} fill="#fff6d0" opacity={0.6} />
    </pattern>
  );
}

/** Soft vertical folds: alternating shade and sheen. */
export function FoldGradient({ id, folds = 6, strength = 1 }: { id: string; folds?: number; strength?: number }) {
  const stops = [];
  for (let i = 0; i <= folds * 2; i++) {
    const dark = i % 2 === 0;
    stops.push(
      <stop
        key={i}
        offset={`${(i / (folds * 2)) * 100}%`}
        stopColor={dark ? "#000" : "#fff"}
        stopOpacity={(dark ? 0.2 : 0.13) * strength}
      />,
    );
  }
  return (
    <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      {stops}
    </linearGradient>
  );
}
