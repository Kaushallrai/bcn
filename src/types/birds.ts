export type RecordCategory = "seen" | "conservation" | "extinct";

export type VerificationStatus = "verified" | "illustrative";

export type IucnStatus = "LC" | "NT" | "VU" | "EN" | "CR" | "RE";

export type PhysiographicZone =
  | "High Himalaya"
  | "Trans-Himalaya"
  | "Mid-Hills"
  | "Terai Plains";

export type ElevationBand = "terai" | "mid-hills" | "high-himalayas";

export type ResidencyStatus =
  | "Resident"
  | "Winter Visitor"
  | "Summer Visitor"
  | "Altitudinal Migrant";

export type ProtectedAreaId =
  | "shuklaphanta"
  | "bardiya"
  | "chitwan"
  | "koshi-tappu"
  | "annapurna"
  | "langtang";

export interface ProtectedAreaQuickZoom {
  id: ProtectedAreaId;
  name: string;
  lat: number;
  lon: number;
  zoom: number;
}

export type ExplorerViewMode = "map" | "list";

export interface GeoCoordinates {
  lat: number;
  lon: number;
}

export interface BirdSpeciesProfile {
  slug: string;
  commonName: string;
  nepaliName?: string;
  scientificName: string;
  family: string;
  conservationStatus: IucnStatus;
  conservationStatusLabel: string;
  protectedInNepal: boolean;
  endemicToNepal?: boolean;
  regionallyExtinctInNepal?: boolean;
  elevationRange: string;
  habitat: string;
  keySites: string[];
  summary: string;
  conservationNotes: string;
  image: string;
  imageAlt: string;
  source: string;
}

export interface BirdTimelineRecord {
  id: string;
  year: number;
  speciesSlug: string;
  commonName: string;
  nepaliName?: string;
  scientificName: string;
  category: RecordCategory;
  location: string;
  province: string;
  zone: PhysiographicZone;
  elevationBand: ElevationBand;
  residency: ResidencyStatus;
  protectedAreaId?: ProtectedAreaId;
  coordinates: GeoCoordinates;
  elevation?: string;
  title: string;
  description: string;
  conservationEffort: string;
  image: string;
  imageAlt: string;
  conservationStatus: IucnStatus;
  conservationStatusLabel: string;
  protectedInNepal?: boolean;
  source: string;
  verification: VerificationStatus;
}

export interface YearHistoricalContext {
  year: number;
  headline: string;
  context: string;
  isMilestone?: boolean;
  verification: VerificationStatus;
}

export interface CategoryMeta {
  id: RecordCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const RECORD_CATEGORIES: Record<RecordCategory, CategoryMeta> = {
  seen: {
    id: "seen",
    label: "Seen / Recorded",
    shortLabel: "Seen",
    description: "Documented bird observation or species record.",
  },
  conservation: {
    id: "conservation",
    label: "Conservation Action",
    shortLabel: "Conservation Action",
    description:
      "Illustrative or documented conservation intervention and habitat protection work.",
  },
  extinct: {
    id: "extinct",
    label: "Regionally Extinct",
    shortLabel: "Extinct",
    description:
      "Species no longer recorded as extant in Nepal under the official national assessment.",
  },
};

export const NATIONAL_CHECKLIST_STATS = {
  totalSpeciesRecorded: 902,
  checklistYear: 2025,
  featuredDirectorySpecies: 101,
  protectedUnderAct: 9,
  regionallyExtinctCount: 8,
  globallyThreatenedCount: 40,
  nationallyThreatenedCount: 172,
  endemicSpeciesCount: 1,
} as const;
