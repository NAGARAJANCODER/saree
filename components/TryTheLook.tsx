"use client";

import { useEffect, useRef, useState } from "react";
import { inr, looks } from "@/lib/data";
import { SareeFigure } from "./art/figure";
import { PieceThumb } from "./art/thumbs";
import { ArrowLeft, ArrowRight, Cart, Plus } from "./icons";
import { Photo, useStore, WishButton } from "./store";

const KIND_LABEL = { saree: "SAREE", blouse: "BLOUSE", choker: "NECKLACE", jhumkas: "EARRINGS", ottiyanam: "RINGS", bangles: "BANGLES" };

export function TryTheLook() {
  const n = looks.length;
  const [pos, setPos] = useState(6);
  const [dragging, setDragging] = useState(false);
  const [spacing, setSpacing] = useState(260);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; pos: number; moved: boolean } | null>(null);
  const wheelLock = useRef(0);
  const { addToBag } = useStore();

  const active = Math.min(n - 1, Math.max(0, Math.round(pos)));
  const look = looks[active];
  const total = look.pieces.reduce((s, p) => s + p.price, 0);
  const bundle = Math.round((total * 0.9) / 100) * 100;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSpacing(Math.max(150, Math.min(300, e.contentRect.width * 0.24))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (i: number) => setPos(Math.max(0, Math.min(n - 1, i)));

  const moved = useRef(false);
  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, pos, moved: false };
    moved.current = false;
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = moved.current = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) setPos(Math.max(-0.4, Math.min(n - 0.6, d.pos - dx / spacing)));
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    setPos((p) => Math.max(0, Math.min(n - 1, Math.round(p))));
  };
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
    const now = Date.now();
    if (now - wheelLock.current < 420) return;
    wheelLock.current = now;
    go(active + (e.deltaX > 0 ? 1 : -1));
  };

  return (
    <section id="try" data-nav="try" className="try" aria-labelledby="try-title">
      <div className="try-stage-wrap">
        <div className="try-head">
          <p className="eyebrow">STYLED HEAD TO TOE</p>
          <h2 id="try-title" className="display">
            Try the <span className="maroon">Look.</span>
          </h2>
          <p className="lede">Eight looks, styled head to toe. Tap a look to see the pieces.</p>
        </div>

        <div
          ref={stage}
          className={`try-stage ${dragging ? "dragging" : ""}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onWheel={onWheel}
          tabIndex={0}
          role="listbox"
          aria-label="Looks carousel. Use left and right arrow keys."
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(active + 1);
            if (e.key === "ArrowLeft") go(active - 1);
          }}
        >
          {looks.map((l, i) => {
            const o = i - pos;
            const a = Math.abs(o);
            if (a > 3.6) return null;
            return (
              <div
                key={l.name}
                className="model"
                role="option"
                aria-selected={i === active}
                aria-label={l.name}
                style={{
                  transform: `translateX(calc(-50% + ${o * spacing}px)) scale(${1 - Math.min(a, 3) * 0.09})`,
                  filter: a > 0.6 ? `blur(${Math.min(4, (a - 0.55) * 2.6).toFixed(1)}px)` : "none",
                  opacity: Math.max(0.15, 1 - a * 0.16),
                  zIndex: 10 - Math.round(a),
                }}
                onClick={() => {
                  if (!moved.current) go(i);
                }}
              >
                <Photo k={l.img} alt={`${l.name} look`} className="model-img" sizes="(max-width: 1120px) 60vw, 28vw" eager={Math.abs(o) < 1.5}>
                  <SareeFigure className="model-img" silk={l.silk} blouse={l.blouse} skin={l.skin} pose={i % 2 ? 1 : 0} />
                </Photo>
              </div>
            );
          })}
        </div>

        <div className="try-foot">
          <button className="ghost-arrow" onClick={() => go(active - 1)} aria-label="Previous look" disabled={active === 0}>
            <ArrowLeft size={20} />
          </button>
          <div className="try-progress">
            <div className="track">
              <span style={{ width: `${100 / n}%`, transform: `translateX(${active * 100}%)` }} />
            </div>
            <p aria-live="polite">
              {active + 1} of {n} · {look.name}
            </p>
          </div>
          <span className="hint">
            <span className="hint-dot" /> Scroll or drag
          </span>
          <button className="ghost-arrow" onClick={() => go(active + 1)} aria-label="Next look" disabled={active === n - 1}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <aside className="look-panel" aria-label={`Pieces in the ${look.name} look`}>
        <p className="panel-title">In this look</p>
        <ul className="pieces" key={look.name}>
          {look.pieces.map((p, i) => (
            <li key={p.name} className="piece" style={{ animationDelay: `${i * 45}ms` }}>
              <div className="piece-thumb">
                <span className="piece-no">{i + 1}</span>
                <Photo k={p.img} alt={p.name} className="cover" sizes="80px">
                  <PieceThumb kind={p.kind} silk={look.silk} blouse={look.blouse} />
                </Photo>
              </div>
              <div className="piece-info">
                <p className="piece-kind">NOOLAM · {KIND_LABEL[p.kind]}</p>
                <p className="piece-name">{p.name}</p>
                <p className="piece-price">{inr(p.price)}</p>
              </div>
              <div className="piece-actions">
                <WishButton name={p.name} />
                <button className="plus-btn" aria-label={`Add ${p.name} to bag`} onClick={() => addToBag(p.name)}>
                  <Plus size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="bundle">
          <div>
            <p className="bundle-title">Complete the look</p>
            <p className="bundle-sub">Bundle all {look.pieces.length} pieces · save 10%</p>
          </div>
          <p className="bundle-price">
            <s>{inr(total)}</s> {inr(bundle)}
          </p>
        </div>
        <div className="bundle-cta">
          <button
            className="btn btn-maroon btn-lg"
            onClick={() => addToBag(look.pieces.map((p) => p.name), `The ${look.name} look (${look.pieces.length} pieces) is in your bag`)}
          >
            Add full look to bag
            <span className="btn-dot">
              <Cart size={16} />
            </span>
          </button>
          <WishButton name={`${look.name} look`} className="lg" />
        </div>
      </aside>
    </section>
  );
}
