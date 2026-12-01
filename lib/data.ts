// All NOOLAM catalogue data in one place.
// `img` keys point to optional files in /public (any of .jpg .jpeg .png .webp .avif).
// If a file is missing the site draws the piece in code instead.

export type Pattern = "checks" | "stripes" | "buttis" | "brocade" | "plain" | "temple" | "floral";

export interface Silk {
  body: string;
  accent: string;
  zari?: string;
  pattern: Pattern;
}

export type SceneKind = "palace" | "garden" | "temple" | "marigold" | "studio" | "sea" | "lamp" | "olive";

export const inr = (n: number) => "₹" + new Intl.NumberFormat("en-IN").format(n);

/* ---------------------------------- Ticker --------------------------------- */

export const ticker = [
  ["TRY THE LOOK", "Eight Kanjivaram looks, styled head to toe"],
  ["PURE ZARI", "Silver-core zari woven into every temple border"],
  ["THE RACK", "Browse the full rail of silks"],
  ["BRIDAL", "Heirloom bridal silks for the day that matters"],
  ["THE LOOMS", "Handwoven in Kanchipuram, one saree at a time"],
] as const;

/* -------------------------------- Six moods -------------------------------- */

export interface Mood {
  name: string;
  img: string;
  scene: SceneKind;
  silk: Silk;
  blouse: string;
  skin: string;
}

export const moods: Mood[] = [
  { name: "Wedding Edit", img: "images/moods/wedding-edit", scene: "palace", silk: { body: "#b3243a", accent: "#7a1424", pattern: "brocade" }, blouse: "#2f6b5e", skin: "#c98f66" },
  { name: "Kanchipuram Icons", img: "images/moods/kanchipuram-icons", scene: "olive", silk: { body: "#d1237c", accent: "#1f7a4a", pattern: "checks" }, blouse: "#1f7a4a", skin: "#b9805a" },
  { name: "Banarasi Heirlooms", img: "images/moods/banarasi-heirlooms", scene: "lamp", silk: { body: "#5b2a6e", accent: "#c9a03c", pattern: "floral" }, blouse: "#c9a03c", skin: "#a8724e" },
  { name: "Festive Radiance", img: "images/moods/festive-radiance", scene: "garden", silk: { body: "#e08a1e", accent: "#f2b33d", pattern: "plain" }, blouse: "#e08a1e", skin: "#b07a54" },
  { name: "Zari Signatures", img: "images/moods/zari-signatures", scene: "temple", silk: { body: "#14513f", accent: "#d39a3a", pattern: "buttis" }, blouse: "#b32a4a", skin: "#a8724e" },
  { name: "Bridal Élan", img: "images/moods/bridal-elan", scene: "marigold", silk: { body: "#7aa53a", accent: "#e2552a", pattern: "temple" }, blouse: "#e2552a", skin: "#bd855e" },
];

/* ------------------------------- Try the look ------------------------------ */

export type PieceKind = "saree" | "blouse" | "choker" | "jhumkas" | "ottiyanam" | "bangles";

export interface LookPiece {
  kind: PieceKind;
  name: string;
  price: number;
  img: string;
}

export interface Look {
  name: string;
  img: string;
  silk: Silk;
  blouse: string;
  skin: string;
  pieces: LookPiece[];
}

const piece = (look: string, kind: PieceKind, name: string, price: number): LookPiece => ({
  kind,
  name,
  price,
  img: `images/looks/${look}-${kind}`,
});

const look = (
  slug: string,
  name: string,
  silk: Silk,
  blouse: string,
  skin: string,
  p: [string, number][],
): Look => ({
  name,
  img: `images/looks/${slug}`,
  silk,
  blouse,
  skin,
  pieces: (["saree", "blouse", "choker", "jhumkas", "ottiyanam", "bangles"] as PieceKind[]).map((k, i) =>
    piece(slug, k, p[i][0], p[i][1]),
  ),
});

export const looks: Look[] = [
  look("violet-zari", "Violet Zari", { body: "#3a1f5a", accent: "#c9a03c", pattern: "brocade" }, "#141010", "#b07a54", [
    ["Violet Silk with Brocade Zari Border", 31200], ["Black Velvet Elbow-Sleeve Blouse", 4600], ["Oxidised Silver Pendant Necklace", 6800],
    ["Pearl Cascade Earrings", 3900], ["Gold Finger-Ring Set", 5400], ["Gilt Cuff Bracelet", 3600],
  ]),
  look("mint-tissue", "Mint Tissue", { body: "#bcd8cc", accent: "#d8c98a", pattern: "buttis" }, "#6b6a1e", "#b9805a", [
    ["Mint Tissue Silk with Gold Pallu", 24800], ["Olive Raw-Silk Blouse", 3800], ["Silver Chandbali Statement Set", 5600],
    ["Mirror Chandbali Earrings", 2900], ["Silver Stacking Rings", 2400], ["Thin Silver Kada", 1900],
  ]),
  look("charcoal-silver", "Charcoal Silver", { body: "#2a2a2a", accent: "#c8c8c8", pattern: "stripes" }, "#141010", "#c48a60", [
    ["Charcoal Tissue with Silver Paisley Pallu", 27600], ["Black Velvet Blouse", 4200], ["Triple-Strand Pearl Mala", 7400],
    ["Silver Jhumka Drops", 3400], ["Cocktail Ring Pair", 4800], ["Pearl & Stone Bangle Pair", 4100],
  ]),
  look("purple-jamdani", "Purple Jamdani", { body: "#3a1f7a", accent: "#c88ad8", pattern: "floral" }, "#2a3aa8", "#bd855e", [
    ["Purple Jamdani with Lotus Motifs", 22400], ["Royal Blue Sheer-Sleeve Blouse", 3900], ["Fine Gold Neck Chain", 5200],
    ["Pink Thread Tassel Earrings", 2600], ["Gold Band Ring", 3800], ["Pearl Cluster Bracelets", 3300],
  ]),
  look("turmeric-gold", "Turmeric Gold", { body: "#f0b81e", accent: "#d6a945", pattern: "buttis" }, "#f0b81e", "#a8724e", [
    ["Turmeric Banarasi with Gold Buttis", 26900], ["Matching Turmeric Blouse", 3600], ["Gold Jhumka Statement Set", 6200],
    ["Pearl-Drop Jhumkas", 4800], ["Gold Leaf Ring", 3200], ["Hidden Gold Bangle", 2800],
  ]),
  look("kaali-rani", "Kaali Rani", { body: "#141010", accent: "#e0257a", pattern: "temple" }, "#e0257a", "#bd855e", [
    ["Black Silk with Rani Pink Temple Border", 28800], ["Rani Pink Tassel-Sleeve Blouse", 4400], ["Oxidised Silver Earring Set", 4200],
    ["Oxidised Silver Long Earrings", 3700], ["Red Nail & Ring Set", 2200], ["Carved Wooden Kada", 2600],
  ]),
  look("indigo-kalamkari", "Indigo Kalamkari", { body: "#2a3aa0", accent: "#e8622a", pattern: "floral" }, "#2a3aa0", "#c98f66", [
    ["Indigo Kalamkari Organza", 18600], ["Printed Kalamkari Blouse", 3400], ["Black Bead Choker", 2900],
    ["Oxidised Dome Jhumkas", 2400], ["Beaded Bracelet & Ring", 2100], ["Lilac Stone Bracelet", 1800],
  ]),
  look("peach-zardozi", "Peach Zardozi", { body: "#d88a7a", accent: "#e8cfa0", pattern: "floral" }, "#d88a7a", "#b07a54", [
    ["Peach Organza with Zardozi Border", 34200], ["Peach Embroidered Blouse", 5200], ["Polki Choker", 11800],
    ["Polki Stud Earrings", 4600], ["Antique Gold Ring", 3900], ["Polki Bracelet", 5800],
  ]),
];

/* -------------------------------- Pick a silk ------------------------------ */

export interface CardSilk {
  title: [string, string];
  price: number;
  card: string;
  ink: string;
  img: string;
  silk: Silk;
  blouse: string;
  skin: string;
}

export const pickSilks: CardSilk[] = [
  { title: ["NAVY", "PAITHANI"], price: 27400, card: "#c8183f", ink: "#fff3e0", img: "images/silks/navy-paithani", silk: { body: "#2a2a8a", accent: "#f0c23a", pattern: "temple" }, blouse: "#f4f0ea", skin: "#c48a60" },
  { title: ["AMETHYST", "ZARI"], price: 38800, card: "#f2c014", ink: "#2a1010", img: "images/silks/amethyst-zari", silk: { body: "#7a2a9a", accent: "#d6a945", pattern: "brocade" }, blouse: "#b06ad0", skin: "#b9805a" },
  { title: ["ROSE", "KORVAI"], price: 36200, card: "#1f6b5a", ink: "#fff3e0", img: "images/silks/rose-korvai", silk: { body: "#d8866a", accent: "#b3122d", pattern: "brocade" }, blouse: "#d8866a", skin: "#c98f66" },
  { title: ["KANCHI", "RANI"], price: 32400, card: "#f0a73a", ink: "#3a1a08", img: "images/silks/kanchi-rani", silk: { body: "#e0342e", accent: "#d81f7a", pattern: "buttis" }, blouse: "#d81f7a", skin: "#bd855e" },
  { title: ["PEACOCK", "PATTU"], price: 29600, card: "#ee7a1c", ink: "#fff3e0", img: "images/silks/peacock-pattu", silk: { body: "#1f5a5a", accent: "#7a2a9a", pattern: "plain" }, blouse: "#7a2a9a", skin: "#a8724e" },
  { title: ["IVORY", "TISSUE"], price: 21900, card: "#7e2fb0", ink: "#fff3e0", img: "images/silks/ivory-tissue", silk: { body: "#e8e4dc", accent: "#f0c23a", pattern: "checks" }, blouse: "#f0c23a", skin: "#c98f66" },
  { title: ["NEELAM", "SILK"], price: 19900, card: "#e8a2b8", ink: "#1a2050", img: "images/silks/neelam-silk", silk: { body: "#2a3a6a", accent: "#c8a070", pattern: "plain" }, blouse: "#2a3a6a", skin: "#b07a54" },
  { title: ["RANI", "PINK"], price: 17800, card: "#1f4fa8", ink: "#fff3e0", img: "images/silks/rani-pink", silk: { body: "#e0254a", accent: "#1a1a1a", pattern: "floral" }, blouse: "#1a1a1a", skin: "#c48a60" },
  { title: ["KALAM", "KARI"], price: 15600, card: "#b01e2e", ink: "#fff3e0", img: "images/silks/kalamkari", silk: { body: "#d8c8a8", accent: "#8a2a1a", pattern: "floral" }, blouse: "#d8c8a8", skin: "#bd855e" },
];

/* --------------------------------- The rack -------------------------------- */

export type RackKind = "saree" | "half" | "blouse-full" | "blouse-half";

export interface RackItem {
  name: string;
  price: number;
  kind: RackKind;
  tags: ("checked" | "zari")[];
  silk: Silk;
  dhavani?: Silk;
  img: string;
}

const r = (name: string, price: number, kind: RackKind, silk: Silk, tags: ("checked" | "zari")[] = [], dhavani?: Silk): RackItem => ({
  name,
  price,
  kind,
  tags,
  silk,
  dhavani,
  img: "images/rack/" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
});

export const rack: RackItem[] = [
  r("NOOLAM Rani Palace Check", 24600, "saree", { body: "#c8336e", accent: "#e8b53a", pattern: "checks" }, ["checked"]),
  r("NOOLAM Royal Blue Zari Stripe", 28400, "saree", { body: "#1d3aa6", accent: "#13287a", pattern: "stripes" }, ["zari"]),
  r("NOOLAM Ivory Butta Kanjivaram", 26800, "saree", { body: "#efe5d0", accent: "#c9a14a", pattern: "buttis" }, ["zari"]),
  r("NOOLAM Madras Multi Check", 19800, "saree", { body: "#c79a3a", accent: "#2b5d6b", pattern: "checks" }, ["checked"]),
  r("NOOLAM Magenta Fire Pallu", 30200, "saree", { body: "#c2238f", accent: "#e8722a", pattern: "temple" }),
  r("NOOLAM Temple Gold Brocade", 32000, "saree", { body: "#b8952e", accent: "#7a5a12", zari: "#f0d27a", pattern: "brocade" }, ["zari"]),
  r("NOOLAM Turmeric Line Check", 18400, "saree", { body: "#d9c25a", accent: "#4a6b3a", pattern: "checks" }, ["checked"]),
  r("NOOLAM Peacock Ochre Check", 21600, "saree", { body: "#3d7a5a", accent: "#d39a3a", pattern: "checks" }, ["checked"]),
  r("NOOLAM Rose Gingham Silk", 17900, "saree", { body: "#d23b7a", accent: "#f4d8e4", pattern: "checks" }, ["checked"]),
  r("NOOLAM Pavadai Mango Half Saree", 16800, "half", { body: "#1f6a4a", accent: "#d6a945", pattern: "buttis" }, ["zari"], { body: "#e8822a", accent: "#d6a945", pattern: "plain" }),
  r("NOOLAM Parrot Pink Half Saree", 15400, "half", { body: "#e0407a", accent: "#d6a945", pattern: "temple" }, [], { body: "#5aa63a", accent: "#d6a945", pattern: "plain" }),
  r("NOOLAM Lavender Mist Half Saree", 14900, "half", { body: "#7a68c0", accent: "#e8c8a0", pattern: "floral" }, [], { body: "#f2d8c8", accent: "#c9a14a", pattern: "plain" }),
  r("NOOLAM Kumkum Red Half Saree", 17200, "half", { body: "#b3122d", accent: "#d6a945", pattern: "brocade" }, [], { body: "#f0b83a", accent: "#b3122d", pattern: "plain" }),
  r("NOOLAM Maroon Zardozi Blouse", 6400, "blouse-full", { body: "#7a1424", accent: "#d6a945", pattern: "buttis" }),
  r("NOOLAM Emerald Velvet Blouse", 5900, "blouse-full", { body: "#14513f", accent: "#d6a945", pattern: "plain" }),
  r("NOOLAM Ivory Chikan Blouse", 4800, "blouse-full", { body: "#f1e8d6", accent: "#c9a14a", pattern: "floral" }),
  r("NOOLAM Navy Brocade Blouse", 5600, "blouse-full", { body: "#1f2a5a", accent: "#d6a945", pattern: "brocade" }),
  r("NOOLAM Dusty Rose Blouse", 4200, "blouse-half", { body: "#d4607a", accent: "#d6a945", pattern: "plain" }),
  r("NOOLAM Antique Gold Blouse", 4400, "blouse-half", { body: "#c99a32", accent: "#8a6418", pattern: "brocade" }),
  r("NOOLAM Turmeric Silk Blouse", 3800, "blouse-half", { body: "#e0a31e", accent: "#b3122d", pattern: "plain" }),
  r("NOOLAM Indigo Silk Blouse", 3600, "blouse-half", { body: "#3a3f8f", accent: "#d6a945", pattern: "buttis" }),
  r("NOOLAM Rani Pink Blouse", 3900, "blouse-half", { body: "#c2365a", accent: "#d6a945", pattern: "plain" }),
  r("NOOLAM Bottle Green Blouse", 3900, "blouse-half", { body: "#2a5a3a", accent: "#d6a945", pattern: "plain" }),
  r("NOOLAM Peacock Blue Blouse", 4100, "blouse-half", { body: "#1f4f6b", accent: "#d6a945", pattern: "temple" }),
  r("NOOLAM Champagne Blouse", 3500, "blouse-half", { body: "#e7c9a0", accent: "#b08a4a", pattern: "floral" }),
];

export interface RackFilter {
  id: string;
  label: string;
  test: (i: RackItem) => boolean;
}

export const rackFilters: RackFilter[] = [
  { id: "all", label: "All pieces", test: () => true },
  { id: "silk", label: "Silk Sarees", test: (i) => i.kind === "saree" },
  { id: "half", label: "Half Sarees", test: (i) => i.kind === "half" },
  { id: "full", label: "Full-Sleeve Blouses", test: (i) => i.kind === "blouse-full" },
  { id: "halfs", label: "Half-Sleeve Blouses", test: (i) => i.kind === "blouse-half" },
  { id: "checked", label: "Checked Sarees", test: (i) => i.tags.includes("checked") },
  { id: "zari", label: "Zari & Brocade", test: (i) => i.tags.includes("zari") },
];

/* --------------------------------- The muse -------------------------------- */

export interface Lifestyle {
  img: string;
  scene: SceneKind;
  silk: Silk;
  blouse: string;
  skin: string;
}

export const lifestyleLeft: Lifestyle[] = [
  { img: "images/muse/left-1", scene: "palace", silk: { body: "#d8302e", accent: "#e8b53a", pattern: "buttis" }, blouse: "#e8b53a", skin: "#c48a60" },
  { img: "images/muse/left-2", scene: "garden", silk: { body: "#e08a1e", accent: "#f2b33d", pattern: "plain" }, blouse: "#e08a1e", skin: "#b07a54" },
  { img: "images/muse/left-3", scene: "marigold", silk: { body: "#f0c23a", accent: "#2a8a5a", pattern: "temple" }, blouse: "#2a8a5a", skin: "#bd855e" },
  { img: "images/muse/left-4", scene: "temple", silk: { body: "#5d2a86", accent: "#d6a945", pattern: "brocade" }, blouse: "#d6a945", skin: "#a8724e" },
];

export const lifestyleRight: Lifestyle[] = [
  { img: "images/muse/right-1", scene: "lamp", silk: { body: "#9a1a3a", accent: "#d6a945", pattern: "floral" }, blouse: "#9a1a3a", skin: "#c48a60" },
  { img: "images/muse/right-2", scene: "sea", silk: { body: "#1a9aa0", accent: "#d6a945", pattern: "temple" }, blouse: "#1a9aa0", skin: "#b9805a" },
  { img: "images/muse/right-3", scene: "marigold", silk: { body: "#e0354a", accent: "#e8b53a", pattern: "buttis" }, blouse: "#e0354a", skin: "#a8724e" },
  { img: "images/muse/right-4", scene: "olive", silk: { body: "#14513f", accent: "#e2552a", pattern: "checks" }, blouse: "#e2552a", skin: "#bd855e" },
];

export interface Reel {
  no: string;
  duration: string;
  seconds: number;
  fabric: string;
  title: string;
  place: string;
  scene: SceneKind;
  silk: Silk;
  blouse: string;
  skin: string;
  img: string;
  video: string;
}

export const reels: Reel[] = [
  { no: "01", duration: "0:16", seconds: 16, fabric: "Tissue Kanjivaram", title: "Ponni Kanjivaram", place: "Lamp room, Kanchipuram", scene: "lamp", silk: { body: "#7a2a7a", accent: "#e0b43a", pattern: "brocade" }, blouse: "#e0b43a", skin: "#b9805a", img: "images/reels/reel-01", video: "videos/reel-01" },
  { no: "02", duration: "0:31", seconds: 31, fabric: "Hand-block Cotton", title: "Marina Morning", place: "Mylapore to the sea", scene: "sea", silk: { body: "#2a2a2a", accent: "#e8d8b0", pattern: "floral" }, blouse: "#2a2a2a", skin: "#a8724e", img: "images/reels/reel-02", video: "videos/reel-02" },
  { no: "03", duration: "0:17", seconds: 17, fabric: "Banarasi Katan", title: "Kaali Banarasi", place: "Studio, Varanasi red", scene: "lamp", silk: { body: "#1a1414", accent: "#c9a14a", pattern: "brocade" }, blouse: "#7a1424", skin: "#c48a60", img: "images/reels/reel-03", video: "videos/reel-03" },
  { no: "04", duration: "0:15", seconds: 15, fabric: "Kanjivaram Silk", title: "Pachai Pattu", place: "The bride's chamber", scene: "studio", silk: { body: "#f0d44a", accent: "#3a8a4a", pattern: "temple" }, blouse: "#f0d44a", skin: "#c98f66", img: "images/reels/reel-04", video: "videos/reel-04" },
  { no: "05", duration: "0:38", seconds: 38, fabric: "Georgette Silk", title: "Galli Sindoor", place: "Old-city lanes", scene: "palace", silk: { body: "#c2183a", accent: "#e8b53a", pattern: "plain" }, blouse: "#c2183a", skin: "#bd855e", img: "images/reels/reel-05", video: "videos/reel-05" },
];

/* --------------------------------- Bridal ---------------------------------- */

export interface Bridal {
  name: string;
  fabric: string;
  pallu: string;
  price: number;
  off?: number;
  scene: SceneKind;
  silk: Silk;
  blouse: string;
  skin: string;
  img: string;
}

export const bridal: Bridal[] = [
  { name: "Rani Kundan Pattu", fabric: "Banarasi silk", pallu: "Kundan-edged pallu", price: 48600, scene: "palace", silk: { body: "#d81f5a", accent: "#d6a945", pattern: "brocade" }, blouse: "#d81f5a", skin: "#c98f66", img: "images/bridal/rani-kundan-pattu" },
  { name: "Arakku Muhurtham", fabric: "Kanjivaram", pallu: "Rudraksh pallu", price: 46800, scene: "temple", silk: { body: "#8a1424", accent: "#d6a945", pattern: "brocade" }, blouse: "#8a1424", skin: "#b9805a", img: "images/bridal/arakku-muhurtham" },
  { name: "Kumkum Bridal Silk", fabric: "Pattu", pallu: "Gold grid pallu", price: 34200, off: 8, scene: "garden", silk: { body: "#d8243a", accent: "#f0d6a0", pattern: "buttis" }, blouse: "#d8243a", skin: "#c98f66", img: "images/bridal/kumkum-bridal-silk" },
  { name: "Sivappu Thali Pattu", fabric: "Pattu", pallu: "Red-gold pallu", price: 38900, scene: "lamp", silk: { body: "#c42a3a", accent: "#e8b53a", pattern: "buttis" }, blouse: "#c42a3a", skin: "#c48a60", img: "images/bridal/sivappu-thali-pattu" },
  { name: "Vivaha Zardozi", fabric: "Velvet silk", pallu: "Zardozi pallu", price: 52400, off: 10, scene: "palace", silk: { body: "#9a1424", accent: "#d6a945", pattern: "brocade" }, blouse: "#9a1424", skin: "#c48a60", img: "images/bridal/vivaha-zardozi" },
  { name: "Maroon Kalyanam Pattu", fabric: "Kanjivaram", pallu: "Temple-border pallu", price: 41200, scene: "garden", silk: { body: "#7a1424", accent: "#d6a945", pattern: "temple" }, blouse: "#7a1424", skin: "#a8724e", img: "images/bridal/maroon-kalyanam-pattu" },
  { name: "Mambazha Korvai", fabric: "Korvai silk", pallu: "Mango-border pallu", price: 36400, off: 12, scene: "olive", silk: { body: "#e0342e", accent: "#d81f7a", pattern: "temple" }, blouse: "#d81f7a", skin: "#bd855e", img: "images/bridal/mambazha-korvai" },
];
