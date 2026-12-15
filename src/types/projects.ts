export type ProjectCategory = "programme" | "species-recovery" | "milestone";

export interface ProjectCoordinates {
  lat: number;
  lon: number;
}

export interface ProjectNewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  tag?: string;
}

export interface ConservationProjectPin {
  id: string;
  slug: string;
  year: number;
  period?: string;
  title: string;
  shortSummary: string;
  category: ProjectCategory;
  location: string;
  province: string;
  coordinates: ProjectCoordinates;
  image: string;
  imageAlt: string;
  /** Single bird or multiple bird species benefited by this conservation work */
  targetBirds: string[];
  partners?: string;
  news: ProjectNewsItem[];
  source: string;
}

export interface ProjectCategoryMeta {
  id: ProjectCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const PROJECT_CATEGORIES: Record<ProjectCategory, ProjectCategoryMeta> =
  {
    programme: {
      id: "programme",
      label: "Active Programmes",
      shortLabel: "Programme",
      description:
        "Multi-year landscape, livelihood, and community conservation initiatives led by BCN.",
    },
    "species-recovery": {
      id: "species-recovery",
      label: "Species Recovery & Surveys",
      shortLabel: "Species Recovery",
      description:
        "Targeted field monitoring, habitat restoration, and recovery actions for threatened birds.",
    },
    milestone: {
      id: "milestone",
      label: "Research & Checklists",
      shortLabel: "Research & Milestone",
      description:
        "Official national checklists, IBA assessments, and regional field publications.",
    },
  };
