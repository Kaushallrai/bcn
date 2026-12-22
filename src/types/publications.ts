export type PublicationCategory =
  | "Field Guides"
  | "Annual Reports"
  | "Checklists & Plans"
  | "Danphe Newsletter"
  | "Munal Newsletter"
  | "Vulture Bulletin";

export type PublicationAccessType = "pdf" | "read-online" | "archive";

export interface PublicationItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: PublicationCategory;
  publishedDate: string;
  year: number;
  coverImage: string;
  accessType: PublicationAccessType;
  pdfUrl?: string;
  viewUrl?: string;
  detailUrl: string;
  region: string;
  publisher: string;
  summary: string;
  spineColor: string;
}
