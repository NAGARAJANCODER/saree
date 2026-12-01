"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { lockScroll } from "./Motion";
import { reels, type Reel } from "@/lib/data";
import { Scene } from "./art/scene";
import { ChevronLeft, ChevronRight, Close, Pause, Play } from "./icons";
import { Photo, useAsset } from "./store";

const STEP_SECONDS = 6;
const mod = (a: number, n: number) => ((a % n) + n) % n;

function ReelArt({ reel, className, sizes = "260px" }: { reel: Reel; className?: string; sizes?: string }) {
  return (
    <Photo k={reel.img} alt={reel.title} className={className} sizes={sizes}>
      <Scene scene={reel.scene} silk={reel.silk} blouse={reel.blouse} skin={reel.skin} className={className} zoom={0.94} pose={1} />
    </Photo>
  );
}

function Fullscreen({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  const video = useAsset(reel.video);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    lockScroll(true);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [onClose]);
  return createPortal(
    <div className="reel-full" role="dialog" aria-modal="true" aria-label={`Reel ${reel.no}: ${reel.title}`} onClick={onClose}>
      <div className="reel-full-card" onClick={(e) => e.stopPropagation()}>
        {video ? <video src={video} autoPlay controls playsInline className="cover" /> : <ReelArt reel={reel} className="cover kb" sizes="(max-width: 720px) 92vw, 520px" />}
        <div className="reel-shade" />
        <div className="reel-text">
          <p className="reel-fabric">{reel.fabric.toUpperCase()}</p>
          <p className="reel-title">{reel.title}</p>
          <p className="reel-place">{reel.place}</p>
          {!video && <p className="reel-hint">Add public/{reel.video}.mp4 to play this reel with sound.</p>}
        </div>
        <button className="reel-close" onClick={onClose} aria-label="Close reel">
          <Close size={18} />
        </button>
      </div>
    </div>,
    document.body,
  );
}

export function MuseReels() {
  const n = reels.length;
  const [cur, setCur] = useState(3);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [full, setFull] = useState<Reel | null>(null);
  const [cardW, setCardW] = useState(232);

  useEffect(() => {
    const fit = () => setCardW(Math.max(150, Math.min(240, window.innerWidth * 0.15)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const slots = [];
  for (let o = -4; o <= 4; o++) slots.push(cur + o);

  return (
    <section id="reels" data-nav="muse" className="section reels" aria-labelledby="reels-title">
      <div className="section-head split">
        <div>
          <p className="eyebrow">THE MUSE REELS</p>
          <h2 id="reels-title" className="display">
            Silk, <span className="gold">in</span> <span className="maroon">motion.</span>
          </h2>
        </div>
        <div className="reels-side">
          <p className="side-note">
            Five drapes filmed the way they are lived in — lamp rooms, temple lanes, a morning by the sea. Tap the centre reel to
            watch it full screen, with sound.
          </p>
          <div className="reel-controls">
            <button className="round-btn" onClick={() => setCur((c) => c - 1)} aria-label="Previous reel">
              <ChevronLeft size={18} />
            </button>
            <button className="round-btn dark" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play reels" : "Pause reels"}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button className="round-btn" onClick={() => setCur((c) => c + 1)} aria-label="Next reel">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        className="reel-stage"
        style={{ height: cardW * 1.86 + 60 }}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {slots.map((slot) => {
          const o = slot - cur;
          const a = Math.abs(o);
          const reel = reels[mod(slot, n)];
          const centre = o === 0;
          return (
            <article
              key={slot}
              className={`reel ${centre ? "centre" : ""}`}
              style={{
                width: cardW,
                height: cardW * 1.78,
                transform: `translateX(calc(-50% + ${o * cardW * 1.02 - Math.sign(o) * a * a * cardW * 0.07}px)) translateY(-50%) perspective(1200px) rotateY(${-o * 13}deg) scale(${1 - Math.min(a, 5) * 0.13})`,
                zIndex: 20 - a,
                opacity: a >= 5 ? 0 : 1,
              }}
              onClick={() => (centre ? setFull(reel) : setCur(slot))}
              aria-label={`Reel ${reel.no}, ${reel.title}, ${reel.place}`}
            >
              <ReelArt reel={reel} className="cover" />
              <div className="reel-shade" />
              <div className="reel-top">
                <span className="reel-pill">
                  <span className={`reel-dot ${centre ? "live" : ""}`} /> REEL {reel.no}
                </span>
                <span className="reel-pill">{reel.duration}</span>
              </div>
              {centre && (
                <button className="reel-play" aria-label={`Play ${reel.title} full screen`}>
                  <Play size={20} />
                </button>
              )}
              <div className="reel-text">
                <p className="reel-fabric">{reel.fabric.toUpperCase()}</p>
                <p className="reel-title">{reel.title}</p>
                <p className="reel-place">{reel.place}</p>
                {centre && (
                  <div className="reel-progress">
                    <span
                      key={cur}
                      style={{ animationDuration: `${STEP_SECONDS}s`, animationPlayState: paused || hovering || full ? "paused" : "running" }}
                      onAnimationEnd={() => setCur((c) => c + 1)}
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {full && <Fullscreen reel={full} onClose={() => setFull(null)} />}
    </section>
  );
}
