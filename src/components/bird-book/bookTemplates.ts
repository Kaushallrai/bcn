import {
  BIRD_BOOK_SPECIES,
  type BirdBookEntry,
} from "@/data/birdBookData";

/**
 * The 6 spread templates:
 * 0. "photo-light"       -> Page #01 Himalayan Monal signature opening cover
 * 1. "conservation-rail" -> Ref Mockup 1 (Monumental Left + 3:2 Boxy Slot + Warm Stone Conservation Sidebar)
 * 2. "cousin-rail"       -> Ref Mockup 2 (Monumental Left + 3:2 Boxy Slot + Warm Ochre "Meet the Cousin" Sidebar)
 * 3. "nesting-rail"      -> Ref Mockup 3 (Monumental Left + 3:2 Boxy Slot + Muted Rose "The Female & Nesting" Sidebar)
 * 4. "sisters-rail"      -> Ref Mockup 4 (Monumental Left + 3:2 Boxy Slot + Warm Ochre "Related Species" List Sidebar)
 * 5. "stamp-cards"       -> Ref Mockup 5 (Circular Stamp + Rounded Anatomy Cards + Wide 3:2 Boxy Slot + Conservation Band)
 */
export type BookTemplateId =
  | "photo-light"
  | "conservation-rail"
  | "cousin-rail"
  | "nesting-rail"
  | "sisters-rail"
  | "stamp-cards";

export type CutoutSlotRole =
  | "hero"
  | "flight"
  | "male"
  | "female"
  | "vignette-1"
  | "vignette-2"
  | "cousin";

export type SlotVisualMode = "plate" | "cutout";

/**
 * Enabled: every spread #02-#145 renders its tailored real-photo slot plate
 * (`/images/birds/slots/<slug>-box.webp`, cropped to exact 1.84:1 or 2.71:1 slot ratio)
 * paired with its trimmed transparent WebP cutout (`/images/birds/cutouts/<slug>.webp`).
 * Page #01 (Himalayan Monal `photo-light`) keeps its signature opening assets.
 */
export const SHOW_BOOK_SLOT_IMAGES = true;

const MONAL_STUDIO_CUTOUTS: Partial<Record<CutoutSlotRole, string>> = {
  hero: "/images/birds/monal-profile.png",
  flight: "/images/birds/monal-flight-bw.png",
  male: "/images/birds/monal-profile.png",
  female: "/images/birds/monal-front.png",
  "vignette-1": "/images/birds/monal-back.png",
  "vignette-2": "/images/birds/monal-front.png",
  cousin: "/images/birds/monal-profile.png",
};

export function getReadyCutout(
  slug: string,
  role: CutoutSlotRole,
  visual: SlotVisualMode = "plate"
): string | null {
  if (slug === "himalayan-monal" && visual === "cutout") {
    return MONAL_STUDIO_CUTOUTS[role] ?? "/images/birds/monal-profile.png";
  }

  if (!SHOW_BOOK_SLOT_IMAGES) {
    return null;
  }

  if (visual === "cutout") {
    return `/images/birds/specimens/${slug}.webp`;
  }

  return `/images/birds/slots/${slug}-box.webp`;
}

export const STATUS_META: Record<
  string,
  { dot: string; text: string; pillBg: string; short: string }
> = {
  CR: {
    dot: "#B52B23",
    text: "#8C221B",
    pillBg: "#9E2A22",
    short: "Critically Endangered",
  },
  EN: {
    dot: "#C24F1D",
    text: "#963B12",
    pillBg: "#A44016",
    short: "Endangered",
  },
  VU: {
    dot: "#C48A18",
    text: "#734D06",
    pillBg: "#8C5E08",
    short: "Vulnerable",
  },
  NT: {
    dot: "#4C7A3F",
    text: "#2F5027",
    pillBg: "#3D6333",
    short: "Near Threatened",
  },
  LC: {
    dot: "#2B6E4F",
    text: "#1D4A36",
    pillBg: "#245942",
    short: "Least Concern",
  },
  RE: {
    dot: "#7A2A2A",
    text: "#5C1E1E",
    pillBg: "#6B2424",
    short: "Regionally Extinct",
  },
  DD: {
    dot: "#5E6B64",
    text: "#434C47",
    pillBg: "#525E58",
    short: "Data Deficient",
  },
};

const DANGLING_WORDS = new Set([
  "in",
  "of",
  "to",
  "for",
  "with",
  "and",
  "or",
  "the",
  "a",
  "an",
  "by",
  "on",
  "at",
  "from",
  "as",
  "into",
  "across",
]);

export function formatHabitatFooter(bird: BirdBookEntry): string {
  const base = bird.habitatSummary.trim().replace(/\.$/, "");
  // Avoid duplicating elevation if habitatSummary already mentions meters or altitude numbers
  if (/\d\s*m\b/i.test(base) || /across\s+\d/i.test(base)) {
    return `${base}.`;
  }
  return `${base} across ${cleanMetric(bird.elevationRange)}.`;
}

export function clampWords(text: string, maxWords: number): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return "";
  const words = cleaned.split(" ");
  if (words.length <= maxWords) return cleaned;

  // Prefer ending cleanly on a full sentence boundary if one lands >= 45% of budget
  const firstSentenceEnd = cleaned.search(/[.!?](\s|$)/);
  if (firstSentenceEnd !== -1) {
    const firstSentence = cleaned.slice(0, firstSentenceEnd + 1);
    const fsWords = firstSentence.split(" ").length;
    if (fsWords <= maxWords && fsWords >= Math.floor(maxWords * 0.42)) {
      return firstSentence;
    }
  }

  const sliced = words.slice(0, maxWords);
  while (
    sliced.length > 3 &&
    DANGLING_WORDS.has(
      sliced[sliced.length - 1].toLowerCase().replace(/[^a-z]/g, "")
    )
  ) {
    sliced.pop();
  }
  const out = sliced.join(" ").replace(/[,;:\-–—]+$/, "");
  return out.endsWith(".") ? out : `${out}.`;
}

export function cleanMetric(raw: string): string {
  return raw
    .replace(/\s*\([^)]*\)/g, "")
    .replace(" to ", "–")
    .trim();
}

export function formatShortSites(bird: BirdBookEntry, max = 3): string {
  return bird.sites
    .slice(0, max)
    .map((s) => s.name)
    .join(" · ");
}

function capitalize(str: string): string {
  const s = str.trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/**
 * Generates 4 short anatomical callout labels for the Cutout Blueprint Diagram
 * directly from each species' real plumage, wingspan, and morphology data.
 */
export function buildCutoutCallouts(bird: BirdBookEntry): [string, string, string, string] {
  const rawParts = bird.physical.plumage
    .split(/[,;]+/)
    .map((p) => capitalize(clampWords(p, 4).replace(/\.$/, "")))
    .filter(Boolean);

  const c1 = rawParts[0] || "Distinctive crown & bill";
  const c2 = rawParts[1] || `Span ${cleanMetric(bird.physical.wingspan)}`;
  const c3 = rawParts[2] || `Length ${cleanMetric(bird.physical.length)}`;
  const c4 =
    rawParts[3] ||
    (bird.residency === "Resident"
      ? "Resident silhouette"
      : `${bird.residency} form`);

  return [c1, c2, c3, c4];
}

export interface AnatomyItem {
  heading: string;
  body: string;
}

/**
 * Builds the 4 structured Field Marks & Anatomy rows for Left Page cards/lists.
 */
export function buildAnatomyList(
  bird: BirdBookEntry,
  template: BookTemplateId
): AnatomyItem[] {
  const parts = bird.physical.plumage
    .split(/[,;]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const firstMark = capitalize(clampWords(parts[0] || "Field plumage", 4).replace(/\.$/, ""));
  const secondMark = capitalize(clampWords(parts[1] || "Distinctive structure", 4).replace(/\.$/, ""));

  const measurements = `Length ${cleanMetric(bird.physical.length)} · Wingspan ${cleanMetric(bird.physical.wingspan)} · Mass ${cleanMetric(bird.physical.weight)} · ${bird.residency}.`;

  if (template === "conservation-rail" || template === "stamp-cards") {
    return [
      {
        heading: firstMark,
        body: clampWords(bird.fieldMarks || bird.physical.plumage, 15),
      },
      {
        heading: "Flight & Mechanics",
        body: clampWords(bird.detailedDescription, 15),
      },
      {
        heading: "Measurements & Status",
        body: measurements,
      },
      {
        heading: "Conservation Focus",
        body: clampWords(bird.conservationNotes, 15),
      },
    ];
  }

  if (template === "cousin-rail") {
    return [
      {
        heading: firstMark,
        body: clampWords(bird.fieldMarks || bird.physical.plumage, 15),
      },
      {
        heading: secondMark,
        body: clampWords(bird.detailedDescription, 15),
      },
      {
        heading: "Measurements & Status",
        body: measurements,
      },
      {
        heading: "Behaviour & Nesting",
        body: clampWords(bird.breedingSeason || bird.dietBehaviour, 15),
      },
    ];
  }

  if (template === "nesting-rail") {
    return [
      {
        heading: "Male Field Marks",
        body: clampWords(bird.fieldMarks || bird.physical.plumage, 15),
      },
      {
        heading: secondMark,
        body: clampWords(bird.physical.plumage, 15),
      },
      {
        heading: "Measurements & Mass",
        body: measurements,
      },
      {
        heading: "Voice & Breeding Call",
        body: clampWords(bird.callProfile.description, 15),
      },
    ];
  }

  // sisters-rail
  return [
    {
      heading: firstMark,
      body: clampWords(bird.fieldMarks || bird.physical.plumage, 15),
    },
    {
      heading: "Stature & Form",
      body: clampWords(bird.detailedDescription, 15),
    },
    {
      heading: "Measurements & Status",
      body: measurements,
    },
    {
      heading: "Strongholds & Protection",
      body: clampWords(
        `${formatShortSites(bird, 2)}. ${bird.conservationNotes}`,
        15
      ),
    },
  ];
}

/* -------------------------------------------------------------------------- *
 * Related / Sister / Cousin Species Lookup (across all 145 species)
 * -------------------------------------------------------------------------- */
const RELATED_CACHE = new Map<string, BirdBookEntry[]>();

export function getRelatedSpecies(bird: BirdBookEntry): BirdBookEntry[] {
  const cached = RELATED_CACHE.get(bird.slug);
  if (cached) return cached;

  const ranked = BIRD_BOOK_SPECIES.filter((other) => other.slug !== bird.slug)
    .map((other) => {
      let score = 0;
      if (other.family === bird.family) score += 100;
      if (other.order === bird.order) score += 40;
      const overlap =
        Math.min(bird.maxElevationM, other.maxElevationM) -
        Math.max(bird.minElevationM, other.minElevationM);
      if (overlap > 0) score += Math.min(25, overlap / 100);
      if (other.residency === bird.residency) score += 8;
      return { other, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.other);

  RELATED_CACHE.set(bird.slug, ranked);
  return ranked;
}

/* -------------------------------------------------------------------------- *
 * Species-Aware 5-Template Shuffler (Never repeats on consecutive spreads)
 * -------------------------------------------------------------------------- */
const FLIGHT_ORDERS = new Set([
  "accipitriformes",
  "falconiformes",
  "apodiformes",
  "strigiformes",
  "charadriiformes",
]);

const COUSIN_ORDERS = new Set([
  "otidiformes",
  "piciformes",
  "psittaciformes",
  "coraciiformes",
  "cuculiformes",
]);

const NESTING_ORDERS = new Set([
  "bucerotiformes",
  "galliformes",
  "anseriformes",
]);

const SISTERS_ORDERS = new Set([
  "gruiformes",
  "ciconiiformes",
  "pelecaniformes",
  "suliformes",
]);

function parseMaxSpan(wingspan: string): number {
  const nums = wingspan.match(/\d+/g)?.map(Number) ?? [40];
  return Math.max(...nums);
}

const TEMPLATE_BY_SLUG: Record<string, BookTemplateId> = (() => {
  const map: Record<string, BookTemplateId> = {};

  // Page 1 exclusively uses the signature photo-light Monal opening spread;
  // spreads #02-#06 showcase all 5 new white-paper architectural templates immediately,
  // and key reference birds match the user's exact mockups.
  const OPENING_SHOWCASE: Record<string, BookTemplateId> = {
    "himalayan-monal": "photo-light",
    "satyr-tragopan": "conservation-rail",
    "cheer-pheasant": "nesting-rail",
    "bengal-florican": "stamp-cards",
    "lesser-florican": "cousin-rail",
    "sarus-crane": "sisters-rail",
    "great-hornbill": "nesting-rail",
    "white-rumped-vulture": "conservation-rail",
  };

  type WhiteTemplateId = Exclude<BookTemplateId, "photo-light">;
  let prev: BookTemplateId | null = null;
  let prevPrev: BookTemplateId | null = null;

  for (const bird of BIRD_BOOK_SPECIES) {
    const pinned = OPENING_SHOWCASE[bird.slug];
    if (pinned && pinned !== prev) {
      map[bird.slug] = pinned;
      prevPrev = prev;
      prev = pinned;
      continue;
    }

    const order = bird.order.toLowerCase();
    const family = bird.family.toLowerCase();
    const maxSpan = parseMaxSpan(bird.physical.wingspan);
    const isThreatened =
      bird.conservationStatus === "CR" || bird.conservationStatus === "EN";

    const scores: Record<WhiteTemplateId, number> = {
      "conservation-rail":
        (FLIGHT_ORDERS.has(order) ? 38 : 22) + (isThreatened ? 10 : 0),
      "cousin-rail":
        COUSIN_ORDERS.has(order) || family.includes("otid") || family.includes("corv")
          ? 42
          : 24,
      "nesting-rail":
        NESTING_ORDERS.has(order) ||
        family.includes("phasian") ||
        family.includes("bucerot")
          ? 42
          : 22,
      "sisters-rail":
        SISTERS_ORDERS.has(order) ||
        family.includes("gru") ||
        family.includes("turd") ||
        family.includes("leiothrich")
          ? 40
          : 24,
      "stamp-cards":
        maxSpan >= 115 || FLIGHT_ORDERS.has(order) ? 40 : 25,
    };

    const hash = [...bird.slug].reduce(
      (acc, ch) => (acc * 33 + ch.charCodeAt(0)) >>> 0,
      19
    );

    const ranked = (Object.entries(scores) as [WhiteTemplateId, number][])
      .sort(
        (a, b) =>
          b[1] - a[1] ||
          ((hash + a[0].length * 7) % 5) - ((hash + b[0].length * 7) % 5)
      )
      .map(([id]) => id);

    const chosen =
      ranked.find((id) => id !== prev && id !== prevPrev) ??
      ranked.find((id) => id !== prev) ??
      ranked[0];

    map[bird.slug] = chosen;
    prevPrev = prev;
    prev = chosen;
  }

  return map;
})();

export function getSpeciesTemplate(bird: BirdBookEntry): BookTemplateId {
  return TEMPLATE_BY_SLUG[bird.slug] ?? "conservation-rail";
}
