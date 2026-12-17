import type { NewsArticle, NewsCategory } from "@/types/news";

export const NEWS_CATEGORIES: readonly ("All" | NewsCategory)[] = [
  "All",
  "Field Report",
  "Programme",
  "Events",
  "Species Recovery",
] as const;

export const NEWS_ARTICLES: NewsArticle[] = [
  // COLUMN 1: Lead Visual + 2 Companion Photo Cards + 2 Left Field Briefs (5 stories)
  {
    slug: "walk-for-birds-2026-lakuribhanjyang",
    title: "6th Walk for Birds 2026: 2.5 km along the Phulchoki ridge",
    shortTitle: "6th Walk for Birds",
    category: "Events",
    placement: "lead-visual",
    shortDate: "28.11",
    publishedDate: "28 November 2026",
    isoDate: "2026-11-28",
    location: "Ranikot to Lakuribhanjyang, Lalitpur",
    readTime: "3 min read",
    excerpt:
      "Over 60 birdwatchers, students, and local residents walked 2.5 km from Ranikot to Lakuribhanjyang to record mid-hill woodland birds.",
    leadDeck:
      "MORE THAN SIXTY PARTICIPANTS GATHERED IN LALITPUR ON 28 NOVEMBER 2026 FOR BCN'S SIXTH ANNUAL WALK FOR BIRDS, LINKING PUBLIC CITIZEN SCIENCE WITH MID-HILL FOREST STEWARDSHIP.",
    image: "/images/hero/dafhe.png",
    imageAlt:
      "Himalayan Monal perched along a sunlit mountain ridge representing Nepal's wild bird heritage",
    imageCaption:
      "Mid-hill and Himalayan forest corridors remain central to BCN's public birding and citizen-science walks.",
    partners: "Bird Conservation Nepal & Kathmandu Birding Community",
    keySpecies: ["Spiny Babbler", "Kalij Pheasant", "Blue Whistling Thrush"],
    sections: [
      {
        heading: "Morning transect from Ranikot to Lakuribhanjyang",
        paragraphs: [
          "Bird Conservation Nepal concluded its 6th Walk for Birds on 28 November 2026 along the 2.5 km ridge trail linking Village Highland Resort in Ranikot to Lakuribhanjyang, Lalitpur. Over 60 participants joined the dawn walk, including university students, field ornithologists, and local nature enthusiasts.",
          "Guides led small groups through mixed broadleaf scrub and oak forest on the eastern flank of the Kathmandu Valley. Participants logged mid-hill resident species and winter altitudinal migrants while discussing how urban expansion and dry-season fires pressure valley-rim woodlands.",
        ],
      },
      {
        heading: "Citizen science beyond the Kathmandu Valley",
        paragraphs: [
          "Walk for Birds sits alongside Chhimeki Chara, Nepal's national neighbourhood bird count launched in February 2022. Both initiatives invite non-specialists to record everyday sightings so BCN biologists can track long-term shifts in common and restricted-range birds.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Event Record, November 2026",
  },
  {
    slug: "dang-deukhuri-youth-bird-survey-training",
    title:
      "25 local youth complete bird identification and survey training in Lamahi",
    shortTitle: "Dang Youth Survey",
    category: "Events",
    placement: "companion-visual",
    shortDate: "12.10",
    publishedDate: "12 October 2026",
    isoDate: "2026-10-12",
    location: "Lamahi, Dang District",
    readTime: "3 min read",
    excerpt:
      "Three-day field training in Lamahi equipped 25 youth from Dang Deukhuri Foothills Forest and West Rapti Wetlands IBAs with survey skills.",
    leadDeck:
      "FROM 8 TO 10 OCTOBER 2026, BCN BIOLOGISTS TRAINED TWENTY-FIVE LOCAL YOUTH IN LAMAHI TO MONITOR WETLAND AND FOOTHILL BIRD POPULATIONS ACROSS DANG DISTRICT.",
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Wild bird perched in lowland broadleaf forest habitat in Nepal",
    imageCaption:
      "Field identification workshops build district-level monitoring capacity across lowland IBAs.",
    partners: "Bird Conservation Nepal & Local Community Forest Groups",
    keySpecies: ["White-rumped Vulture", "Slender-billed Vulture"],
    sections: [
      {
        heading: "Building local monitoring teams in two Terai IBAs",
        paragraphs: [
          "Between 8 and 10 October 2026, BCN conducted a Bird Identification and Survey Technique Training in Lamahi, Dang. Twenty-five young conservationists drawn from communities around Dang Deukhuri Foothills Forest IBA and West Rapti Wetlands IBA completed classroom sessions and dawn field transects.",
          "Trainers covered plumage identification, vocal cues, standardized point counts, and digital checklist logging. Participants practised transect recording along riverine corridors and foothill sal forest edges.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Field Dispatch, October 2026",
  },
  {
    slug: "vultures-cows-and-people-shuklaphanta",
    title:
      "Vultures, Cows and People: building Nepal's second Vulture Safe Zone",
    shortTitle: "Shuklaphanta VSZ",
    category: "Programme",
    placement: "companion-visual",
    shortDate: "01.10",
    publishedDate: "1 October 2025",
    isoDate: "2025-10-01",
    location: "Shuklaphanta National Park, Kanchanpur",
    readTime: "4 min read",
    excerpt:
      "A three-year Darwin Initiative programme with RSPB and Renewable World supports around 1,500 households while securing safe foraging for Critically Endangered vultures.",
    leadDeck:
      "RUNNING FROM OCTOBER 2025 TO SEPTEMBER 2028, THE DARWIN INITIATIVE PARTNERSHIP LINKS REGENERATIVE LIVESTOCK CARE AND COMMUNITY COW SHELTERS WITH VULTURE RECOVERY IN FAR-WESTERN NEPAL.",
    image:
      "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Vulture soaring above open lowland grasslands in western Nepal",
    imageCaption:
      "Shuklaphanta National Park and its bufferzone form the core of Nepal's second Vulture Safe Zone.",
    partners: "Darwin Initiative, RSPB, BCN & Renewable World",
    keySpecies: [
      "White-rumped Vulture",
      "Slender-billed Vulture",
      "Red-headed Vulture",
    ],
    sections: [
      {
        heading:
          "An ancient relationship between cattle, farmers, and scavengers",
        paragraphs: [
          "Vultures, Cows and People: Strengthening an Ancient Relationship launched in October 2025 across Shuklaphanta National Park and its bufferzone in Kanchanpur District. Led by the RSPB with Bird Conservation Nepal and Renewable World under the Darwin Initiative, the programme runs through September 2028.",
          "The work directly benefits approximately 1,500 households. Farmers gain support for regenerative livestock care and sustainable community-managed cow shelters (gaushalas), while vultures gain a verified poison-free food supply.",
        ],
      },
    ],
    sourceNote: "BCN & Darwin Initiative Programme Brief, 2025 to 2028",
  },
  {
    slug: "official-bird-checklist-nepal-902-species",
    title:
      "Nepal's Official Bird Checklist reaches 902 recorded species across seven provinces",
    shortTitle: "Nepal's official bird list reaches 902 species",
    category: "Field Report",
    placement: "left-brief",
    shortDate: "18.12",
    publishedDate: "18 December 2025",
    isoDate: "2025-12-18",
    location: "DNPWC & BCN, Kathmandu",
    readTime: "4 min read",
    excerpt:
      "Jointly published by DNPWC and BCN, the updated national checklist confirms 902 recorded bird species, including 40 globally threatened species and 9 legally protected birds.",
    leadDeck:
      "THE 2025 EDITION OF BIRDS OF NEPAL: AN OFFICIAL CHECKLIST UPDATES NATIONAL CONSERVATION PRIORITIES FROM LOWLAND TERAI WETLANDS TO HIGH HIMALAYAN PASSES.",
    image:
      "https://images.unsplash.com/photo-1480044965905-02098d419e96?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Wild bird in morning sunlight representing Nepal's 902 documented bird species",
    imageCaption:
      "National checklists guide Important Bird Area assessments and protected species monitoring.",
    partners:
      "Department of National Parks and Wildlife Conservation (DNPWC) & BCN",
    keySpecies: ["Himalayan Monal", "Spiny Babbler", "Bengal Florican"],
    sections: [
      {
        heading: "An updated scientific baseline for Nepal",
        paragraphs: [
          "Bird Conservation Nepal and the Department of National Parks and Wildlife Conservation released Birds of Nepal: An Official Checklist (2025), confirming 902 documented species nationwide. The review synthesizes decades of verified museum records, ringing logs, and recent citizen-science observations.",
          "The checklist identifies 40 globally threatened species and highlights ongoing conservation needs for Nepal's 9 legally protected birds under the National Parks and Wildlife Conservation Act.",
        ],
      },
    ],
    sourceNote: "DNPWC & Bird Conservation Nepal Official Checklist, 2025",
  },
  {
    slug: "chhimeki-chara-neighbourhood-bird-count-nepal",
    title:
      "Chhimeki Chara: neighbourhood bird counts connect citizens across all seven provinces",
    shortTitle: "Chhimeki Chara: national neighbourhood bird count",
    category: "Field Report",
    placement: "left-brief",
    shortDate: "21.02",
    publishedDate: "21 February 2026",
    isoDate: "2026-02-21",
    location: "Nationwide, Nepal",
    readTime: "3 min read",
    excerpt:
      "Launched in February 2022, BCN's annual Chhimeki Chara citizen-science count invites households, schools, and local birders to record neighbourhood birds over four winter days.",
    leadDeck:
      "EVERY FEBRUARY SINCE 2022, CHHIMEKI CHARA TURNS ROOFTOPS, COURTYARDS, AND SCHOOL GROUNDS INTO A NATIONWIDE SNAPSHOT OF NEPAL'S URBAN AND RURAL BIRDLIFE.",
    image:
      "https://images.unsplash.com/photo-1549608276-5786777e6587?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Songbird perched on a garden branch during winter morning light",
    imageCaption:
      "Everyday observations from homes and schools help BCN track common resident and winter birds.",
    partners: "Bird Conservation Nepal & Citizen Birdwatchers Nationwide",
    keySpecies: ["House Sparrow", "Oriental Magpie-Robin", "Spiny Babbler"],
    sections: [
      {
        heading: "Why backyard birds matter to conservation science",
        paragraphs: [
          "First held from 18 to 21 February 2022, Chhimeki Chara (National Neighbourhood Bird Count) encourages anyone in Nepal to spend 30 minutes recording birds seen from their home, garden, or local park. Simple, repeatable counts reveal how urban green spaces, wetlands, and farmlands support everyday species.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Chhimeki Chara Programme",
  },

  // COLUMN 2: Center Feature Dispatch + 3 Typographic Newspaper Reports (4 stories)
  {
    slug: "saving-nepals-vultures-conservation-achievement-2026",
    title:
      "Vulture recovery in Nepal: «Community cow shelters and safe veterinary care changed the trajectory»",
    shortTitle: "Vulture Recovery Dispatch",
    category: "Species Recovery",
    placement: "feature-interview",
    shortDate: "15.12",
    publishedDate: "15 December 2026",
    isoDate: "2026-12-15",
    location: "Kathmandu & Western Terai, Nepal",
    readTime: "6 min read",
    excerpt:
      "Following BirdLife International's Conservation Achievement Award 2026, BCN reflects on four decades of field science, Vulture Safe Zones, and what comes next across Nepal's IBAs.",
    leadDeck:
      "ESTABLISHED IN 1982 IN LAZIMPAT, KATHMANDU, BIRD CONSERVATION NEPAL SERVES AS THE OFFICIAL BIRDLIFE INTERNATIONAL PARTNER IN NEPAL AND SCIENTIFIC ADVISOR TO DNPWC. IN 2026, BIRDLIFE HONOURED BCN WITH THE CONSERVATION ACHIEVEMENT AWARD FOR ITS LONG-TERM VULTURE RECOVERY WORK.",
    image:
      "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Wild raptor perched in natural grassland conservation habitat",
    imageCaption:
      "Grassland and scavenger conservation across Nepal's Terai depends on long-term community stewardship.",
    partners: "BirdLife International, DNPWC, RSPB & BCN",
    keySpecies: [
      "White-rumped Vulture",
      "Slender-billed Vulture",
      "Bengal Florican",
      "Spiny Babbler",
    ],
    sections: [
      {
        heading:
          "How did community-managed Vulture Safe Zones take hold in Nepal?",
        paragraphs: [
          "When veterinary diclofenac drove South Asia's Gyps vultures toward extinction in the late 1990s, laboratory bans alone were not enough. BCN biologists worked village by village across lowland Nepal, testing agro-vet pharmacies, promoting vulture-safe meloxicam, and partnering with local communities to run diclofenac-free cow shelters.",
          "In 2026, BirdLife International recognised that sustained effort with its Conservation Achievement Award. Field data published in BCN's 2026 Vulture Bulletin confirms encouraging partial recovery among White-rumped Vultures in community forests and trans-Himalayan valleys.",
        ],
      },
      {
        heading:
          "Why does the new Shuklaphanta project focus on livestock farmers?",
        paragraphs: [
          "Conservation lasts when rural livelihoods stay at the centre. Around Shuklaphanta National Park in Kanchanpur District, BCN, RSPB, and Renewable World are working with roughly 1,500 households through 2028 to build Nepal's second Vulture Safe Zone.",
          "Instead of asking farmers to carry the cost of aging cattle alone, community cow shelters turn livestock care into a shared local enterprise while guaranteeing clean carcasses for Critically Endangered scavengers.",
        ],
      },
      {
        heading: "What sits next on BCN's national research agenda?",
        paragraphs: [
          "BCN pairs species recovery with site-based forest and wetland work: supporting 375 recorded bird species in Ilam's Mai Valley through conservation cardamom finance, surveying Black-necked Cranes in Humla's Limi Valley with the International Crane Foundation, and expanding Chhimeki Chara citizen bird counts across all seven provinces.",
        ],
      },
    ],
    sourceNote:
      "Compiled from BCN Conservation Achievement Award 2026 & Programme Records",
  },
  {
    slug: "18th-international-vulture-awareness-day-2026",
    title:
      "18th International Vulture Awareness Day marked across Nepal with 2026 Vulture Bulletin",
    shortTitle: "18th International Vulture Awareness Day & 2026 Bulletin",
    category: "Species Recovery",
    placement: "center-report",
    shortDate: "05.09",
    publishedDate: "5 September 2026",
    isoDate: "2026-09-05",
    location: "Nationwide, Nepal",
    readTime: "3 min read",
    excerpt:
      "Schools, community forest groups, and veterinary partners joined BCN to mark International Vulture Awareness Day and release the 2026 Vulture Bulletin tracking Gyps vulture recovery.",
    leadDeck:
      "CONSERVATION EVENTS ACROSS NEPAL PAIRED COMMUNITY OUTREACH WITH THE RELEASE OF BCN'S 2026 VULTURE BULLETIN TRACKING PARTIAL RECOVERY OF GYPS VULTURES.",
    image:
      "https://images.unsplash.com/photo-1518992028580-6d57bd80f2dd?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Large bird of prey soaring across open skies",
    imageCaption:
      "Community awareness and pharmacy vigilance remain the backbone of Nepal's Vulture Safe Zones.",
    partners: "BCN, Community Vulture Safe Feeding Sites & Local Schools",
    keySpecies: ["White-rumped Vulture", "Slender-billed Vulture"],
    sections: [
      {
        heading:
          "Documenting recovery in community forests and mountain valleys",
        paragraphs: [
          "To mark the 18th International Vulture Awareness Day, BCN published the 2026 Vulture Bulletin compiling nest counts, road transect data, and veterinary drug monitoring results. The report notes encouraging partial recovery of White-rumped Vultures in community forests and trans-Himalayan valleys.",
          "District outreach programmes engaged school eco-clubs, livestock farmers, and agro-vet dispensers on how safe veterinary care protects both rural sanitation and scavenging raptors.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Vulture Bulletin, 2026",
  },
  {
    slug: "resunga-madane-community-forest-stewardship",
    title:
      "People Partner with Nature: safeguarding Spiny Babbler forests in Resunga and Madane",
    shortTitle: "Resunga & Madane community forest stewardship in Gulmi",
    category: "Programme",
    placement: "center-report",
    shortDate: "14.08",
    publishedDate: "14 August 2025",
    isoDate: "2025-08-14",
    location: "Resunga & Madane Forest IBAs, Gulmi District",
    readTime: "4 min read",
    excerpt:
      "Phase III of People Partner with Nature linked dry-season fire prevention, sustainable local livelihoods, and new regional bird checklists for Resunga and Madane forests in Gulmi.",
    leadDeck:
      "WITH SUPPORT FROM DANIDA, CISU, AND DOF BIRDLIFE DENMARK, BCN WORKED WITH GULMI FOREST COMMUNITIES TO PROTECT MID-HILL HABITAT FOR NEPAL'S ENDEMIC SPINY BABBLER.",
    image:
      "https://images.unsplash.com/photo-1470114716159-e389f8712fda?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Misty mid-hill forest slopes and woodland canopy",
    imageCaption:
      "Resunga and Madane mid-hill forests harbour Spiny Babbler and Cheer Pheasant.",
    partners: "DANIDA / CISU, DOF (BirdLife Denmark) & BCN",
    keySpecies: ["Spiny Babbler", "Cheer Pheasant"],
    sections: [
      {
        heading: "Community forest management in Gulmi District",
        paragraphs: [
          "From 2022 to 2025, Phase III of People Partner with Nature for Sustainable Living focused on Resunga Forest IBA and Madane Forest in Gulmi District. Partnering with DOF (BirdLife Denmark) alongside peer organisations Nature Kenya and Nature Uganda, BCN strengthened local forest fire response and sustainable non-timber livelihoods.",
          "Field surveys completed under the programme culminated in dedicated regional publications, Birds of Resunga and Birds of Madane, released in December 2025.",
        ],
      },
    ],
    sourceNote: "BCN People Partner with Nature Phase III Report",
  },
  {
    slug: "wetlands-grasslands-biodiversity-livelihoods",
    title:
      "Sustainable management of Terai wetlands and grasslands enhances biodiversity and livelihoods",
    shortTitle: "Terai wetlands & grasslands: biodiversity and livelihoods",
    category: "Programme",
    placement: "center-report",
    shortDate: "22.07",
    publishedDate: "22 July 2026",
    isoDate: "2026-07-22",
    location: "Lowland Terai Wetlands & Grasslands, Nepal",
    readTime: "4 min read",
    excerpt:
      "Backed by the Darwin Initiative, BCN integrates seasonal grassland restoration and invasive weed removal with sustainable wetland livelihoods for surrounding communities.",
    leadDeck:
      "LOWLAND ALLUVIAL GRASSLANDS AND MARSHES SUPPORT NEPAL'S RAREST BUSTARDS, CRANES, AND MIGRATORY WATERBIRDS ALONGSIDE LOCAL FISHING AND FARMING HOUSEHOLDS.",
    image:
      "https://images.unsplash.com/photo-1501706362039-c06b2d715385?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Wetland birds foraging across open riverine marshland",
    imageCaption:
      "Healthy lowland wetlands sustain Bengal Florican, Sarus Crane, and winter waterbirds.",
    partners: "Darwin Initiative & Bird Conservation Nepal",
    keySpecies: ["Bengal Florican", "Sarus Crane", "Lesser Florican"],
    sections: [
      {
        heading: "Restoring grassland phantas and seasonal marshes",
        paragraphs: [
          "Under BCN's Darwin Initiative wetland and grassland management programme, field teams collaborate with community user groups to manage invasive species, maintain open nesting clearings, and regulate seasonal grazing around key lowland habitats.",
          "By pairing ecological monitoring with sustainable livelihood options, communities gain direct incentives to keep riverine marshes and alluvial grasslands intact for threatened birds.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Darwin Initiative Programme Summary",
  },
  {
    slug: "bcn-44th-annual-general-meeting-research-grant-2026",
    title:
      "44th Annual General Meeting & BCN Research Grant 2026 announced for Nepal's ornithology community",
    shortTitle: "44th AGM & BCN Research Grant 2026",
    category: "Events",
    placement: "center-report",
    shortDate: "12.12",
    publishedDate: "12 December 2026",
    isoDate: "2026-12-12",
    location: "Kathmandu & Nationwide",
    readTime: "3 min read",
    excerpt:
      "BCN convened its 44th Annual General Meeting in Kathmandu while opening applications for the 2026 BCN Research Grant supporting student field ornithology across Nepal.",
    leadDeck:
      "MEMBERS ACROSS STUDENT, GENERAL, NBCN, CORPORATE, AND LIFE TIERS GATHERED FOR BCN'S 44TH ANNUAL GENERAL MEETING ALONGSIDE NEW RESEARCH GRANT CALLS.",
    image:
      "https://images.unsplash.com/photo-1480044965905-02098d419e96?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Himalayan birdlife represented at BCN's annual gathering",
    imageCaption:
      "BCN's annual governance and grant cycles support emerging Nepali ornithologists.",
    partners: "Bird Conservation Nepal Executive Council & Secretariat",
    keySpecies: ["Spiny Babbler", "Himalayan Monal"],
    sections: [
      {
        heading: "Annual governance and student field grants",
        paragraphs: [
          "On 12 December 2026, Bird Conservation Nepal held its 44th Annual General Meeting in Kathmandu, reviewing annual conservation milestones, audited accounts, and upcoming Important Bird Area priorities.",
          "Alongside institutional updates and recruitment for an Agriculture Business and Marketing Officer, BCN opened the 2026 BCN Research Grant to fund Nepali students conducting field ornithology and threatened species surveys.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Secretariat Notices, Nov to Dec 2026",
  },

  // COLUMN 3: Right Stacked Photographic News Feed (5 stories)
  {
    slug: "bird-hunting-conservation-action-reveals-hope",
    title:
      "Bird hunting: conservation action reveals hope for the Yellow-breasted Bunting",
    shortTitle: "Bird hunting: conservation action reveals hope",
    category: "Species Recovery",
    placement: "right-brief",
    shortDate: "04.12",
    publishedDate: "4 December 2026",
    isoDate: "2026-12-04",
    location: "East Asian & Himalayan Flyways",
    readTime: "4 min read",
    excerpt:
      "Coordinated hunting enforcement and wetland monitoring across Asian migration corridors point to early signs of stabilization for the Critically Endangered Yellow-breasted Bunting.",
    leadDeck:
      "AFTER DECADES OF STEEP DECLINE DRIVEN BY ILLEGAL TRAPPING ALONG MIGRATION STOPOVERS, COORDINATED BIRDLIFE PARTNER ACTION ACROSS ASIA SHOWS MEASURABLE SIGNS OF HOPE.",
    image:
      "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Small migratory songbird perched on reed stems in Asian wetland habitat",
    imageCaption:
      "Safe stopover wetlands and reedbeds are essential for migratory songbirds and waterbirds crossing Nepal.",
    partners: "BirdLife International Flyway Partners & BCN",
    keySpecies: ["Yellow-breasted Bunting", "Sarus Crane"],
    sections: [
      {
        heading: "Coordinated action along migration bottlenecks",
        paragraphs: [
          "The Yellow-breasted Bunting was once among the most abundant songbirds across Eurasia before commercial trapping at roosting reedbeds pushed the species to Critically Endangered status. Recent monitoring across partner sites in Asia indicates that stronger legal enforcement, market crackdowns, and local wetland stewardship are beginning to slow losses.",
          "In Nepal, lowland grasslands and reedbeds in Koshi Tappu, Chitwan, and western Terai wetlands serve as seasonal staging and wintering grounds. BCN field teams continue monitoring migratory passerines alongside annual mid-winter waterbird counts.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal News Archive, 4 December 2026",
  },
  {
    slug: "bcn-selected-sixth-forest-impact-accelerator-cohort",
    title:
      "A proud moment for BCN: selected for BirdLife's Sixth Forest Impact Accelerator Cohort",
    shortTitle: "Selected for BirdLife's Sixth Forest Impact Accelerator Cohort",
    category: "Programme",
    placement: "right-brief",
    shortDate: "27.11",
    publishedDate: "27 November 2026",
    isoDate: "2026-11-27",
    location: "Mai Valley Forest Landscape IBA, Ilam",
    readTime: "3 min read",
    excerpt:
      "BirdLife International selected BCN among 10 global partners for its sixth Forest Impact Accelerator cohort, strengthening community-led forest restoration in eastern Nepal.",
    leadDeck:
      "BCN JOINS TEN BIRDLIFE PARTNERS WORLDWIDE IN THE SIXTH FOREST IMPACT ACCELERATOR COHORT TO SCALE COMMUNITY FOREST RESTORATION IN ILAM'S MAI VALLEY.",
    image:
      "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Forest bird perched in lush Himalayan broadleaf canopy in eastern Nepal",
    imageCaption:
      "Mai Valley's cloud forests shelter Satyr Tragopan, Spiny Babbler, and 375 recorded bird species.",
    partners: "BirdLife International Forest Impact Accelerator & BCN",
    keySpecies: [
      "Satyr Tragopan",
      "Spiny Babbler",
      "Rufous-throated Wren-Babbler",
      "Hoary-throated Barwing",
    ],
    sections: [
      {
        heading: "Scaling community forest governance in eastern Nepal",
        paragraphs: [
          "On 27 November 2026, BirdLife International named Bird Conservation Nepal as one of 10 global partners selected for the sixth cohort of its Forest Impact Accelerator. The programme provides technical mentorship, restoration planning tools, and institutional financing pathways for partner-led forest landscapes.",
          "BCN will channel cohort support into the Mai Valley Forest Landscape IBA in Ilam District, a critical eastern Himalayan corridor harbouring 375 recorded bird species.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Announcement, 27 November 2026",
  },
  {
    slug: "mai-valley-sustainable-cardamom-finance",
    title:
      "Mai Valley Forest Landscape: sustainable cardamom finance for 375 bird species",
    shortTitle: "Mai Valley: sustainable cardamom finance for people and birds",
    category: "Programme",
    placement: "right-brief",
    shortDate: "18.11",
    publishedDate: "18 November 2026",
    isoDate: "2026-11-18",
    location: "Ilam District, Koshi Province",
    readTime: "4 min read",
    excerpt:
      "Three farmer groups in Ilam pair improved cardamom drying technology and 'Wood Snipe' branding with a dedicated Cardamom and Bird Conservation benefit-sharing fund.",
    leadDeck:
      "IN NORTH-EASTERN NEPAL, SHADE-GROWN CARDAMOM FARMERS AND BCN ARE LINKING IMPROVED DRYING TECHNOLOGY WITH HABITAT PROTECTION ACROSS THE MAI VALLEY IBA.",
    image:
      "https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Colourful forest bird representing eastern Nepal's mid-hill biodiversity",
    imageCaption:
      "Shade-grown cardamom under native alder and oak canopy preserves mid-hill forest cover.",
    partners: "Bird Conservation Nepal & Ilam Farmer Groups",
    keySpecies: ["Wood Snipe", "Satyr Tragopan", "Spiny Babbler"],
    sections: [
      {
        heading: "Better spice drying, less fuelwood pressure",
        paragraphs: [
          "Across Ilam's Mai Valley Forest Landscape IBA, cardamom is a primary cash crop grown beneath forest shade. Traditional curing kilns consume heavy volumes of firewood harvested from surrounding broadleaf slopes.",
          "Under BCN's sustainable finance initiative, three local farmer groups adopted improved cardamom drying technology and 'Wood Snipe' conservation branding backed by a benefit-sharing fund.",
        ],
      },
    ],
    sourceNote: "BCN Mai Valley Programme Summary, 2026",
  },
  {
    slug: "sacred-flyways-black-necked-crane-limi-valley",
    title:
      "Sacred Flyways: surveying Black-necked Cranes in Humla's Limi Valley",
    shortTitle: "Sacred Flyways: Black-necked Crane surveys in Limi Valley",
    category: "Field Report",
    placement: "right-brief",
    shortDate: "02.11",
    publishedDate: "2 November 2026",
    isoDate: "2026-11-02",
    location: "Limi Valley IBA, Humla District",
    readTime: "4 min read",
    excerpt:
      "In partnership with the International Crane Foundation, BCN is documenting breeding status, wetland foraging ecology, and community stewardship along the Central Asian Flyway.",
    leadDeck:
      "AT HIGH-ALTITUDE WETLANDS IN FAR NORTH-WESTERN NEPAL, BCN AND THE INTERNATIONAL CRANE FOUNDATION ARE SECURING BREEDING AND STAGING HABITAT FOR THE BLACK-NECKED CRANE.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "High-altitude Himalayan mountain valley and alpine wetland terrain",
    imageCaption:
      "Limi Valley's alpine marshes form a critical high-altitude refuge in the Central Asian Flyway.",
    partners: "International Crane Foundation (ICF) & BCN",
    keySpecies: ["Black-necked Crane"],
    sections: [
      {
        heading: "Monitoring Nepal's rarest high-altitude breeding crane",
        paragraphs: [
          "Limi Valley in remote Humla District holds Nepal's only known breeding records of the Near Threatened Black-necked Crane (Grus nigricollis). Through the Sacred Flyways initiative with the International Crane Foundation, BCN biologists conduct systematic population, distribution, and breeding status surveys across Limi's alpine marshes.",
        ],
      },
    ],
    sourceNote: "BCN & International Crane Foundation Programme Brief",
  },
  {
    slug: "mid-winter-waterbird-census-nepal-wetlands",
    title:
      "Mid-Winter Waterbird Census opens volunteer counts across Nepal's wetlands",
    shortTitle: "Mid-Winter Waterbird Census: wetland counts across Nepal",
    category: "Events",
    placement: "right-brief",
    shortDate: "10.12",
    publishedDate: "10 December 2026",
    isoDate: "2026-12-10",
    location: "Koshi Tappu, Ghodaghodi, Jagadishpur & River Corridors",
    readTime: "3 min read",
    excerpt:
      "Ornithologists, conservation students, and wetland communities prepare synchronized January waterbird counts across Ramsar sites, reservoirs, and Terai river floodplains.",
    leadDeck:
      "PART OF THE ASIAN WATERBIRD CENSUS, NEPAL'S ANNUAL MID-WINTER COUNT TRACKS MIGRATORY DUCKS, STORKS, AND WADERS ACROSS MAJOR WETLAND SITES.",
    image:
      "https://images.unsplash.com/photo-1501706362039-c06b2d715385?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Waterbirds gathered on calm winter wetland waters",
    imageCaption:
      "Annual mid-winter counts track migratory waterbird trends across Nepal's wetlands.",
    partners: "Bird Conservation Nepal, Wetlands International & Local Bird Clubs",
    keySpecies: ["White Stork", "Black Stork", "Sarus Crane"],
    sections: [
      {
        heading: "Synchronized winter counts across Nepal's wetlands",
        paragraphs: [
          "Every January, BCN coordinates volunteer teams across Koshi Tappu, Chitwan, Jagadishpur Reservoir, Ghodaghodi Lake, and western river corridors to record wintering waterbirds. Standardized counts feed directly into the Asian Waterbird Census and national Ramsar wetland assessments.",
        ],
      },
    ],
    sourceNote: "Bird Conservation Nepal Mid-Winter Waterbird Census",
  },
];

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedNewsArticles(
  currentSlug: string,
  limit = 3
): NewsArticle[] {
  return NEWS_ARTICLES.filter((article) => article.slug !== currentSlug).slice(
    0,
    limit
  );
}
