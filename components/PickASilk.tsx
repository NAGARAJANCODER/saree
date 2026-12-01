"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { inr, pickSilks } from "@/lib/data";
import { SareeFigure } from "./art/figure";
import { Plus } from "./icons";
import { Photo, useAssets, useStore, WishButton } from "./store";

interface Flyer {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}

export function PickASilk() {
  const n = pickSilks.length;
  const [pos, setPos] = useState(3);
  const [cardW, setCardW] = useState(300);
  const [dragging, setDragging] = useState(false);
  const [poked, setPoked] = useState<{ i: number; k: number } | null>(null);
  const [flyers, setFlyers] = useState<Flyer[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; pos: number; moved: boolean } | null>(null);
  const moved = useRef(false);
  const { addToBag } = useStore();
  const assets = useAssets();
  const photos = pickSilks.map((s) => Boolean(assets[s.img]));

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCardW(Math.max(210, Math.min(310, e.contentRect.width * 0.2))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const spacing = cardW * 1.06;

  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, pos, moved: false };
    moved.current = false;
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = moved.current = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) setPos(Math.max(-0.3, Math.min(n - 0.7, d.pos - dx / spacing)));
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) {
      setDragging(false);
      setPos((p) => Math.max(0, Math.min(n - 1, Math.round(p))));
    }
  };

  const tilt = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${px * 16}deg`);
    el.style.setProperty("--rx", `${-py * 12}deg`);
    el.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  };
  const untilt = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  const drop = (e: React.MouseEvent, i: number) => {
    e.stopPropagation();
    const s = pickSilks[i];
    const name = `${s.title.join(" ")} saree`.replace(/\b\w+/g, (w) => w[0] + w.slice(1).toLowerCase());
    addToBag(name);
    const from = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const bagBtn = document.querySelector(".nav-actions .icon-btn:nth-of-type(2)")?.getBoundingClientRect();
    const id = Date.now();
    const x = from.left + from.width / 2;
    const y = from.top + from.height / 2;
    setFlyers((f) => [
      ...f,
      { id, x, y, dx: bagBtn ? bagBtn.left + bagBtn.width / 2 - x : 0, dy: bagBtn ? bagBtn.top + bagBtn.height / 2 - y : -400, color: s.silk.body },
    ]);
    setTimeout(() => setFlyers((f) => f.filter((q) => q.id !== id)), 900);
  };

  return (
    <section id="silk" data-nav="silk" className="section silks" aria-labelledby="silk-title">
      <div className="section-head split">
        <h2 id="silk-title" className="display">
          Pick a <span className="maroon">Silk</span>
        </h2>
        <p className="side-note">
          Tilt a card, press it, poke the silk. Hit{" "}
          <span className="inline-plus" aria-hidden>
            <Plus size={12} />
          </span>{" "}
          to drop a saree into your bag.
        </p>
      </div>

      <div
        ref={stage}
        className={`silk-stage ${dragging ? "dragging" : ""}`}
        style={{ height: cardW * 1.5 + 120 }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        tabIndex={0}
        aria-label="Silk cards. Drag sideways or use arrow keys."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setPos((p) => Math.min(n - 1, Math.round(p) + 1));
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, Math.round(p) - 1));
        }}
      >
        {pickSilks.map((s, i) => {
          const o = i - pos;
          const name = s.title.join(" ");
          return (
            <article
              key={name}
              className="silk-slot"
              style={{
                width: cardW,
                height: cardW * 1.46,
                transform: `translateX(calc(-50% + ${o * spacing}px)) translateY(${o * o * 15}px) rotate(${o * 4.2}deg)`,
                zIndex: 20 - Math.round(Math.abs(o)),
              }}
              onClick={() => {
                if (!moved.current && Math.round(pos) !== i) setPos(i);
              }}
            >
              <div
                className="silk-card"
                style={{ background: s.card, color: s.ink }}
                onMouseMove={tilt}
                onMouseLeave={untilt}
                aria-label={`${name}, ${inr(s.price)}`}
              >
                <div className="silk-title" style={{ fontSize: cardW * 0.25 }}>
                  <span>{s.title[0]}</span>
                  <span>{s.title[1]}</span>
                </div>
                <div
                  className={`silk-model ${photos[i] ? "has-photo" : ""} ${poked?.i === i ? "poke" : ""}`}
                  key={poked?.i === i ? poked.k : undefined}
                  onClick={() => !moved.current && setPoked({ i, k: Date.now() })}
                >
                  <Photo k={s.img} alt={`${name} saree`} className="silk-model-img" sizes="340px">
                    <SareeFigure className="silk-model-img" silk={s.silk} blouse={s.blouse} skin={s.skin} pose={i % 2 ? 1 : 0} />
                  </Photo>
                </div>
                <span className="silk-sheen" />
                <p className="silk-price">{inr(s.price)}</p>
                <WishButton name={`${name} saree`} className="silk-wish" />
                <button className="silk-plus" aria-label={`Add ${name} to bag`} onClick={(e) => drop(e, i)}>
                  <Plus size={20} />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {flyers.length > 0 &&
        createPortal(
          flyers.map((f) => (
        <span
          key={f.id}
          className="flyer"
          style={{ left: f.x, top: f.y, background: f.color, ["--dx" as string]: `${f.dx}px`, ["--dy" as string]: `${f.dy}px` }}
          aria-hidden
        />
          )),
          document.body,
        )}
    </section>
  );
}
