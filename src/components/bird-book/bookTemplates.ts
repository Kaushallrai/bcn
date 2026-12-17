import {
  BIRD_BOOK_SPECIES,
  type BirdBookEntry,
} from "@/data/birdBookData";

/**
 * The 5 illustrated encyclopedia spread templates:
 * 1. "photo-light"       -> Opening Signature (Himalayan Monal full-bleed photo + layered 3-cutout right page)
 * 2. "portrait-sisters"  -> Ref "14 La grive litorne" + ochre "Les 3 sœurs" sidebar
 * 3. "flight-spread"     -> Ref "226 Le Vol des Oiseaux" (stages 1-4 + wide soaring cutout)
 * 4. "male-female-pair"  -> Ref "10 Le merle noir" | "La merlette 11" + rose season box
 * 5. "bleed-cousin"      -> Ref "16 Le pic vert" + inset ochre "Bonjour cousin" panel
 */
export type BookTemplateId =
  | "photo-light"
  | "portrait-sisters"
  | "flight-spread"
  | "male-female-pair"
  | "bleed-cousin";

export type CutoutSlotRole =
  | "hero"
  | "flight"
  | "male"
  | "female"
  | "vignette-1"
  | "vignette-2"
  | "cousin";

/**
 * Official ready-to-use cutouts already in `public/images/birds/`.
 * As you prepare new cutouts later, simply register `<slug>` here (or point to
 * `/images/birds/cutouts/<slug>.png`) and every template slot will render it automatically.
 */
const READY_CUTOUTS: Record<
  string,
  Partial<Record<CutoutSlotRole, string>>
> = {
  "himalayan-monal": {
    hero: "/images/birds/monal-profile.png",
    flight: "/images/birds/monal-flight-bw.png",
    male: "/images/birds/monal-profile.png",
    female: "/images/birds/monal-front.png",
    "vignette-1": "/images/birds/monal-back.png",
    "vignette-2": "/images/birds/monal-front.png",
    cousin: "/images/birds/monal-profile.png",
  },
};

export function getReadyCutout(
  slug: string,
  role: CutoutSlotRole
): string | null {
  const entry = READY_CUTOUTS[slug];
  if (!entry) return null;
  return entry[role] ?? entry.hero ?? null;
}

export const STATUS_META: Record<
  string,
  { dot: string; text: string; short: string }
> = {
  CR: { dot: "#9E2A22", text: "#8C221B", short: "Critically Endangered" },
  EN: { dot: "#B34717", text: "#963B12", short: "Endangered" },
  VU: { dot: "#8C5E08", text: "#734D06", short: "Vulnerable" },
  NT: { dot: "#3D6333", text: "#2F5027", short: "Near Threatened" },
  LC: { dot: "#245942", text: "#1D4A36", short: "Least Concern" },
  RE: { dot: "#6B2424", text: "#5C1E1E", short: "Regionally Extinct" },
  DD: { dot: "#56615B", text: "#434C47", short: "Data Deficient" },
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

export function clampWords(text: string, maxWords: number): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return "";
  const words = cleaned.split(" ");
  if (words.length <= maxWords) return cleaned;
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

export interface FlightStageItem {
  step: 1 | 2 | 3 | 4;
  title: string;
  caption: string;
  poseHint: string;
}

export function buildFlightStages(bird: BirdBookEntry): FlightStageItem[] {
  const site = bird.sites[0]?.name ?? "Nepal IBAs";
  return [
    {
      step: 1,
      title: "Takeoff & Range",
      caption: clampWords(
        `Inhabits ${bird.habitatSummary} (${cleanMetric(bird.elevationRange)}).`,
        12
      ),
      poseHint: "Downstroke",
    },
    {
      step: 2,
      title: "Wingspan",
      caption: clampWords(
        `Wingspan ${cleanMetric(bird.physical.wingspan)}; ${bird.residency.toLowerCase()} in Nepal.`,
        11
      ),
      poseHint: "Upstroke",
    },
    {
      step: 3,
      title: "Foraging Flight",
      caption: clampWords(bird.dietBehaviour, 12),
      poseHint: "Gliding",
    },
    {
      step: 4,
      title: "Stronghold",
      caption: clampWords(
        `${bird.conservationStatus} · Documented across ${site}.`,
        11
      ),
      poseHint: "Landing",
    },
  ];
}

export interface SpeciesAnnotation {
  label: string;
  detail: string;
}

function capitalize(str: string): string {
  const s = str.trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function buildAnnotations(bird: BirdBookEntry): {
  primary: SpeciesAnnotation;
  secondary: SpeciesAnnotation;
  foraging: SpeciesAnnotation;
  voice: SpeciesAnnotation;
} {
  const parts = bird.physical.plumage
    .split(/[,;]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    primary: {
      label: capitalize(
        clampWords(parts[0] || "Field plumage", 5).replace(/\.$/, "")
      ),
      detail: clampWords(bird.fieldMarks || bird.physical.plumage, 16),
    },
    secondary: {
      label: capitalize(
        clampWords(parts[1] || "Proportions & span", 5).replace(/\.$/, "")
      ),
      detail: `Length ${cleanMetric(bird.physical.length)} · Wingspan ${cleanMetric(bird.physical.wingspan)} · ${bird.residency}.`,
    },
    foraging: {
      label: "Diet & Foraging",
      detail: clampWords(bird.dietBehaviour, 16),
    },
    voice: {
      label: "Call & Season",
      detail: clampWords(bird.callProfile.description, 14),
    },
  };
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
 * Species-Aware 4-Template Shuffler (Never repeats on consecutive spreads)
 * -------------------------------------------------------------------------- */
const FLIGHT_ORDERS = new Set([
  "accipitriformes",
  "falconiformes",
  "gruiformes",
  "ciconiiformes",
  "pelecaniformes",
  "apodiformes",
  "strigiformes",
  "suliformes",
  "charadriiformes",
]);

const COUSIN_ORDERS = new Set([
  "bucerotiformes",
  "piciformes",
  "psittaciformes",
  "coraciiformes",
  "cuculiformes",
]);

const DIMORPHIC_FAMILIES = new Set([
  "phasianidae",
  "otididae",
  "muscicapidae",
  "nectariniidae",
  "oriolidae",
  "anatidae",
  "campephagidae",
  "fringillidae",
  "emberizidae",
]);

function parseMaxSpan(wingspan: string): number {
  const nums = wingspan.match(/\d+/g)?.map(Number) ?? [40];
  return Math.max(...nums);
}

const TEMPLATE_BY_SLUG: Record<string, BookTemplateId> = (() => {
  const map: Record<string, BookTemplateId> = {};
  // Page 1 exclusively uses the signature photo-light Monal opening spread;
  // spreads #02-#145 stay 100% on the 4 pure-white encyclopedia templates.
  const OPENING_SHOWCASE: Record<string, BookTemplateId> = {
    "himalayan-monal": "photo-light",
    "satyr-tragopan": "portrait-sisters",
    "cheer-pheasant": "male-female-pair",
    "bengal-florican": "flight-spread",
    "lesser-florican": "bleed-cousin",
    "great-hornbill": "bleed-cousin",
    "white-rumped-vulture": "flight-spread",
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
    const mentionsFemale =
      bird.physical.plumage.toLowerCase().includes("female") ||
      bird.detailedDescription.toLowerCase().includes("female");

    const scores: Record<WhiteTemplateId, number> = {
      "portrait-sisters":
        30 +
        (family.includes("turd") ||
        family.includes("leiothrich") ||
        family.includes("pycnonot") ||
        family.includes("columb") ||
        family.includes("sturn") ||
        family.includes("phasian")
          ? 12
          : 0),
      "flight-spread":
        FLIGHT_ORDERS.has(order) || maxSpan >= 110 ? 44 : 18,
      "male-female-pair":
        DIMORPHIC_FAMILIES.has(family) || mentionsFemale ? 40 : 20,
      "bleed-cousin":
        COUSIN_ORDERS.has(order) || family.includes("corv") ? 42 : 24,
    };

    const hash = [...bird.slug].reduce(
      (acc, ch) => (acc * 33 + ch.charCodeAt(0)) >>> 0,
      17
    );

    const ranked = (Object.entries(scores) as [WhiteTemplateId, number][])
      .sort(
        (a, b) =>
          b[1] - a[1] ||
          ((hash + a[0].length) % 4) - ((hash + b[0].length) % 4)
      )
      .map(([id]) => id);

    // Never repeat immediately consecutive spreads; avoid A-B-A rhythm when possible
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
  return TEMPLATE_BY_SLUG[bird.slug] ?? "portrait-sisters";
}
