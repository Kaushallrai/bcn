export interface ContactDesk {
  id: string;
  label: string;
  email: string;
  scope: string;
}

export interface SocialChannel {
  name: string;
  handle: string;
  href: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export const BCN_ORGANIZATION = {
  legalName: "Bird Conservation Nepal",
  shortName: "BCN",
  brandName: "BirdLife Nepal",
  nepaliName: "नेपाल पंक्षी संरक्षण संघ",
  foundedYear: 1982,
  nepaliFoundedYear: "१९८२",
  partnershipNote: "Official BirdLife International Partner in Nepal",
  globalNetworkCount: "110+",
  governmentPartner:
    "Department of National Parks and Wildlife Conservation (DNPWC)",
  address: {
    street: "Uttardhoka, Lazimpat",
    poBox: "P.O. Box 12465",
    city: "Kathmandu, Nepal",
    full: "Uttardhoka, Lazimpat, P.O. Box 12465, Kathmandu, Nepal",
  },
  coordinates: {
    lat: 27.7184921,
    lng: 85.3209287,
    decimal: "27.7184921, 85.3209287",
    dms: "27°43′07″N · 85°19′15″E",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=27.7184921,85.3209287",
    embedUrl:
      "https://maps.google.com/maps?q=27.7184921,85.3209287&z=16&output=embed",
  },
  phones: [
    { display: "01-4517805", href: "tel:+97714517805" },
    { display: "01-4520213", href: "tel:+97714520213" },
  ],
  fax: "977-1-4513884",
  emails: {
    general: "bcn@birdlifenepal.org",
    membership: "member@birdlifenepal.org",
  },
  desks: [
    {
      id: "general",
      label: "General & Conservation Desk",
      email: "bcn@birdlifenepal.org",
      scope:
        "Research collaborations, field sightings, publications, media enquiries, and institutional partnerships.",
    },
    {
      id: "membership",
      label: "Membership & Support Desk",
      email: "member@birdlifenepal.org",
      scope:
        "Student to Life memberships, annual renewals, donation receipts, and conservation merchandise orders.",
    },
  ] satisfies ContactDesk[],
  socials: [
    {
      name: "Facebook",
      handle: "BirdConservationNepal",
      href: "https://www.facebook.com/BirdConservationNepal",
    },
    {
      name: "X",
      handle: "@birdlifenepal",
      href: "https://twitter.com/birdlifenepal",
    },
    {
      name: "Instagram",
      handle: "@birdlifenepal",
      href: "https://www.instagram.com/birdlifenepal/",
    },
  ] satisfies SocialChannel[],
  partners: [
    {
      name: "BirdLife International",
      src: "/images/partners/birdlife.svg",
      invertOnDark: true,
    },
    {
      name: "ZEISS",
      src: "/images/partners/zeiss.svg",
      invertOnDark: false,
    },
  ],
} as const;

export const ENQUIRY_SUBJECTS = [
  {
    value: "conservation",
    label: "General & Conservation Enquiry",
    deskEmail: BCN_ORGANIZATION.emails.general,
    guidance:
      "For conservation programmes, Important Bird Areas (IBAs), media enquiries, or general secretariat questions.",
  },
  {
    value: "membership",
    label: "Membership & Renewals",
    deskEmail: BCN_ORGANIZATION.emails.membership,
    guidance:
      "Mention your membership tier (Student, General, NBCN, Corporate, or Life) and whether this is a new application or renewal.",
  },
  {
    value: "publications",
    label: "Research, Data & Publications",
    deskEmail: BCN_ORGANIZATION.emails.general,
    guidance:
      "Specify the publication title, checklist, or ornithological dataset you are requesting.",
  },
  {
    value: "chhimeki-chara",
    label: "Bird Sighting / Chhimeki Chara",
    deskEmail: BCN_ORGANIZATION.emails.general,
    guidance:
      "Include the bird species (if known), date, district or wetland location, and approximate count.",
  },
  {
    value: "donations",
    label: "Donations & Institutional Partnerships",
    deskEmail: BCN_ORGANIZATION.emails.membership,
    guidance:
      "For donation receipts, conservation grants, or organisational partnership proposals.",
  },
  {
    value: "shop",
    label: "Conservation Shop Order",
    deskEmail: BCN_ORGANIZATION.emails.membership,
    guidance:
      "Include the merchandise item name, quantity, and your preferred Kathmandu pickup or delivery contact.",
  },
] as const;

export const FOOTER_CONSERVATION_LINKS: FooterLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About BCN", href: "/about" },
  { label: "Nepal's Birds", href: "/birds" },
  { label: "Projects & IBAs", href: "/our-work" },
  { label: "News & Dispatches", href: "/news" },
  { label: "Publications", href: "/publications" },
];

export const FOOTER_PARTICIPATE_LINKS: FooterLinkItem[] = [
  { label: "Get Involved", href: "/get-involved" },
  { label: "Conservation Shop", href: "/shop" },
  { label: "Donate", href: "/donate" },
  { label: "Contact Us", href: "/contact" },
];
