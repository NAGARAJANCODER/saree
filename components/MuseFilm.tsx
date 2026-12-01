"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { lifestyleLeft, lifestyleRight, type Lifestyle } from "@/lib/data";
import { SareeFigure } from "./art/figure";
import { Scene } from "./art/scene";
import { useSvgId } from "./art/silk";
import { ArrowUpRight, Speaker } from "./icons";
import { scrollToId } from "./Navbar";
import { Photo, useAsset, useStore } from "./store";

function Column({ items, dir }: { items: Lifestyle[]; dir: "up" | "down" }) {
  const list = [...items, ...items];
  return (
    <div className="film-col" aria-hidden>
      <div className={`film-col-track ${dir}`}>
        {list.map((l, i) => (
          <div key={i} className={`life-card h${i % 3}`}>
            <Photo k={l.img} alt="" className="cover" sizes="260px" eager>
              <Scene scene={l.scene} silk={l.silk} blouse={l.blouse} skin={l.skin} className="cover" pose={i % 2 ? 1 : 0} zoom={0.92} />
            </Photo>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Drawn stand-in for the brand film: a slow, swaying mid-shot in an old-city lane. */
function FilmArt() {
  const id = useSvgId("fa");
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="film-media" aria-hidden>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" x2="1">
          <stop offset="0%" stopColor="#6e5a4a" />
          <stop offset="50%" stopColor="#9a8670" />
          <stop offset="100%" stopColor="#5a4a3c" />
        </linearGradient>
        <filter id={`${id}blur`}>
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <radialGradient id={`${id}leak`} cx="80%" cy="20%" r="60%">
          <stop offset="0%" stopColor="#ffb86a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffb86a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}vig`} r="75%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
        </radialGradient>
      </defs>
      <g className="film-kb">
        <rect width={1600} height={900} fill={`url(#${id}bg)`} />
        <g filter={`url(#${id}blur)`} opacity={0.85}>
          <path d="M80 900 L80 300 Q80 150 260 130 Q440 150 440 300 L440 900Z" fill="#4a3a2e" />
          <path d="M1100 900 L1100 260 Q1100 110 1290 90 Q1480 110 1480 260 L1480 900Z" fill="#3e3026" />
          <rect x={1160} y={300} width={260} height={600} fill="#2a4a3a" opacity={0.6} />
          <rect x={0} y={0} width={1600} height={120} fill="#c8b8a0" />
          <rect x={540} y={200} width={160} height={220} fill="#5a4a3a" />
        </g>
        <g className="film-sway">
          <SareeFigure
            silk={{ body: "#b8122a", accent: "#e8b53a", pattern: "plain" }}
            blouse="#b8122a"
            skin="#c48a60"
            pose={1}
            x={560}
            y={-90}
            width={580}
            height={1510}
          />
        </g>
      </g>
      <rect width={1600} height={900} fill={`url(#${id}leak)`} className="film-leak" />
      <rect width={1600} height={900} fill={`url(#${id}vig)`} />
    </svg>
  );
}

export function MuseFilm() {
  const video = useAsset("videos/muse-film");
  const poster = useAsset("images/muse/film-poster");
  const [muted, setMuted] = useState(true);
  const ref = useRef<HTMLVideoElement>(null);
  const { notify } = useStore();

  const toggleSound = () => {
    if (!video) {
      notify("Add public/videos/muse-film.mp4 to play the brand film with sound");
      return;
    }
    const v = ref.current;
    if (!v) return;
    v.muted = !muted;
    if (v.paused) v.play().catch(() => {});
    setMuted(!muted);
  };

  return (
    <section id="muse" data-nav="muse" className="film" aria-labelledby="film-title">
      <Column items={lifestyleLeft} dir="up" />

      <div className="film-center">
        <p className="eyebrow gold center">THE MUSE FILM</p>
        <h2 id="film-title" className="display center">
          Feel the <span className="grad-maroon-gold">drape</span>
        </h2>
        <div className="film-frame">
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
          <div className="film-screen">
            {video ? (
              <video ref={ref} className="film-media" src={video} poster={poster} autoPlay muted loop playsInline />
            ) : poster ? (
              <Image src={poster} alt="Three women in silk sarees on a balcony above misty hills" fill sizes="(max-width: 1120px) 100vw, 880px" quality={80} className="film-media film-still" />
            ) : (
              <FilmArt />
            )}
            <button className="sound-pill" onClick={toggleSound} aria-pressed={!muted}>
              <Speaker size={14} muted={muted} /> {muted ? "SOUND OFF" : "SOUND ON"}
            </button>
          </div>
        </div>
        <button className="btn btn-maroon btn-lg glow" onClick={() => scrollToId("rack")}>
          Purchase the Collection
          <span className="btn-dot">
            <ArrowUpRight size={16} />
          </span>
        </button>
      </div>

      <Column items={lifestyleRight} dir="down" />
    </section>
  );
}
