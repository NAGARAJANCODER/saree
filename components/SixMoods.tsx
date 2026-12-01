"use client";

import { moods } from "@/lib/data";
import { Scene } from "./art/scene";
import { Photo } from "./store";

// Gopuram arch, normalised to a 1 x 1 box (clipPathUnits="objectBoundingBox").
const ARCH =
  "M0 1 L0 .394 L.056 .394 L.056 .339 L.122 .339 C.122 .242 .389 .182 .5 .042 C.611 .182 .878 .242 .878 .339 L.944 .339 L.944 .394 L1 .394 L1 1 Z";

export function SixMoods() {
  return (
    <section id="moods" className="section moods" aria-labelledby="moods-title">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <clipPath id="gopuram" clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>

      <div className="section-head split">
        <div>
          <p className="eyebrow">THE NOOLAM ARCHIVE</p>
          <h2 id="moods-title" className="display">
            Six Moods. <span className="grad-maroon-gold">Timeless Drapes</span>
          </h2>
        </div>
        <p className="side-note">Woven by hand, worn for a lifetime. Six silk stories, from quiet mornings to festive evenings.</p>
      </div>

      <ul className="arches">
        {moods.map((m) => (
          <li key={m.name} className="arch">
            <svg className="arch-finial" viewBox="0 0 20 30" aria-hidden>
              <circle cx="10" cy="4" r="2.2" fill="#c9973f" />
              <path d="M10 6 L10 12" stroke="#c9973f" strokeWidth="1.6" />
              <path d="M4 18 Q10 8 16 18 Z" fill="#c9973f" />
              <rect x="5" y="18" width="10" height="3" rx="1" fill="#c9973f" />
              <path d="M10 21 L10 30" stroke="#c9973f" strokeWidth="1.2" />
            </svg>
            <div className="arch-frame">
              <div className="arch-window">
                <Photo k={m.img} alt={`${m.name} saree mood`} className="cover" sizes="(max-width: 720px) 45vw, (max-width: 1120px) 30vw, 16vw">
                  <Scene scene={m.scene} silk={m.silk} blouse={m.blouse} skin={m.skin} className="cover" zoom={0.9} />
                </Photo>
              </div>
              <svg className="arch-line" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden>
                <path d={ARCH} vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className="arch-line inner" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden>
                <path d={ARCH} vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <p className="arch-label">{m.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
