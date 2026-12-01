import fs from "node:fs";
import path from "node:path";
import { Providers } from "@/components/store";
import { Motion } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { SixMoods } from "@/components/SixMoods";
import { TryTheLook } from "@/components/TryTheLook";
import { PickASilk } from "@/components/PickASilk";
import { TheRack } from "@/components/TheRack";
import { MuseFilm } from "@/components/MuseFilm";
import { MuseReels } from "@/components/MuseReels";
import { Bridal } from "@/components/Bridal";
import { TheWeave } from "@/components/TheWeave";

const MEDIA = /\.(jpe?g|png|webp|avif|gif|mp4|webm)$/i;

/** Maps "images/rack/foo" -> "/images/rack/foo.jpg" for every real file in /public. */
function scanAssets(): Record<string, string> {
  const root = path.join(process.cwd(), "public");
  const out: Record<string, string> = {};
  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (MEDIA.test(e.name)) {
        const rel = path.relative(root, full).split(path.sep).join("/");
        out[rel.replace(MEDIA, "")] = "/" + rel;
      }
    }
  };
  walk(path.join(root, "images"));
  walk(path.join(root, "videos"));
  return out;
}

export default function Home() {
  return (
    <Providers assets={scanAssets()}>
      <Motion />
      <Navbar />
      <main>
        <Hero />
        <SixMoods />
        <TryTheLook />
        <PickASilk />
        <TheRack />
        <MuseFilm />
        <MuseReels />
        <Bridal />
        <TheWeave />
      </main>
      <Ticker />
    </Providers>
  );
}
