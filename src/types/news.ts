export type NewsCategory =
  | "Field Report"
  | "Programme"
  | "Events"
  | "Species Recovery";

export type NewsPlacement =
  | "lead-visual"
  | "companion-visual"
  | "left-brief"
  | "feature-interview"
  | "center-report"
  | "right-brief";

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  shortTitle: string;
  category: NewsCategory;
  placement: NewsPlacement;
  /** Short broadsheet date stamp matching editorial masthead style, e.g. "28.11" */
  shortDate: string;
  /** Full readable date, e.g. "28 November 2026" */
  publishedDate: string;
  /** ISO date string for sorting and JSON-LD */
  isoDate: string;
  location: string;
  readTime: string;
  /** Crisp single-sentence summary for cards and meta descriptions */
  excerpt: string;
  /** Uppercase editorial dek used in the centre column and article header */
  leadDeck: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  partners?: string;
  keySpecies?: string[];
  sections: EditorialSection[];
  sourceNote: string;
}

export interface NewsNotice {
  id: string;
  kind: "AGM" | "Vacancy" | "Grant";
  shortDate: string;
  publishedDate: string;
  title: string;
  location: string;
  summary: string;
  contactHref: string;
  contactLabel: string;
}
