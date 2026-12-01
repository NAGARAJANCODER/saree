"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Showroom } from "./art/showroom";
import { ArrowUpRight } from "./icons";
import { scrollToId } from "./Navbar";
import { Photo, useAsset } from "./store";

/** Text and CTAs start fading in at this point of the scroll (0..1). */
const REVEAL_AT = 0.62;
/** The film finishes here; the rest of the pinned scroll holds the final frame so the headline can be read. */
const FILM_END = 0.88;
/** The silk opening (first SILK_T seconds of film) plays quickly, over only the first SILK_P of the scroll. */
const SILK_P = 0.1;
const SILK_T = 2.3;

/** Scroll progress (0..1) -> film time: a quick silk reveal, then a slower glide to the model. */
function filmTime(p: number, dur: number) {
  const end = dur - 0.05;
  if (p <= SILK_P) return (p / SILK_P) * SILK_T;
  return SILK_T + Math.min(1, (p - SILK_P) / (FILM_END - SILK_P)) * (end - SILK_T);
}

/**
 * Scroll-scrubbed hero film. The section is tall; its inner stage is sticky, and scroll progress
 * through the section drives the video's currentTime (eased, so it glides rather than steps).
 * The video is encoded with a keyframe on every frame, so seeking to any point is instant.
 */
function useScrub(section: React.RefObject<HTMLElement | null>, video: React.RefObject<HTMLVideoElement | null>, enabled: boolean) {
  useEffect(() => {
    const sec = section.current;
    const v = video.current;
    if (!enabled || !sec || !v) return;

    let top = 0;
    let range = 1;
    let dur = 0;
    let shown = -1;
    let lastP = -1;
    let revealed = false;
    let raf = 0;
    let running = false;

    const measure = () => {
      top = sec.getBoundingClientRect().top + window.scrollY;
      range = Math.max(1, sec.offsetHeight - window.innerHeight);
    };
    const onMeta = () => {
      dur = v.duration || 0;
    };

    // iOS only allows seeking after the (muted) video has started once.
    v.muted = true;
    v.play()
      .then(() => v.pause())
      .catch(() => {});
    if (v.readyState >= 1) onMeta();
    v.addEventListener("loadedmetadata", onMeta);

    const seek = (t: number) => {
      const fast = (v as HTMLVideoElement & { fastSeek?: (t: number) => void }).fastSeek;
      if (fast) fast.call(v, t);
      else v.currentTime = t;
    };

    const tick = () => {
      const p = Math.min(1, Math.max(0, (window.scrollY - top) / range));
      if (Math.abs(p - lastP) > 0.0005) {
        sec.style.setProperty("--p", p.toFixed(4));
        lastP = p;
        const r = p >= REVEAL_AT;
        if (r !== revealed) {
          revealed = r;
          sec.classList.toggle("revealed", r);
        }
      }
      if (dur) {
        const target = filmTime(p, dur);
        // ease toward the target so fast wheel flicks still glide frame to frame
        const next = shown < 0 ? target : shown + (target - shown) * 0.16;
        if (Math.abs(next - shown) > 1 / 96 && !v.seeking) {
          shown = next;
          seek(next);
        }
      }
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // only run the loop while the hero is on screen
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(sec);
    measure();
    window.addEventListener("resize", measure);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", measure);
      v.removeEventListener("loadedmetadata", onMeta);
    };
  }, [section, video, enabled]);
}

export function Hero() {
  const film = useAsset("videos/hero");
  const film720 = useAsset("videos/hero-720");
  const start = useAsset("images/hero/hero-start");
  const end = useAsset("images/hero/hero-end");
  const [reduce, setReduce] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const scrub = Boolean(film) && !reduce;
  useScrub(sectionRef, videoRef, scrub);

  return (
    <section
      ref={sectionRef}
      id="home"
      data-nav="home"
      className={`hero ${film ? "has-video" : ""} ${scrub ? "scrub" : "revealed"}`}
    >
      <div className="hero-stage">
        <div className="hero-media">
          {scrub && film ? (
            <video ref={videoRef} className="hero-video" poster={start} muted playsInline preload="auto" aria-hidden>
              {film720 && <source src={film720} type="video/mp4" media="(max-width: 900px)" />}
              <source src={film} type="video/mp4" />
            </video>
          ) : film && end ? (
            <Image src={end} alt="" fill sizes="100vw" quality={80} className="hero-video" loading="eager" fetchPriority="high" />
          ) : (
            <Photo k="images/hero/showroom" alt="A woman in a red silk saree seated at a carved stone temple" className="hero-img" sizes="100vw" eager>
              <Showroom className="hero-img" />
            </Photo>
          )}
          <div className="hero-shade" />
        </div>

        {scrub && (
          <div className="scroll-cue" aria-hidden>
            <span>Scroll to step inside</span>
            <span className="scroll-cue-line" />
          </div>
        )}

        <div className="hero-content">
          <p className="badge">
            <span className="badge-dot" /> KANCHIPURAM · PURE ZARI · HANDWOVEN SILK
          </p>
          <h1>Woven for the Divine.</h1>
          <p className="hero-lede">
            NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk in heritage colours, bordered in real zari
            and finished by hand.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-maroon btn-lg" onClick={() => scrollToId("try")}>
              Try the Look
              <span className="btn-dot">
                <ArrowUpRight size={16} />
              </span>
            </button>
            <button className="btn btn-white btn-lg" onClick={() => scrollToId("rack")}>
              Browse the Rack
              <span className="btn-dot soft">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
