"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Bag, Close, Heart, Lotus, Menu } from "./icons";
import { scrollToId } from "./Motion";
import { useStore } from "./store";

const LINKS = [
  ["home", "Home"],
  ["try", "Try the Look"],
  ["silk", "Pick a Silk"],
  ["rack", "The Rack"],
  ["muse", "The Muse"],
  ["bridal", "Bridal"],
  ["weave", "The Weave"],
] as const;

export { scrollToId };

export function Navbar() {
  const { bag, wish, notify } = useStore();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    // Cheap: reading scrollY never forces layout, and React skips the render when the value is unchanged.
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // The section crossing a line 40% down the viewport is the active one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav!);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-nav]").forEach((m) => io.observe(m));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (bag.length) setBump((b) => b + 1);
  }, [bag.length]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <div className="nav-pill">
        <a className="logo" href="#home" onClick={(e) => (e.preventDefault(), go("home"))} aria-label="NOOLAM home">
          <Lotus size={26} className="logo-lotus" />
          <span className="logo-word">NOOLAM</span>
          <span className="logo-sub">KANCHIPURAM SILK</span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "true" : undefined}
              onClick={(e) => (e.preventDefault(), go(id))}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" aria-label={`Wishlist, ${wish.size} items`} onClick={() => notify(wish.size ? `${wish.size} piece${wish.size > 1 ? "s" : ""} in your wishlist` : "Your wishlist is empty, tap a heart to save a silk")}>
            <Heart size={18} />
            {wish.size > 0 && <span className="count">{wish.size}</span>}
          </button>
          <button className="icon-btn" aria-label={`Bag, ${bag.length} items`} onClick={() => notify(bag.length ? `${bag.length} piece${bag.length > 1 ? "s" : ""} in your bag` : "Your bag is empty")}>
            <Bag size={18} />
            {bag.length > 0 && (
              <span className="count bump" key={bump}>
                {bag.length}
              </span>
            )}
          </button>
          <a className="btn btn-maroon btn-store" href="#weave" onClick={(e) => (e.preventDefault(), go("weave"))}>
            Visit the Store
            <span className="btn-dot">
              <ArrowRight size={16} />
            </span>
          </a>
          <button className="icon-btn menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <Close size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav className="nav-sheet" aria-label="Sections">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={(e) => (e.preventDefault(), go(id))}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
