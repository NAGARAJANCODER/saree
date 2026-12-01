"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

/* ------------------------------ Optional assets ----------------------------- */

const AssetCtx = createContext<Record<string, string>>({});

/** Returns the public URL for an asset key like "images/rack/x" if that file exists. */
export function useAsset(key?: string) {
  const map = useContext(AssetCtx);
  return key ? map[key] : undefined;
}

/** The whole asset map, for checking many keys at once. */
export function useAssets() {
  return useContext(AssetCtx);
}

/**
 * Shows a real photo if one exists in /public (served resized by next/image from the 4K master),
 * otherwise the drawn fallback. The parent must be positioned.
 */
export function Photo({
  k,
  alt,
  className,
  children,
  sizes = "50vw",
  eager = false,
}: {
  k: string;
  alt: string;
  className?: string;
  children: React.ReactNode;
  sizes?: string;
  eager?: boolean;
}) {
  const src = useAsset(k);
  if (!src) return <>{children}</>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={80}
      className={className}
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}

/* ------------------------------- Bag & wishlist ----------------------------- */

interface Store {
  bag: string[];
  wish: Set<string>;
  addToBag: (names: string | string[], label?: string) => void;
  toggleWish: (name: string) => void;
  isWished: (name: string) => boolean;
  notify: (msg: string) => void;
}

const StoreCtx = createContext<Store | null>(null);

export function useStore() {
  const s = useContext(StoreCtx);
  if (!s) throw new Error("useStore outside provider");
  return s;
}

export function Providers({ assets, children }: { assets: Record<string, string>; children: React.ReactNode }) {
  const [bag, setBag] = useState<string[]>([]);
  const [wish, setWish] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{ msg: string; n: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notify = useCallback((msg: string) => {
    setToast((t) => ({ msg, n: (t?.n ?? 0) + 1 }));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addToBag = useCallback(
    (names: string | string[], label?: string) => {
      const list = Array.isArray(names) ? names : [names];
      setBag((b) => [...b, ...list]);
      notify(label ?? `${list[0]} added to your bag`);
    },
    [notify],
  );

  const toggleWish = useCallback(
    (name: string) => {
      setWish((w) => {
        const next = new Set(w);
        if (next.has(name)) next.delete(name);
        else next.add(name);
        return next;
      });
    },
    [],
  );

  const store = useMemo<Store>(
    () => ({ bag, wish, addToBag, toggleWish, isWished: (n) => wish.has(n), notify }),
    [bag, wish, addToBag, toggleWish, notify],
  );

  return (
    <AssetCtx.Provider value={assets}>
      <StoreCtx.Provider value={store}>
        {children}
        <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite" key={toast?.n}>
          {toast?.msg}
        </div>
      </StoreCtx.Provider>
    </AssetCtx.Provider>
  );
}

/** Heart button wired to the wishlist. */
export function WishButton({ name, className = "" }: { name: string; className?: string }) {
  const { isWished, toggleWish, notify } = useStore();
  const on = isWished(name);
  return (
    <button
      type="button"
      className={`wish ${on ? "on" : ""} ${className}`}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={(e) => {
        e.stopPropagation();
        toggleWish(name);
        notify(on ? `Removed from wishlist` : `Saved to wishlist`);
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.9} aria-hidden>
        <path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5C19 15.6 12 20 12 20Z" />
      </svg>
    </button>
  );
}
