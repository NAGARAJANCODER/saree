"use client";

import { useRef, useState } from "react";
import { bridal, inr } from "@/lib/data";
import { Scene } from "./art/scene";
import { ArrowLeft, ArrowRight } from "./icons";
import { Photo, useStore, WishButton } from "./store";

export function Bridal() {
  const n = bridal.length;
  const [cur, setCur] = useState(3);
  const touch = useRef<number | null>(null);
  const { addToBag } = useStore();
  const b = bridal[cur];
  const price = b.off ? Math.round((b.price * (1 - b.off / 100)) / 100) * 100 : b.price;
  const go = (i: number) => setCur(Math.max(0, Math.min(n - 1, i)));

  return (
    <section id="bridal" data-nav="bridal" className="section bridal" aria-labelledby="bridal-title">
      <div className="section-head center">
        <p className="eyebrow">FOR THE MUHURTHAM AND EVERY VOW AFTER</p>
        <h2 id="bridal-title" className="display">
          The Bridal <span className="maroon">Collection</span>
        </h2>
      </div>

      <div
        className="bridal-stage"
        tabIndex={0}
        aria-label="Bridal sarees. Use arrow keys to browse."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(cur + 1);
          if (e.key === "ArrowLeft") go(cur - 1);
        }}
        onPointerDown={(e) => (touch.current = e.clientX)}
        onPointerUp={(e) => {
          if (touch.current === null) return;
          const dx = e.clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
        }}
      >
        {bridal.map((item, i) => {
          const o = i - cur;
          const a = Math.abs(o);
          return (
            <button
              key={item.name}
              className={`bride ${o === 0 ? "centre" : ""}`}
              style={{
                transform: `translateX(calc(-50% + ${o * 17.5}vw)) translateX(${-Math.sign(o) * a * a * 0.9}vw) translateY(${a * a * 10 + a * 18}px) rotate(${o * 11}deg) scale(${1 - a * 0.1})`,
                zIndex: 10 - a,
                opacity: a > 3 ? 0 : 1 - a * 0.14,
              }}
              onClick={() => go(i)}
              aria-label={`${item.name}, ${inr(item.price)}`}
              aria-current={o === 0}
              tabIndex={-1}
            >
              <span className="bride-window">
                <Photo k={item.img} alt={item.name} className="cover" sizes="(max-width: 720px) 230px, 330px">
                  <Scene scene={item.scene} silk={item.silk} blouse={item.blouse} skin={item.skin} className="cover" zoom={0.74} pose={i % 2 ? 1 : 0} />
                </Photo>
                {o !== 0 && <span className="bride-fade" />}
              </span>
              {item.off && <span className="tag">−{item.off}%</span>}
            </button>
          );
        })}
      </div>

      <div className="bridal-info" aria-live="polite">
        <h3>{b.name}</h3>
        <p className="bridal-meta">
          {b.fabric} · {b.pallu}
        </p>
        <p className="bridal-price">
          {b.off && <s>{inr(b.price)}</s>} {inr(price)}
        </p>
        <div className="bridal-ctas">
          <button className="round-btn" onClick={() => go(cur - 1)} aria-label="Previous saree" disabled={cur === 0}>
            <ArrowLeft size={18} />
          </button>
          <button className="btn btn-maroon btn-cart" onClick={() => addToBag(b.name)}>
            Add to cart
          </button>
          <WishButton name={b.name} />
          <button className="round-btn" onClick={() => go(cur + 1)} aria-label="Next saree" disabled={cur === n - 1}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
