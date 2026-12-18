export type MembershipTierId =
  | "student"
  | "general"
  | "nbcn"
  | "corporate"
  | "life";

export interface MembershipTier {
  id: MembershipTierId;
  code: string;
  name: string;
  feeNpr: number;
  cadence: "per year" | "one-time";
  shortCadence: string;
  eligibility: string;
  requiresOrganisation: boolean;
}

export const MEMBERSHIP_TIERS: readonly MembershipTier[] = [
  {
    id: "student",
    code: "01",
    name: "Student Member",
    feeNpr: 200,
    cadence: "per year",
    shortCadence: "a year",
    eligibility: "Open to school, college, and university students.",
    requiresOrganisation: false,
  },
  {
    id: "general",
    code: "02",
    name: "General Member",
    feeNpr: 500,
    cadence: "per year",
    shortCadence: "a year",
    eligibility:
      "Individual annual membership supporting Nepal's bird conservation work.",
    requiresOrganisation: false,
  },
  {
    id: "nbcn",
    code: "03",
    name: "NBCN Member",
    feeNpr: 2000,
    cadence: "per year",
    shortCadence: "a year",
    eligibility: "Community organisations, NGOs, and INGOs.",
    requiresOrganisation: true,
  },
  {
    id: "corporate",
    code: "04",
    name: "Corporate Member",
    feeNpr: 5000,
    cadence: "per year",
    shortCadence: "a year",
    eligibility:
      "Institutions and businesses partnering in biodiversity stewardship.",
    requiresOrganisation: true,
  },
  {
    id: "life",
    code: "05",
    name: "Life Member",
    feeNpr: 7000,
    cadence: "one-time",
    shortCadence: "once",
    eligibility:
      "Permanent lifetime membership with a single contribution.",
    requiresOrganisation: false,
  },
] as const;

export const MEMBERSHIP_BENEFITS = [
  {
    index: "01",
    title: "Danphe & Munal Newsletters",
    detail:
      "Receive BCN's flagship conservation bulletins by email, office collection, or online download.",
  },
  {
    index: "02",
    title: "Seasonal Bird Walks",
    detail:
      "Join guided field outings across Kathmandu Valley and Nepal's Important Bird Areas.",
  },
  {
    index: "03",
    title: "Annual General Meeting",
    detail:
      "Participate in BCN's Annual General Meeting and help shape conservation governance.",
  },
  {
    index: "04",
    title: "Direct Conservation Impact",
    detail:
      "Sustains field surveys, vulture safe zones, habitat stewardship, and youth training.",
  },
] as const;

export const NEWSLETTER_DELIVERY_OPTIONS = [
  { id: "email", label: "Email it to me" },
  { id: "office", label: "Collect from office" },
  { id: "download", label: "Download online" },
] as const;

export type NewsletterDeliveryId =
  (typeof NEWSLETTER_DELIVERY_OPTIONS)[number]["id"];

export const TITLE_OPTIONS = ["Mr.", "Mrs.", "Ms.", "Dr.", "Er."] as const;

export function formatMembershipFee(amount: number): string {
  return `NPR ${amount.toLocaleString("en-NP")}`;
}

export type NoticeCategory = "Event" | "Vacancy" | "Grant" | "Notice";

export interface GetInvolvedNotice {
  id: string;
  category: NoticeCategory;
  title: string;
  date: string;
  location: string;
  status: "Open" | "Upcoming" | "Published";
  summary: string;
  details: string;
  contactEmail: string;
  externalUrl?: string;
}

export const GET_INVOLVED_NOTICES: readonly GetInvolvedNotice[] = [
  {
    id: "mid-winter-waterbird-census-2027",
    category: "Event",
    title: "Mid-Winter Waterbird Census 2027",
    date: "January 2027",
    location: "Wetlands across Nepal",
    status: "Open",
    summary:
      "Volunteer registration is open for Nepal's annual coordinated wetland bird count across Ramsar sites and major river basins.",
    details:
      "Coordinated nationally by Bird Conservation Nepal in collaboration with local birding clubs and wetland stewards, the Mid-Winter Waterbird Census tracks migratory and resident waterbird populations each January. Birdwatchers, students, and conservation volunteers are welcome to join regional count teams.",
    contactEmail: "bcn@birdlifenepal.org",
  },
  {
    id: "44th-annual-general-meeting",
    category: "Notice",
    title: "44th Annual General Meeting (AGM)",
    date: "12 Dec 2026",
    location: "Kathmandu",
    status: "Published",
    summary:
      "Official annual gathering of BCN General, Life, NBCN, and Corporate members to review conservation milestones and governance.",
    details:
      "All active Bird Conservation Nepal members are invited to participate in the 44th Annual General Meeting in Kathmandu. Members may contact the Lazimpat secretariat for agenda papers and attendance confirmation.",
    contactEmail: "member@birdlifenepal.org",
    externalUrl: "https://birdlifenepal.org/event",
  },
  {
    id: "vacancy-agriculture-business-marketing-officer",
    category: "Vacancy",
    title: "Agriculture Business & Marketing Officer",
    date: "10 Dec 2026",
    location: "Kathmandu / Field Sites",
    status: "Open",
    summary:
      "Supporting conservation-linked enterprise, sustainable cardamom/NTFP value chains, and community livelihood initiatives.",
    details:
      "Bird Conservation Nepal invites applications from qualified candidates for the role of Agriculture Business and Marketing Officer to support sustainable forest-based livelihoods and benefit-sharing programmes with local farmer groups.",
    contactEmail: "bcn@birdlifenepal.org",
    externalUrl: "https://birdlifenepal.org/event",
  },
  {
    id: "bcn-research-grant-2026",
    category: "Grant",
    title: "Call for Application: BCN Research Grant 2026",
    date: "04 Nov 2026",
    location: "Nepal · Nationwide",
    status: "Open",
    summary:
      "Supporting field-based ornithological research and conservation studies by emerging Nepali researchers and students.",
    details:
      "The BCN Research Grant encourages university students and early-career Nepali biologists to conduct original field research on threatened birds, Important Bird and Biodiversity Areas, and community-based conservation across Nepal.",
    contactEmail: "bcn@birdlifenepal.org",
    externalUrl: "https://birdlifenepal.org/event",
  },
] as const;
