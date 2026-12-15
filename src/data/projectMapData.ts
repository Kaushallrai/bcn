import type {
  ConservationProjectPin,
  ProjectCategory,
} from "@/types/projects";

export const CONSERVATION_PROJECT_PINS: ConservationProjectPin[] = [
  {
    id: "2026-mai-valley-accelerator",
    slug: "mai-valley-forest-impact-accelerator",
    year: 2026,
    period: "2026–2028",
    title: "Mai Valley Forest Impact Accelerator",
    shortSummary:
      "Community forest stewardship and avifauna monitoring across 375 recorded species in eastern Nepal's Mai Valley IBA.",
    category: "programme",
    location: "Mai Valley Forest Landscape IBA, Ilam",
    province: "Koshi",
    coordinates: { lat: 26.99, lon: 87.93 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(25).png",
    imageAlt: "Satyr Tragopan in eastern Himalayan montane forest",
    targetBirds: ["Satyr Tragopan", "Rufous-necked Hornbill", "Spiny Babbler"],
    partners: "BirdLife International Forest Impact Accelerator & BCN",
    news: [
      {
        id: "news-mai-2026-1",
        date: "Nov 2026",
        title: "BCN selected for Sixth Forest Impact Accelerator Cohort",
        summary:
          "Mai Valley Forest Landscape was chosen for BirdLife International's global cohort strengthening community-led forest restoration.",
        tag: "Programme Update",
      },
      {
        id: "news-mai-2026-2",
        date: "Nov 2026",
        title: "Birds of Mai Valley field checklist released",
        summary:
          "New BCN publication documents 375 recorded bird species across Ilam's mid-hill and cloud-forest corridors.",
        tag: "Publication",
      },
    ],
    source: "BCN Verified News & Publication (Nov 2026)",
  },
  {
    id: "2026-lamahi-youth-survey",
    slug: "dang-deukhuri-youth-bird-survey",
    year: 2026,
    period: "Oct 2026",
    title: "Dang Deukhuri & West Rapti Youth Field Survey",
    shortSummary:
      "Trained 25 local youth in bird identification, wetland monitoring, and vulture safety surveillance across two Terai IBAs.",
    category: "species-recovery",
    location: "Lamahi, Dang Deukhuri & West Rapti IBAs",
    province: "Lumbini",
    coordinates: { lat: 27.87, lon: 82.55 },
    image:
      "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "White-rumped Vulture soaring over Terai foothills",
    targetBirds: ["White-rumped Vulture", "Slender-billed Vulture"],
    partners: "Bird Conservation Nepal & Local Community Forest Groups",
    news: [
      {
        id: "news-lamahi-2026-1",
        date: "Oct 2026",
        title: "25 youth citizen scientists complete IBA field training",
        summary:
          "Participants completed transect surveys and pharmacy NSAID awareness outreach across Dang Deukhuri and West Rapti.",
        tag: "Field Story",
      },
    ],
    source: "BCN Verified Field Story (Oct 2026)",
  },
  {
    id: "2026-walk-for-birds",
    slug: "walk-for-birds-lalitpur-2026",
    year: 2026,
    period: "2026",
    title: "6th Walk for Birds — Phulchoki Corridor",
    shortSummary:
      "Annual public conservation walk and citizen-science bird count from Ranikot to Lakuribhanjyang supporting mid-hill forest protection.",
    category: "milestone",
    location: "Ranikot to Lakuribhanjyang, Lalitpur",
    province: "Bagmati",
    coordinates: { lat: 27.58, lon: 85.43 },
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Spiny Babbler in mid-hill broadleaf scrub",
    targetBirds: ["Spiny Babbler", "Kalij Pheasant", "Blue Whistling Thrush"],
    partners: "Bird Conservation Nepal & Kathmandu Birding Community",
    news: [
      {
        id: "news-walk-2026-1",
        date: "2026",
        title: "Hundreds join 6th annual Walk for Birds in Lalitpur",
        summary:
          "Conservationists, students, and local residents recorded mid-hill woodland species along the Phulchoki–Lakuribhanjyang ridge.",
        tag: "Community Event",
      },
    ],
    source: "BCN Verified Event Record (2026)",
  },
  {
    id: "2025-vultures-cows-people",
    slug: "vultures-cows-and-people-shuklaphanta",
    year: 2025,
    period: "2025–2028",
    title: "Vultures, Cows & People — Shuklaphanta VSZ",
    shortSummary:
      "Establishing Nepal's second Vulture Safe Zone alongside regenerative livestock care and community cow shelters benefiting ~1,500 households.",
    category: "programme",
    location: "Shuklaphanta National Park & Bufferzone, Kanchanpur",
    province: "Sudurpashchim",
    coordinates: { lat: 28.87, lon: 80.22 },
    image:
      "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Critically Endangered vulture over Shuklaphanta grasslands",
    targetBirds: [
      "White-rumped Vulture",
      "Slender-billed Vulture",
      "Red-headed Vulture",
    ],
    partners: "Darwin Initiative, RSPB, BCN & Renewable World",
    news: [
      {
        id: "news-vcp-2025-1",
        date: "Oct 2025",
        title: "Darwin Initiative programme launches in Kanchanpur",
        summary:
          "Three-year initiative strengthens diclofenac-free livestock stewardship and community-run cow shelters around Shuklaphanta.",
        tag: "Launch",
      },
      {
        id: "news-vcp-2025-2",
        date: "Dec 2025",
        title: "Pharmacy NSAID surveillance expands across bufferzone",
        summary:
          "Field teams and local vets partnered with agro-vets to verify safe veterinary painkillers for cattle.",
        tag: "Field Update",
      },
    ],
    source: "BCN Verified Programme (Oct 2025)",
  },
  {
    id: "2025-official-checklist-902",
    slug: "birds-of-nepal-official-checklist-2025",
    year: 2025,
    period: "Dec 2025",
    title: "Birds of Nepal: Official Checklist (902 Species)",
    shortSummary:
      "DNPWC and BCN released the updated national avifauna checklist confirming 902 recorded species, 40 globally threatened, and 8 regionally extinct.",
    category: "milestone",
    location: "DNPWC & BCN, Kathmandu",
    province: "Bagmati",
    coordinates: { lat: 27.72, lon: 85.32 },
    image: "/images/hero/dafhe.png",
    imageAlt: "Himalayan Monal (Danphe) in the Nepal Himalayas",
    targetBirds: ["Himalayan Monal", "Spiny Babbler", "Bengal Florican"],
    partners: "Department of National Parks and Wildlife Conservation & BCN",
    news: [
      {
        id: "news-checklist-2025-1",
        date: "Dec 2025",
        title: "Nepal's official bird list reaches 902 species",
        summary:
          "The 2025 Official Checklist updates national conservation priorities across all seven provinces.",
        tag: "National Milestone",
      },
    ],
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    id: "2025-resunga-madane-iba",
    slug: "resunga-madane-community-forest-conservation",
    year: 2025,
    period: "2022–2025",
    title: "Resunga & Madane Forest IBA Conservation",
    shortSummary:
      "Community forest fire mitigation, sustainable livelihoods, and mid-hill bird checklists protecting Nepal's endemic Spiny Babbler.",
    category: "programme",
    location: "Resunga & Madane Forest IBAs, Gulmi",
    province: "Lumbini",
    coordinates: { lat: 28.07, lon: 83.25 },
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Mid-hill forest bird habitat in Resunga and Madane",
    targetBirds: [
      "Spiny Babbler",
      "Rufous-throated Wren-Babbler",
      "White-rumped Vulture",
    ],
    partners: "BCN, BirdLife International, DANIDA/CISU & DOF BirdLife Denmark",
    news: [
      {
        id: "news-resunga-2025-1",
        date: "Dec 2025",
        title: "Birds of Resunga & Birds of Madane checklists published",
        summary:
          "Comprehensive field guides document mid-hill forest avifauna and community stewardship outcomes in Gulmi.",
        tag: "Publication",
      },
    ],
    source: "BCN Verified Programme & Publications (Dec 2025)",
  },
  {
    id: "2025-birds-of-bardiya",
    slug: "bardiya-sal-forest-riverine-survey",
    year: 2025,
    period: "Dec 2025",
    title: "Bardiya Forest & Riverine Bird Survey",
    shortSummary:
      "Systematic assessment of lowland sal forest, grassland, and Karnali riverine corridors culminating in the Birds of Bardiya publication.",
    category: "milestone",
    location: "Bardiya National Park, Bardiya",
    province: "Lumbini",
    coordinates: { lat: 28.45, lon: 81.38 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(24).png",
    imageAlt: "Great Hornbill in lowland sal forest of Bardiya",
    targetBirds: ["Great Hornbill", "Bengal Florican", "Sarus Crane"],
    partners: "BCN & Bardiya National Park",
    news: [
      {
        id: "news-bardiya-2025-1",
        date: "Dec 2025",
        title: "Birds of Bardiya field guide released",
        summary:
          "Documents key breeding and wintering populations across Bardiya's sal woodlands and floodplain grasslands.",
        tag: "Publication",
      },
    ],
    source: "BCN Verified Publication (Dec 2025)",
  },
  {
    id: "2025-sacred-flyways-limi",
    slug: "sacred-flyways-limi-valley-humla",
    year: 2025,
    period: "2024–2026",
    title: "Sacred Flyways — High-Altitude Wetlands",
    shortSummary:
      "Community-led protection of trans-Himalayan peatlands and breeding grounds for the Black-necked Crane in remote Limi Valley.",
    category: "species-recovery",
    location: "Limi Valley IBA, Humla",
    province: "Karnali",
    coordinates: { lat: 30.23, lon: 81.53 },
    image:
      "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Black-necked Crane in high-altitude trans-Himalayan wetland",
    targetBirds: ["Black-necked Crane"],
    partners: "BCN & Limi Valley Local Communities",
    news: [
      {
        id: "news-limi-2025-1",
        date: "2025",
        title: "High-altitude wetland monitoring confirms crane nesting",
        summary:
          "Local guardians recorded seasonal arrival and habitat conditions along Limi Valley's 3,960 m alpine wetlands.",
        tag: "Field Monitoring",
      },
    ],
    source: "BCN Sacred Flyways Programme",
  },
  {
    id: "2024-koshi-tappu-grasslands",
    slug: "koshi-tappu-bengal-florican-recovery",
    year: 2024,
    period: "2023–2025",
    title: "Koshi Tappu Grassland & Wetland Recovery",
    shortSummary:
      "Alluvial grassland management, invasive species clearing, and seasonal wetland counts protecting Critically Endangered Bengal Florican.",
    category: "species-recovery",
    location: "Koshi Tappu Wildlife Reserve, Sunsari",
    province: "Koshi",
    coordinates: { lat: 26.64, lon: 87.01 },
    image:
      "https://birdlifenepal.org/public/uploads/files/1462423014-Bengal-florican-Credit-Jonathan-Eames-edited.jpg",
    imageAlt: "Bengal Florican in Koshi Tappu alluvial grassland",
    targetBirds: ["Bengal Florican", "Swamp Francolin", "Lesser Adjutant"],
    partners: "BCN, DNPWC & Koshi Tappu Bufferzone Communities",
    news: [
      {
        id: "news-koshi-2024-1",
        date: "2024",
        title: "Annual Koshi Tappu waterbird & grassland census completed",
        summary:
          "Survey teams tracked winter migratory waterfowl and display territories of male Bengal Floricans.",
        tag: "Survey",
      },
    ],
    source: "BCN Wetland & Grassland Conservation Programme",
  },
  {
    id: "2023-vulture-action-plan",
    slug: "nawalparasi-jatayu-vulture-safe-zone",
    year: 2023,
    period: "2006–Present",
    title: "Jatayu Restaurant & Vulture Safe Zone",
    shortSummary:
      "World's first community-managed vulture safe feeding site in Pithauli, driving recovery of Critically Endangered Gyps vultures in Nepal.",
    category: "programme",
    location: "Pithauli, Nawalpur (Chitwan Bufferzone)",
    province: "Gandaki",
    coordinates: { lat: 27.64, lon: 84.12 },
    image:
      "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Vultures gathering at community-managed Jatayu Restaurant",
    targetBirds: [
      "White-rumped Vulture",
      "Slender-billed Vulture",
      "Egyptian Vulture",
    ],
    partners: "BCN, DNPWC, NTNC & Jatayu Restaurant Management Committee",
    news: [
      {
        id: "news-vcap-2023-1",
        date: "Aug 2023",
        title: "National Vulture Conservation Action Plan published",
        summary:
          "Updated national strategy builds on Pithauli's community model to keep Nepal's skies free of toxic NSAIDs.",
        tag: "Policy & Action Plan",
      },
    ],
    source: "BCN Vulture Conservation Action Plan (Aug 2023)",
  },
  {
    id: "2022-chitwan-floodplain-monitoring",
    slug: "chitwan-riverine-bird-corridor",
    year: 2022,
    period: "2022–2024",
    title: "Chitwan Riverine & Grassland Corridor Monitoring",
    shortSummary:
      "Long-term population monitoring of threatened tall-grassland and riverine birds along the Rapti and Narayani floodplains.",
    category: "species-recovery",
    location: "Chitwan National Park, Chitwan",
    province: "Bagmati",
    coordinates: { lat: 27.53, lon: 84.45 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(23).png",
    imageAlt: "Threatened grassland bird in Chitwan National Park",
    targetBirds: ["Bengal Florican", "Lesser Florican", "Great Hornbill"],
    partners: "BCN & Chitwan National Park",
    news: [
      {
        id: "news-chitwan-2022-1",
        date: "2022",
        title: "Floodplain grassland transect report shared with park wardens",
        summary:
          "Findings informed controlled grassland cutting schedules to protect ground-nesting species.",
        tag: "Field Report",
      },
    ],
    source: "BCN National Park Monitoring Archive",
  },
  {
    id: "2021-lumbini-sarus-crane",
    slug: "lumbini-farmland-sarus-crane-sanctuary",
    year: 2021,
    period: "2021–2024",
    title: "Lumbini Farmland & Sarus Crane Protection",
    shortSummary:
      "Working with Rupandehi and Kapilvastu farming communities to protect wetland nesting sites of Nepal's tallest flying bird.",
    category: "species-recovery",
    location: "Lumbini Crane Sanctuary & Jagadishpur, Rupandehi",
    province: "Lumbini",
    coordinates: { lat: 27.49, lon: 83.27 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(26).png",
    imageAlt: "Sarus Crane in Lumbini farmland wetlands",
    targetBirds: ["Sarus Crane"],
    partners: "BCN, Lumbini Development Trust & Local Farmers",
    news: [
      {
        id: "news-lumbini-2021-1",
        date: "2021",
        title: "Community wetland guardians safeguard Sarus Crane nests",
        summary:
          "Local schools and farmers partnered with BCN to reduce nest disturbance during the monsoon breeding season.",
        tag: "Community Action",
      },
    ],
    source: "BCN Protected Species Programme",
  },
  {
    id: "2019-annapurna-alpine-pheasants",
    slug: "annapurna-alpine-pheasant-monitoring",
    year: 2019,
    period: "2019–2023",
    title: "Annapurna Alpine Pheasant & Raptor Monitoring",
    shortSummary:
      "High-elevation transect surveys tracking Himalayan Monal, Cheer Pheasant, and migratory raptors across Annapurna Conservation Area.",
    category: "species-recovery",
    location: "Annapurna Conservation Area, Kaski & Mustang",
    province: "Gandaki",
    coordinates: { lat: 28.38, lon: 83.92 },
    image: "/images/hero/dafhe.png",
    imageAlt: "Himalayan Monal on an alpine ridge in Annapurna",
    targetBirds: ["Himalayan Monal", "Cheer Pheasant", "Steppe Eagle"],
    partners: "BCN & Annapurna Conservation Area Project (ACAP)",
    news: [
      {
        id: "news-acap-2019-1",
        date: "2019",
        title: "Autumn raptor migration count recorded over Thoolakharka",
        summary:
          "Observers tallied thousands of migrating raptors moving along the Himalayan foothills.",
        tag: "Migration Count",
      },
    ],
    source: "BCN High-Altitude Monitoring Archive",
  },
  {
    id: "2018-ghodaghodi-ramsar",
    slug: "ghodaghodi-lake-ramsar-bird-sanctuary",
    year: 2018,
    period: "2018–2023",
    title: "Ghodaghodi Ramsar Wetland Stewardship",
    shortSummary:
      "Community wetland restoration and waterbird conservation in Kailali's largest natural oxbow lake system.",
    category: "programme",
    location: "Ghodaghodi Lake Area, Kailali",
    province: "Sudurpashchim",
    coordinates: { lat: 28.69, lon: 80.95 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(20).png",
    imageAlt: "Wetland birds at Ghodaghodi Lake Ramsar Site",
    targetBirds: ["Cotton Pygmy-goose", "Lesser Adjutant", "Sarus Crane"],
    partners: "BCN & Ghodaghodi Area Conservation Forum",
    news: [
      {
        id: "news-ghodaghodi-2018-1",
        date: "2018",
        title: "Ghodaghodi designated Nepal's first Bird Sanctuary",
        summary:
          "Provincial and local bodies formally recognized Ghodaghodi's wetlands as a flagship community bird sanctuary.",
        tag: "Milestone",
      },
    ],
    source: "BCN Wetland Conservation Archive",
  },
  {
    id: "2026-kanchenjunga-cloud-forest",
    slug: "kanchenjunga-cloud-forest-bird-survey",
    year: 2026,
    period: "2025–2026",
    title: "Kanchenjunga Cloud-Forest Avifauna Survey",
    shortSummary:
      "High-elevation transect monitoring of eastern Himalayan pheasants and laughingthrushes across Taplejung's community-managed forests.",
    category: "species-recovery",
    location: "Kanchenjunga Conservation Area, Taplejung",
    province: "Koshi",
    coordinates: { lat: 27.64, lon: 87.84 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(25).png",
    imageAlt: "Satyr Tragopan in Kanchenjunga montane forest",
    targetBirds: ["Satyr Tragopan", "Blood Pheasant", "Rufous-necked Hornbill"],
    partners: "BCN & Kanchenjunga Conservation Area Management Council",
    news: [
      {
        id: "news-kca-2026-1",
        date: "Feb 2026",
        title: "Winter cloud-forest bird survey completed in Taplejung",
        summary:
          "Biologists and local citizen scientists recorded key indicator species along the Ghunsa and Olangchung Gola corridors.",
        tag: "Field Survey",
      },
    ],
    source: "BCN Eastern Himalaya Field Monitoring",
  },
  {
    id: "2025-rara-wetland-waterbirds",
    slug: "rara-lake-high-altitude-waterbird-count",
    year: 2025,
    period: "2025",
    title: "Rara Lake Alpine Waterbird Census",
    shortSummary:
      "Mid-winter waterbird monitoring and alpine conifer habitat assessment around Nepal's largest high-altitude lake in Mugu.",
    category: "species-recovery",
    location: "Rara National Park, Mugu",
    province: "Karnali",
    coordinates: { lat: 29.53, lon: 82.09 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(20).png",
    imageAlt: "Alpine waterbirds at Rara Lake National Park",
    targetBirds: ["Himalayan Monal", "Common Coot", "Great Crested Grebe"],
    partners: "BCN & Rara National Park",
    news: [
      {
        id: "news-rara-2025-1",
        date: "Jan 2025",
        title: "Asian Waterbird Census records migratory flocks at Rara",
        summary:
          "Teams documented winter roosting waterfowl and conifer-forest resident birds across the Rara basin.",
        tag: "Census",
      },
    ],
    source: "BCN Asian Waterbird Census Archive",
  },
  {
    id: "2025-langtang-rhododendron-corridor",
    slug: "langtang-gosainkunda-bird-corridor",
    year: 2025,
    period: "2024–2026",
    title: "Langtang–Gosainkunda Alpine Bird Corridor",
    shortSummary:
      "Climate-resilient habitat monitoring across temperate rhododendron forests and high-altitude Ramsar wetlands in Rasuwa.",
    category: "programme",
    location: "Langtang National Park & Gosainkunda, Rasuwa",
    province: "Bagmati",
    coordinates: { lat: 28.21, lon: 85.51 },
    image: "/images/hero/dafhe.png",
    imageAlt: "Himalayan Monal in Langtang alpine forest",
    targetBirds: ["Himalayan Monal", "Satyr Tragopan", "Ibisbill"],
    partners: "BCN & Langtang National Park",
    news: [
      {
        id: "news-langtang-2025-1",
        date: "May 2025",
        title: "Spring altitudinal migration transects completed in Rasuwa",
        summary:
          "Surveyors logged breeding elevation shifts for montane pheasants and riverine Ibisbill.",
        tag: "Research",
      },
    ],
    source: "BCN Himalayan Corridor Programme",
  },
  {
    id: "2024-sagarmatha-high-himalaya",
    slug: "sagarmatha-alpine-raptor-monitoring",
    year: 2024,
    period: "2024",
    title: "Sagarmatha High-Altitude Raptor & Pheasant Watch",
    shortSummary:
      "Monitoring Himalayan Griffon, Lammergeier, and alpine pheasants along Khumbu valleys with Sherpa conservation stewards.",
    category: "species-recovery",
    location: "Sagarmatha National Park, Solukhumbu",
    province: "Koshi",
    coordinates: { lat: 27.81, lon: 86.71 },
    image: "/images/hero/dafhe.png",
    imageAlt: "Himalayan Monal in Sagarmatha National Park",
    targetBirds: ["Himalayan Monal", "Bearded Vulture", "Himalayan Griffon"],
    partners: "BCN & Sagarmatha National Park Bufferzone",
    news: [
      {
        id: "news-khumbu-2024-1",
        date: "Oct 2024",
        title: "High-altitude vulture roosts mapped in Solukhumbu",
        summary:
          "Field teams documented cliff-nesting sites and safe carcass disposal practices in Khumbu.",
        tag: "Field Update",
      },
    ],
    source: "BCN High-Himalaya Monitoring Record",
  },
  {
    id: "2024-parsa-sal-forest-hornbills",
    slug: "parsa-sal-forest-hornbill-conservation",
    year: 2024,
    period: "2023–2025",
    title: "Parsa–Churia Sal Forest & Hornbill Protection",
    shortSummary:
      "Protecting mature nesting trees and forest corridors for Great Hornbill and lowland woodpeckers across Parsa National Park.",
    category: "programme",
    location: "Parsa National Park, Parsa & Makwanpur",
    province: "Madhesh",
    coordinates: { lat: 27.28, lon: 84.88 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(24).png",
    imageAlt: "Great Hornbill perched in Churia sal forest",
    targetBirds: ["Great Hornbill", "Oriental Pied Hornbill"],
    partners: "BCN & Parsa National Park",
    news: [
      {
        id: "news-parsa-2024-1",
        date: "Nov 2024",
        title: "Nest-tree mapping protects old-growth Churia forest stands",
        summary:
          "Community forest user groups tagged 18 active hornbill cavity trees along the Churia foothills.",
        tag: "Habitat Protection",
      },
    ],
    source: "BCN Lowland Forest Programme",
  },
  {
    id: "2024-jagadishpur-ramsar-census",
    slug: "jagadishpur-reservoir-waterbird-sanctuary",
    year: 2024,
    period: "2024",
    title: "Jagadishpur Reservoir Bird Sanctuary Stewardship",
    shortSummary:
      "Waterbird census, reedbed restoration, and community ecotourism supporting thousands of wintering ducks and storks in Kapilvastu.",
    category: "programme",
    location: "Jagadishpur Reservoir Ramsar Site, Kapilvastu",
    province: "Lumbini",
    coordinates: { lat: 27.62, lon: 83.1 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(20).png",
    imageAlt: "Migratory waterbirds at Jagadishpur Reservoir",
    targetBirds: ["Lesser Adjutant", "Sarus Crane", "Ferruginous Duck"],
    partners: "BCN, DNPWC & Jagadishpur Wetland Management Committee",
    news: [
      {
        id: "news-jagadishpur-2024-1",
        date: "Jan 2024",
        title: "Over 12,000 wintering waterbirds counted at Jagadishpur",
        summary:
          "Annual mid-winter census confirmed strong migratory numbers following invasive water hyacinth clearing.",
        tag: "Waterbird Census",
      },
    ],
    source: "BCN Wetland Stewardship Programme",
  },
  {
    id: "2023-dhorpatan-cheer-pheasant",
    slug: "dhorpatan-cheer-pheasant-survey",
    year: 2023,
    period: "2023–2024",
    title: "Dhorpatan Cheer Pheasant Call-Count Survey",
    shortSummary:
      "Dawn call-count monitoring and grassland fire awareness protecting Vulnerable Cheer Pheasant populations in western Nepal.",
    category: "species-recovery",
    location: "Dhorpatan Hunting Reserve, Baglung & Rukum",
    province: "Gandaki",
    coordinates: { lat: 28.5, lon: 83.05 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(21).png",
    imageAlt: "Cheer Pheasant in steep mid-hill scrub grassland",
    targetBirds: ["Cheer Pheasant", "Himalayan Monal"],
    partners: "BCN & Dhorpatan Hunting Reserve",
    news: [
      {
        id: "news-dhorpatan-2023-1",
        date: "May 2023",
        title: "Spring call counts map Cheer Pheasant strongholds",
        summary:
          "Field biologists worked with local herders to reduce spring burning during pheasant nesting.",
        tag: "Survey",
      },
    ],
    source: "BCN Galliformes Conservation Programme",
  },
  {
    id: "2023-pokhara-phewa-wetland",
    slug: "pokhara-valley-lake-cluster-conservation",
    year: 2023,
    period: "2023",
    title: "Pokhara Lake Cluster Waterbird & Raptor Watch",
    shortSummary:
      "Wetland bird monitoring across Phewa, Begnas, and Rupa lakes paired with school-level bird conservation clubs.",
    category: "milestone",
    location: "Pokhara Valley Lake Cluster, Kaski",
    province: "Gandaki",
    coordinates: { lat: 28.21, lon: 83.96 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(20).png",
    imageAlt: "Waterbirds across Pokhara Ramsar lakes",
    targetBirds: ["White-rumped Vulture", "Egyptian Vulture", "Comb Duck"],
    partners: "BCN, Pokhara Bird Society & Local Schools",
    news: [
      {
        id: "news-pokhara-2023-1",
        date: "Feb 2023",
        title: "Pokhara lake cluster wetlands census published",
        summary:
          "Joint count with Pokhara Bird Society highlighted key roosting reeds around Rupa and Dipang lakes.",
        tag: "Wetland Count",
      },
    ],
    source: "BCN & Pokhara Bird Society Archive",
  },
  {
    id: "2022-makalu-barun-iba",
    slug: "makalu-barun-biodiversity-corridor",
    year: 2022,
    period: "2022",
    title: "Makalu Barun Eastern Forest IBA Assessment",
    shortSummary:
      "Baseline avifauna assessment across subtropical to alpine elevation zones in Sankhuwasabha's Arun River valley.",
    category: "milestone",
    location: "Makalu Barun National Park, Sankhuwasabha",
    province: "Koshi",
    coordinates: { lat: 27.67, lon: 87.17 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(25).png",
    imageAlt: "Eastern Himalayan forest bird habitat in Makalu Barun",
    targetBirds: ["Rufous-necked Hornbill", "Satyr Tragopan", "Wren-Babbler"],
    partners: "BCN & Makalu Barun National Park",
    news: [
      {
        id: "news-makalu-2022-1",
        date: "Nov 2022",
        title: "Arun valley bird diversity assessment completed",
        summary:
          "Documented over 300 forest and riverine species across the steep elevational gradient of Makalu Barun.",
        tag: "Assessment",
      },
    ],
    source: "BCN Important Bird Area (IBA) Programme",
  },
  {
    id: "2022-dhanusha-wetlands-adjutant",
    slug: "dhanusha-farmland-lesser-adjutant-protection",
    year: 2022,
    period: "2022–2024",
    title: "Mithila Farmland & Lesser Adjutant Nest Protection",
    shortSummary:
      "Community nest-tree conservation in Dhanusha and Mahottari protecting breeding colonies of Vulnerable Lesser Adjutant storks.",
    category: "species-recovery",
    location: "Dhanushadham & Farmland Wetlands, Dhanusha",
    province: "Madhesh",
    coordinates: { lat: 26.82, lon: 86.03 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(26).png",
    imageAlt: "Stork nesting in Madhesh farmland wetlands",
    targetBirds: ["Lesser Adjutant", "Asian Openbill"],
    partners: "BCN & Mithila Wildlife Trust",
    news: [
      {
        id: "news-dhanusha-2022-1",
        date: "Sep 2022",
        title: "Local guardians protect 34 Lesser Adjutant nests",
        summary:
          "Farmers and village youth partnered to protect silk-cotton nesting trees across eastern Madhesh.",
        tag: "Community Action",
      },
    ],
    source: "BCN Terai Farmland Bird Initiative",
  },
  {
    id: "2021-shey-phoksundo-snowcock",
    slug: "shey-phoksundo-trans-himalayan-survey",
    year: 2021,
    period: "2021",
    title: "Shey Phoksundo Trans-Himalayan Bird Survey",
    shortSummary:
      "High-mountain avifauna survey across Dolpa's arid valleys and alpine lakes documenting Tibetan Snowcock and Golden Eagle.",
    category: "milestone",
    location: "Shey Phoksundo National Park, Dolpa",
    province: "Karnali",
    coordinates: { lat: 29.21, lon: 82.95 },
    image:
      "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "High-altitude trans-Himalayan bird habitat in Dolpa",
    targetBirds: ["Tibetan Snowcock", "Golden Eagle", "Bearded Vulture"],
    partners: "BCN & Shey Phoksundo National Park",
    news: [
      {
        id: "news-dolpa-2021-1",
        date: "Oct 2021",
        title: "Trans-Himalayan baseline bird list updated for Dolpa",
        summary:
          "Expedition recorded high-elevation breeding raptors and alpine accentors around Phoksundo Lake.",
        tag: "Field Survey",
      },
    ],
    source: "BCN Trans-Himalayan Research Archive",
  },
  {
    id: "2020-api-nampa-far-west",
    slug: "api-nampa-montane-bird-corridor",
    year: 2020,
    period: "2020–2022",
    title: "Api Nampa Far-West Montane Forest Survey",
    shortSummary:
      "Documenting western Himalayan pheasant and raptor populations across Darchula's high-altitude oak and conifer forests.",
    category: "species-recovery",
    location: "Api Nampa Conservation Area, Darchula",
    province: "Sudurpashchim",
    coordinates: { lat: 29.85, lon: 80.78 },
    image: "/images/hero/dafhe.png",
    imageAlt: "Himalayan Monal in far-western Himalayan mountains",
    targetBirds: ["Himalayan Monal", "Cheer Pheasant", "Steppe Eagle"],
    partners: "BCN & Api Nampa Conservation Area",
    news: [
      {
        id: "news-api-2020-1",
        date: "Nov 2020",
        title: "Far-west montane bird inventory expands regional data",
        summary:
          "Survey filled critical distribution gaps for western Himalayan pheasants in Sudurpashchim.",
        tag: "Research",
      },
    ],
    source: "BCN Far-West Conservation Archive",
  },
  {
    id: "2019-shivapuri-kathmandu-iba",
    slug: "shivapuri-nagarjun-urban-forest-monitoring",
    year: 2019,
    period: "2019–Present",
    title: "Shivapuri–Nagarjun Watershed & Bird Monitoring",
    shortSummary:
      "Long-term seasonal bird counts and citizen-science walks safeguarding Kathmandu Valley's primary watershed forest.",
    category: "programme",
    location: "Shivapuri Nagarjun National Park, Kathmandu",
    province: "Bagmati",
    coordinates: { lat: 27.81, lon: 85.39 },
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Spiny Babbler in Shivapuri Nagarjun forest",
    targetBirds: ["Spiny Babbler", "Kalij Pheasant", "Mountain Hawk-Eagle"],
    partners: "BCN & Shivapuri Nagarjun National Park",
    news: [
      {
        id: "news-shivapuri-2019-1",
        date: "2019",
        title: "Monthly Kathmandu Valley bird counts engage youth",
        summary:
          "Over 300 species continue to rely on Shivapuri's broadleaf watershed forest.",
        tag: "Citizen Science",
      },
    ],
    source: "BCN Kathmandu Valley Monitoring Programme",
  },
  {
    id: "2017-khaptad-plateau-biodiversity",
    slug: "khaptad-highland-meadow-bird-survey",
    year: 2017,
    period: "2017",
    title: "Khaptad Highland Meadow & Forest Bird Survey",
    shortSummary:
      "Avifauna inventory of Khaptad's rolling sub-alpine meadows and oak-rhododendron forests across four far-western districts.",
    category: "milestone",
    location: "Khaptad National Park, Doti & Bajhang",
    province: "Sudurpashchim",
    coordinates: { lat: 29.38, lon: 81.15 },
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(21).png",
    imageAlt: "Sub-alpine meadow bird habitat in Khaptad National Park",
    targetBirds: ["Himalayan Monal", "Koklass Pheasant", "Golden Bush-Robin"],
    partners: "BCN & Khaptad National Park",
    news: [
      {
        id: "news-khaptad-2017-1",
        date: "2017",
        title: "Khaptad checklist documents 280+ highland bird species",
        summary:
          "Survey established baseline monitoring plots for sub-alpine meadow birds in Sudurpashchim.",
        tag: "Publication",
      },
    ],
    source: "BCN Protected Area Survey Archive",
  },
];

export const PROJECT_TIMELINE_YEARS: number[] = Array.from(
  new Set(CONSERVATION_PROJECT_PINS.map((p) => p.year))
).sort((a, b) => a - b);

export function getProjectsForYear(year: number): ConservationProjectPin[] {
  return CONSERVATION_PROJECT_PINS.filter((p) => p.year === year);
}

export function getProjectCategoryCounts(projects: ConservationProjectPin[]): {
  programme: number;
  speciesRecovery: number;
  milestone: number;
  uniqueSpecies: number;
  uniqueLocations: number;
} {
  let programme = 0;
  let speciesRecovery = 0;
  let milestone = 0;
  const speciesSet = new Set<string>();
  const locationSet = new Set<string>();

  for (const p of projects) {
    if (p.category === "programme") programme += 1;
    else if (p.category === "species-recovery") speciesRecovery += 1;
    else if (p.category === "milestone") milestone += 1;

    for (const bird of p.targetBirds) speciesSet.add(bird);
    locationSet.add(p.province);
  }

  return {
    programme,
    speciesRecovery,
    milestone,
    uniqueSpecies: speciesSet.size,
    uniqueLocations: locationSet.size,
  };
}

export const ALL_PROJECT_CATEGORIES: ProjectCategory[] = [
  "programme",
  "species-recovery",
  "milestone",
];
