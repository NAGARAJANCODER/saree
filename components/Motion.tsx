"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let lenis: Lenis | null = null;

/** Smoothly scroll to a section id (falls back to native smooth scroll). */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Freeze / release page scrolling (used by full-screen overlays). */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Page-wide motion controller:
 * - Lenis inertial smooth scrolling (skipped for reduced-motion users)
 * - marks offscreen sections so their animations pause (see [data-offscreen] in globals.css)
 * - adds `is-scrolling` to <html> while scrolling so hover effects don't fire under a moving page
 */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      lenis = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 1, smoothWheel: true, anchors: true });
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.removeAttribute("data-offscreen");
          else e.target.setAttribute("data-offscreen", "");
        }
      },
      { rootMargin: "200px 0px" },
    );
    document.querySelectorAll("main > section").forEach((s) => io.observe(s));

    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let scrolling = false;
    const onScroll = () => {
      if (!scrolling) {
        scrolling = true;
        root.classList.add("is-scrolling");
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        scrolling = false;
        root.classList.remove("is-scrolling");
      }, 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
