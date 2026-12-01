"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { inr, rack, rackFilters, type RackItem } from "@/lib/data";
import { RackPiece } from "./art/hanger";
import { ArrowLeft, ArrowRight, Close } from "./icons";
import { useAsset, useStore, WishButton } from "./store";

const SIZES = [34, 36, 38, 40, 42];
const money = (n: number) => inr(n) + ".00";

/** Memoised: hover and filter changes move hangers without redrawing their artwork. */
const Piece = memo(function Piece({ item, view = "front", className }: { item: RackItem; view?: "front" | "back"; className?: string }) {
  const front = useAsset(item.img);
  const back = useAsset(`${item.img}-back`);
  const src = view === "back" ? back ?? front : front;
  if (!src) return <RackPiece item={item} view={view} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={item.name} draggable={false} className={`${className} ${view === "back" && !back ? "mirror" : ""}`} />;
});

export function TheRack() {
  const [filter, setFilter] = useState("silk");
  const [hover, setHover] = useState<number | null>(null);
  const [openName, setOpenName] = useState<string | null>(null);
  const [view, setView] = useState<"front" | "back">("front");
  const [size, setSize] = useState<number | null>(null);
  const [avail, setAvail] = useState(false);
  const [w, setW] = useState(1200);
  const railRef = useRef<HTMLDivElement>(null);
  const { addToBag } = useStore();

  const test = rackFilters.find((f) => f.id === filter)!.test;
  const visible = useMemo(() => rack.filter(test), [test]);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const itemW = Math.max(104, Math.min(190, w * 0.13));
  const itemH = itemW * 1.9;
  const count = visible.length;
  const spacing = count > 1 ? Math.min(itemW * 0.8, (w - itemW - 20) / (count - 1)) : 0;
  const start = w / 2 - ((count - 1) * spacing) / 2;
  const focus = hover ?? Math.floor((count - 1) / 2);
  const gap = Math.min(itemW * 0.45, 70);

  const openIdx = openName ? visible.findIndex((v) => v.name === openName) : -1;
  const current = openIdx >= 0 ? visible[openIdx] : null;
  const featured = visible[focus];

  const open = (item: RackItem) => {
    setOpenName(item.name);
    setView("front");
    setSize(null);
    setAvail(false);
  };
  const step = (d: number) => {
    if (openIdx < 0) return;
    open(visible[(openIdx + d + count) % count]);
  };

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenName(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section id="rack" data-nav="rack" className={`section rack ${current ? "is-open" : ""}`} aria-labelledby="rack-title">
      <div className="section-head center">
        <p className="eyebrow">THE COLLECTION</p>
        <h2 id="rack-title" className="display">
          Every silk, <span className="grad-gold-maroon">on the rail.</span>
        </h2>
      </div>

      <div className="chips" role="tablist" aria-label="Filter the rack">
        {rackFilters.map((f) => {
          const c = rack.filter(f.test).length;
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`chip ${filter === f.id ? "on" : ""}`}
              onClick={() => {
                setFilter(f.id);
                setHover(null);
                setOpenName(null);
              }}
            >
              {f.label} <span className="chip-count">{c}</span>
            </button>
          );
        })}
      </div>

      <div className="rail-zone">
        <div ref={railRef} className="rail-wrap" style={{ height: itemH + 60 }}>
          <div className="rail" aria-hidden>
            <span className="rail-cap" />
            <span className="rail-cap right" />
          </div>
          {rack.map((item) => {
            const idx = visible.indexOf(item);
            const shown = idx >= 0;
            const isFocus = shown && idx === focus;
            const shift = !shown || isFocus ? 0 : idx < focus ? -gap : gap;
            const left = shown ? start + idx * spacing + shift : w + itemW;
            const lifted = current?.name === item.name;
            return (
              <button
                key={item.name}
                className={`hanger ${isFocus ? "focus" : ""} ${lifted ? "lifted" : ""}`}
                style={{
                  width: itemW,
                  height: itemH,
                  transform: `translateX(${left - itemW / 2}px) ${isFocus ? "translateY(10px) scale(1.16)" : ""}`,
                  opacity: shown ? 1 : 0,
                  zIndex: isFocus ? 100 : idx + 1,
                  pointerEvents: shown ? "auto" : "none",
                }}
                tabIndex={shown ? 0 : -1}
                aria-hidden={!shown}
                aria-label={`${item.name}, ${inr(item.price)}`}
                onMouseEnter={() => shown && setHover(idx)}
                onFocus={() => shown && setHover(idx)}
                onMouseLeave={() => setHover(null)}
                onClick={() => open(item)}
              >
                <Piece item={item} className="hanger-img" />
              </button>
            );
          })}
        </div>

        <p className="rail-caption" aria-live="polite">
          {featured ? (
            <>
              {featured.name.toUpperCase()} <span>·</span> {money(featured.price)}
            </>
          ) : null}
        </p>

        {current && (
          <div className="rack-detail" role="dialog" aria-modal="false" aria-label={current.name}>
            <button className="detail-close" onClick={() => setOpenName(null)}>
              CLOSE <Close size={14} />
            </button>
            <button className="round-arrow left" onClick={() => step(-1)} aria-label="Previous piece">
              <ArrowLeft size={18} />
            </button>
            <button className="round-arrow right" onClick={() => step(1)} aria-label="Next piece">
              <ArrowRight size={18} />
            </button>

            <div className="detail-body" key={current.name + view}>
              <div className="detail-piece">
                <Piece item={current} view={view} className="detail-img" />
              </div>
              <h3 className="detail-name">{current.name.toUpperCase()}</h3>
              <p className="detail-price">{money(current.price)}</p>
              <div className="seg" role="radiogroup" aria-label="View">
                {(["front", "back"] as const).map((v) => (
                  <button key={v} role="radio" aria-checked={view === v} className={view === v ? "on" : ""} onClick={() => setView(v)}>
                    {v.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="sizes" role="radiogroup" aria-label="Size">
                {SIZES.map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} className={size === s ? "on" : ""} onClick={() => setSize(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="detail-cta">
                <button
                  className="select-btn"
                  disabled={size === null}
                  onClick={() => size && addToBag(`${current.name} (size ${size})`, `${current.name} · size ${size} added to your bag`)}
                >
                  {size ? `ADD SIZE ${size} TO BAG` : "SELECT A SIZE"}
                </button>
                <WishButton name={current.name} />
              </div>
              <button className="avail-link" onClick={() => setAvail((a) => !a)} aria-expanded={avail}>
                SEE AVAILABILITY
              </button>
              {avail && <p className="avail-note">In stock at NOOLAM Kanchipuram · ships in 3–5 days</p>}
            </div>
          </div>
        )}
      </div>

      <div className="rack-foot">
        <span>EXPLORE THE COLLECTION · {count} PIECES</span>
        <span>STUDIO IMAGERY · DEMO COLLECTION</span>
      </div>
    </section>
  );
}
