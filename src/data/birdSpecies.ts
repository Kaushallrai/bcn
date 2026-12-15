import type { BirdSpeciesProfile } from "@/types/birds";

export const BIRD_SPECIES_PROFILES: BirdSpeciesProfile[] = [
  {
    slug: "himalayan-monal",
    commonName: "Himalayan Monal",
    nepaliName: "डाँफे",
    scientificName: "Lophophorus impejanus",
    family: "Phasianidae",
    conservationStatus: "LC",
    conservationStatusLabel: "Least Concern (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "2,100 to 4,500 m",
    habitat: "Subalpine oak, rhododendron, and birch forests above timberline",
    keySites: [
      "Sagarmatha National Park",
      "Annapurna Conservation Area",
      "Langtang National Park",
      "Rara National Park",
    ],
    summary:
      "Nepal's national bird, recognised for the male's iridescent metallic plumage and upturned crest. It forages by digging into alpine turf for roots, tubers, and soil invertebrates.",
    conservationNotes:
      "Legally protected under Nepal's National Parks and Wildlife Conservation Act. Monitored across Himalayan Important Bird and Biodiversity Areas (IBAs) for habitat disturbance and alpine pasture shifts.",
    image: "/images/hero/dafhe.png",
    imageAlt:
      "Himalayan Monal (Danphe) perched on a mossy alpine ridge before sunlit Himalayan peaks in Nepal",
    source: "BCN Protected Birds of Nepal / Official Checklist 2025",
  },
  {
    slug: "satyr-tragopan",
    commonName: "Satyr Tragopan",
    nepaliName: "मुनाल",
    scientificName: "Tragopan satyra",
    family: "Phasianidae",
    conservationStatus: "NT",
    conservationStatusLabel: "Near Threatened (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "2,200 to 4,250 m",
    habitat: "Moist temperate broadleaf and rhododendron-bamboo undergrowth",
    keySites: [
      "Mai Valley Forest Landscape IBA",
      "Annapurna Conservation Area",
      "Kanchenjunga Conservation Area",
      "Langtang National Park",
    ],
    summary:
      "A crimson-and-spotted forest pheasant of humid Himalayan slopes. Shy and elusive, males reveal blue facial wattles during spring courtship displays.",
    conservationNotes:
      "Legally protected in Nepal. Sensitive to undergrowth clearing, forest fires, and unsustainable bamboo harvesting in eastern and central mid-hills.",
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(25).png",
    imageAlt: "Satyr Tragopan (Munal) in moist Himalayan forest habitat",
    source: "BCN Protected Birds of Nepal",
  },
  {
    slug: "cheer-pheasant",
    commonName: "Cheer Pheasant",
    nepaliName: "चीर",
    scientificName: "Catreus wallichii",
    family: "Phasianidae",
    conservationStatus: "VU",
    conservationStatusLabel: "Vulnerable (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "1,445 to 3,050 m",
    habitat: "Steep grassy hillsides interspersed with scrub and scattered oak",
    keySites: [
      "Dhorpatan Hunting Reserve",
      "Rara National Park",
      "Annapurna Conservation Area",
      "Resunga Forest IBA",
    ],
    summary:
      "A cryptically barred pheasant restricted to western and central Himalayan grass slopes. Its ringing dawn calls echo across steep ravines in spring.",
    conservationNotes:
      "Protected under Nepal's NPWC Act. Vulnerable to dry-season grass burning and hunting; community monitoring in Dhorpatan and Gulmi supports habitat stewardship.",
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(20).png",
    imageAlt: "Cheer Pheasant on steep Himalayan grassy slope",
    source: "BCN Protected Birds of Nepal",
  },
  {
    slug: "bengal-florican",
    commonName: "Bengal Florican",
    nepaliName: "खरमजुर",
    scientificName: "Houbaropsis bengalensis",
    family: "Otididae",
    conservationStatus: "CR",
    conservationStatusLabel: "Critically Endangered (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "75 to 305 m",
    habitat: "Alluvial Terai grasslands with short grass clearings for display",
    keySites: [
      "Shuklaphanta National Park",
      "Koshi Tappu Wildlife Reserve",
      "Chitwan National Park",
      "Bardiya National Park",
    ],
    summary:
      "One of the rarest bustards in Asia, surviving in fragmented lowland grasslands of the Terai. Males perform aerial leaps above tall grass during the breeding season.",
    conservationNotes:
      "Legally protected in Nepal. Depends on careful seasonal grassland management, invasive species control, and disturbance-free breeding phantas.",
    image:
      "https://birdlifenepal.org/public/uploads/files/1462423014-Bengal-florican-Credit-Jonathan-Eames-edited.jpg",
    imageAlt: "Bengal Florican in lowland Terai grassland",
    source: "BCN Protected Birds of Nepal / Photo: Jonathan Eames",
  },
  {
    slug: "lesser-florican",
    commonName: "Lesser Florican",
    nepaliName: "सानो खरमजुर",
    scientificName: "Sypheotides indicus",
    family: "Otididae",
    conservationStatus: "CR",
    conservationStatusLabel: "Critically Endangered (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "75 to 250 m",
    habitat: "Monsoon grasslands and open lowland pastures of the Terai",
    keySites: [
      "Shuklaphanta National Park",
      "Chitwan National Park",
      "Koshi Tappu Wildlife Reserve",
    ],
    summary:
      "A small, striking monsoon-breeding bustard with ribbon-like head plumes in breeding males. Recorded only sporadically in Nepal's lowland reserves.",
    conservationNotes:
      "Protected under Nepal's NPWC Act. Conservation centres on maintaining undisturbed monsoon grassland mosaics in protected Terai landscapes.",
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(23).png",
    imageAlt: "Lesser Florican in Terai grassland",
    source: "BCN Protected Birds of Nepal",
  },
  {
    slug: "sarus-crane",
    commonName: "Sarus Crane",
    nepaliName: "सारस",
    scientificName: "Antigone antigone",
    family: "Gruidae",
    conservationStatus: "VU",
    conservationStatusLabel: "Vulnerable (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "75 to 300 m",
    habitat: "Natural wetlands, flooded paddy fields, and marshes of the western Terai",
    keySites: [
      "Lumbini Crane Sanctuary",
      "Jagadishpur Reservoir",
      "Kapilvastu Wetlands",
      "Rupandehi Farmlands",
    ],
    summary:
      "The world's tallest flying bird, revered across the Lumbini plains where pairs nest in shallow marshland bordered by traditional rice agriculture.",
    conservationNotes:
      "Legally protected in Nepal. Community wetland stewardship in Rupandehi and Kapilvastu protects nesting sites from wetland drainage and power-line collisions.",
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(24).png",
    imageAlt: "Sarus Crane standing in western Terai wetland",
    source: "BCN Protected Birds of Nepal",
  },
  {
    slug: "white-stork",
    commonName: "White Stork",
    nepaliName: "सेतो गरुड",
    scientificName: "Ciconia ciconia",
    family: "Ciconiidae",
    conservationStatus: "LC",
    conservationStatusLabel: "Least Concern (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "75 to 1,400 m",
    habitat: "Open marshes, floodplains, and agricultural wetlands during migration",
    keySites: [
      "Koshi Tappu Wildlife Reserve",
      "Chitwan National Park",
      "Ghodaghodi Lake Area",
    ],
    summary:
      "An uncommon passage migrant and winter visitor to Nepal's lowland floodplains, gliding on thermal currents along trans-Himalayan flyways.",
    conservationNotes:
      "Protected under Nepal's NPWC Act. Wetland monitoring along the Koshi and Narayani basins tracks seasonal stopover health.",
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(26).png",
    imageAlt: "White Stork in lowland wetland",
    source: "BCN Protected Birds of Nepal",
  },
  {
    slug: "black-stork",
    commonName: "Black Stork",
    nepaliName: "कालो गरुड",
    scientificName: "Ciconia nigra",
    family: "Ciconiidae",
    conservationStatus: "LC",
    conservationStatusLabel: "Least Concern (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "75 to 3,600 m",
    habitat: "Quiet riverbanks, braided Himalayan channels, and forested streams",
    keySites: [
      "Chitwan National Park",
      "Bardiya National Park",
      "Karnali River Basin",
      "Kali Gandaki Valley",
    ],
    summary:
      "A glossy black-and-white wading bird with crimson legs and bill, wintering along undisturbed riverbanks and migrating over high Himalayan passes.",
    conservationNotes:
      "Legally protected in Nepal. Sensitive to river sand-mining and disturbance along sandbars in winter staging areas.",
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(3).png",
    imageAlt: "Black Stork foraging along a river channel",
    source: "BCN Protected Birds of Nepal",
  },
  {
    slug: "great-hornbill",
    commonName: "Great Hornbill",
    nepaliName: "राजधनेश",
    scientificName: "Buceros bicornis",
    family: "Bucerotidae",
    conservationStatus: "VU",
    conservationStatusLabel: "Vulnerable (Protected in Nepal)",
    protectedInNepal: true,
    elevationRange: "100 to 1,500 m",
    habitat: "Mature broadleaf sal and riverine forests with tall fruiting figs",
    keySites: [
      "Chitwan National Park",
      "Bardiya National Park",
      "Parsa National Park",
      "Dang Deukhuri Foothills IBA",
    ],
    summary:
      "A towering canopy frugivore whose resonant wingbeats carry across mature Terai and Siwalik forests. Vital for dispersing large forest tree seeds.",
    conservationNotes:
      "Protected under Nepal's NPWC Act. Depends on old-growth nesting trees with natural cavities across the Churia and Terai Arc landscapes.",
    image:
      "https://birdlifenepal.org/public/uploads/files/Untitled_design_(21).png",
    imageAlt: "Great Hornbill perched in mature forest canopy",
    source: "BCN Protected Birds of Nepal",
  },
  {
    slug: "spiny-babbler",
    commonName: "Spiny Babbler",
    nepaliName: "काँडे भ्याकुर",
    scientificName: "Turdoides nipalensis",
    family: "Leiothrichidae",
    conservationStatus: "LC",
    conservationStatusLabel: "Least Concern (Endemic to Nepal)",
    protectedInNepal: false,
    endemicToNepal: true,
    elevationRange: "900 to 2,135 m",
    habitat: "Dense mid-hill scrub, secondary broadleaf forest, and terraced hillsides",
    keySites: [
      "Phulchoki Mountain Forest IBA",
      "Shivapuri Nagarjun National Park",
      "Resunga Forest IBA",
      "Mai Valley Forest Landscape IBA",
    ],
    summary:
      "Nepal's sole endemic bird species and the emblem of Bird Conservation Nepal. Skulking in dense mid-hill thickets, it announces itself with ringing vocalisations.",
    conservationNotes:
      "Tracked across mid-hill IBAs including Kathmandu Valley hills, Gulmi, and Ilam to ensure dense scrub corridors persist amid hill road expansion.",
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Mid-hill songbird perched in mossy broadleaf foliage",
    source: "BCN Flagship Species / Official Checklist 2025",
  },
  {
    slug: "white-rumped-vulture",
    commonName: "White-rumped Vulture",
    nepaliName: "डंगर गिद्ध",
    scientificName: "Gyps bengalensis",
    family: "Accipitridae",
    conservationStatus: "CR",
    conservationStatusLabel: "Critically Endangered",
    protectedInNepal: false,
    elevationRange: "75 to 1,800 m",
    habitat: "Open lowlands, riverine sal forests, and rural cattle landscapes",
    keySites: [
      "Shuklaphanta National Park & Bufferzone",
      "Nawalparasi Vulture Safe Feeding Site",
      "Dang Deukhuri Foothills IBA",
      "Koshi Tappu Bufferzone",
    ],
    summary:
      "A keystone scavenger whose regional population collapsed due to veterinary diclofenac. Now the focal species of Nepal's community-led Vulture Safe Zone network.",
    conservationNotes:
      "BCN and partners lead Vulture Safe Zones, NSAID pharmacy monitoring, community cow shelters, and the Vultures, Cows and People programme in Kanchanpur (2025 to 2028).",
    image:
      "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Large raptor soaring over open lowland foothills",
    source: "BCN Vulture Conservation Programme",
  },
  {
    slug: "black-necked-crane",
    commonName: "Black-necked Crane",
    nepaliName: "कालो गर्दने सारस",
    scientificName: "Grus nigricollis",
    family: "Gruidae",
    conservationStatus: "NT",
    conservationStatusLabel: "Near Threatened",
    protectedInNepal: false,
    elevationRange: "3,600 to 4,800 m",
    habitat: "High-altitude trans-Himalayan marshes, braided alpine streams, and wet meadows",
    keySites: [
      "Limi Valley IBA, Humla",
      "Upper Mustang",
      "Phoksundo Region",
    ],
    summary:
      "A high-altitude crane breeding on the Tibetan Plateau and documented in Nepal's remote trans-Himalayan wetlands of Humla.",
    conservationNotes:
      "Focal species of BCN's Sacred Flyways project with the International Crane Foundation in Limi Valley IBA, combining population surveys with community wetland stewardship.",
    image:
      "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Highland wading bird in alpine wetland",
    source: "BCN Sacred Flyways Programme",
  },
  {
    slug: "yellow-breasted-bunting",
    commonName: "Yellow-breasted Bunting",
    nepaliName: "बगेडी",
    scientificName: "Emberiza aureola",
    family: "Emberizidae",
    conservationStatus: "CR",
    conservationStatusLabel: "Critically Endangered",
    protectedInNepal: false,
    elevationRange: "75 to 1,400 m",
    habitat: "Lowland reedbeds, tall wet grasslands, and cultivated margins",
    keySites: [
      "Koshi Tappu Wildlife Reserve",
      "Chitwan National Park",
      "Shuklaphanta National Park",
    ],
    summary:
      "A long-distance migratory passerine that suffered precipitous declines across Asia due to trapping along migration routes, with recent conservation action showing cautious signs of hope.",
    conservationNotes:
      "Monitored through seasonal wetland surveys and international BirdLife flyway coordination against illegal hunting.",
    image:
      "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Small migratory songbird perched on grassland stem",
    source: "BCN News & BirdLife Asia Flyway Monitoring",
  },
  {
    slug: "wood-snipe",
    commonName: "Wood Snipe",
    nepaliName: "वन चाहा",
    scientificName: "Gallinago nemoricola",
    family: "Scolopacidae",
    conservationStatus: "VU",
    conservationStatusLabel: "Vulnerable",
    protectedInNepal: false,
    elevationRange: "1,800 to 4,300 m",
    habitat: "Damp alpine meadows, shaded forest streams, and mossy mid-hill gullies",
    keySites: [
      "Mai Valley Forest Landscape IBA",
      "Langtang National Park",
      "Annapurna Conservation Area",
    ],
    summary:
      "A secretive, dark-plumaged snipe of Himalayan streams and wet alpine scrub, featured as the flagship conservation brand for sustainable cardamom farming in Mai Valley.",
    conservationNotes:
      "Protected indirectly through BCN's Mai Valley sustainable finance and agroforestry initiative linking farmer livelihoods to forest stream integrity.",
    image:
      "https://images.unsplash.com/photo-1480044965905-02098d419e96?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Forest bird in shaded Himalayan woodland",
    source: "BCN Mai Valley Forest Landscape Programme",
  },
  {
    slug: "pink-headed-duck",
    commonName: "Pink-headed Duck",
    nepaliName: "गुलाबीटाउके हाँस",
    scientificName: "Rhodonessa caryophyllacea",
    family: "Anatidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (CR Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "75 to 250 m (historical)",
    habitat: "Historical lowland marshes and secluded tall-grass ponds of the Terai",
    keySites: ["Historical Terai Wetlands (Eastern and Central Lowlands)"],
    summary:
      "Once recorded in Nepal's lowland wetlands during the 19th and early 20th centuries. Listed as Regionally Extinct in Nepal in the 2025 Official Checklist.",
    conservationNotes:
      "No confirmed sightings in Nepal in modern decades. Serves as a stark reminder of historical lowland wetland conversion.",
    image:
      "https://images.unsplash.com/photo-1518992028580-6d57bd80f2dd?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Waterfowl on misted lowland marsh",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    slug: "white-bellied-heron",
    commonName: "White-bellied Heron",
    nepaliName: "सेतोपेटे बकुल्ला",
    scientificName: "Ardea insignis",
    family: "Ardeidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (CR Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "100 to 1,500 m (historical)",
    habitat: "Undisturbed foothill rivers and forested gravel bars",
    keySites: ["Historical Eastern Foothill Rivers"],
    summary:
      "One of the world's rarest herons, historically documented in Nepal's eastern river systems and now assessed as Regionally Extinct in Nepal.",
    conservationNotes:
      "Included among the 8 Regionally Extinct species in the 2025 Official Checklist. Riverine conservation in eastern Nepal remains critical for potential vagrants from Bhutan and Northeast India.",
    image:
      "https://images.unsplash.com/photo-1549608276-5786777e6587?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Large heron wading in quiet foothill river",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    slug: "black-breasted-parrotbill",
    commonName: "Black-breasted Parrotbill",
    nepaliName: "कालोछाती सुगाठूँडे",
    scientificName: "Paradoxornis flavirostris",
    family: "Paradoxornithidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (VU Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "75 to 300 m (historical)",
    habitat: "Dense tall lowland reedbeds and wet elephant-grass floodplains",
    keySites: ["Historical Eastern Terai Floodplains"],
    summary:
      "A reedbed specialist historically known from the eastern Terai lowlands. Assessed as Regionally Extinct in Nepal due to loss of extensive undisturbed reed swamps.",
    conservationNotes:
      "One of the 8 species listed as Regionally Extinct in Nepal under the DNPWC and BCN 2025 Official Checklist.",
    image:
      "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Reedbed passerine perched on tall grass",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    slug: "green-cochoa",
    commonName: "Green Cochoa",
    nepaliName: "हरियो कोकले",
    scientificName: "Cochoa viridis",
    family: "Turdidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (LC Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "1,200 to 1,800 m (historical)",
    habitat: "Dense evergreen broadleaf hill forests",
    keySites: ["Historical Eastern Mid-Hills"],
    summary:
      "A vividly coloured forest thrush historically recorded in Nepal's moist eastern hill forests, now listed as Regionally Extinct in Nepal.",
    conservationNotes:
      "Assessed as Regionally Extinct in Nepal in the 2025 Official Checklist while remaining extant elsewhere in Southeast Asia.",
    image:
      "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Forest thrush in dense broadleaf woodland",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    slug: "grey-browed-broadbill",
    commonName: "Grey-browed Broadbill",
    nepaliName: "फुस्रोआँखी चाँदीछाती",
    scientificName: "Serilophus rubropygius",
    family: "Eurylaimidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (LC Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "300 to 1,500 m (historical)",
    habitat: "Subtropical evergreen broadleaf forests of the eastern foothills",
    keySites: ["Historical Eastern Foothills (Koshi / Ilam)"],
    summary:
      "A distinctive forest broadbill with no confirmed modern records in Nepal, classified as Regionally Extinct in Nepal.",
    conservationNotes:
      "Included among Nepal's 8 Regionally Extinct species in the 2025 Official Checklist.",
    image:
      "https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Subtropical forest bird perched on mossy branch",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    slug: "jungle-bush-quail",
    commonName: "Jungle Bush-quail",
    nepaliName: "जङ्गली बट्टाई",
    scientificName: "Perdicula asiatica",
    family: "Phasianidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (LC Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "100 to 400 m (historical)",
    habitat: "Dry lowland scrub, open deciduous forest edges, and grass patches",
    keySites: ["Historical Western Terai Scrublands"],
    summary:
      "A small terrestrial gamebird historically recorded in Nepal's dry lowland scrub, now assessed as Regionally Extinct in Nepal.",
    conservationNotes:
      "Listed as Regionally Extinct in Nepal in the DNPWC and BCN 2025 Official Checklist.",
    image:
      "https://images.unsplash.com/photo-1480044965905-02098d419e96?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Ground-dwelling bird in dry grass scrub",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    slug: "brown-bush-warbler",
    commonName: "Brown Bush Warbler",
    nepaliName: "खैरो झाडी फिस्टो",
    scientificName: "Locustella luteoventris",
    family: "Locustellidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (LC Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "1,500 to 2,800 m (historical)",
    habitat: "Dense grassy clearings and montane bracken scrub",
    keySites: ["Historical Eastern Montane Scrub"],
    summary:
      "A skulking montane warbler with historical 19th-century records in Nepal and no confirmed modern presence, listed as Regionally Extinct in Nepal.",
    conservationNotes:
      "Included in the 8 Regionally Extinct species documented by the 2025 Official Checklist.",
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Small brown warbler in montane scrub",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
  {
    slug: "whooper-swan",
    commonName: "Whooper Swan",
    nepaliName: "राजहाँस",
    scientificName: "Cygnus cygnus",
    family: "Anatidae",
    conservationStatus: "RE",
    conservationStatusLabel: "Regionally Extinct in Nepal (LC Globally)",
    protectedInNepal: false,
    regionallyExtinctInNepal: true,
    elevationRange: "1,300 to 3,000 m (historical)",
    habitat: "Large highland and valley lakes during winter migration",
    keySites: ["Historical Kathmandu Valley Wetlands"],
    summary:
      "A large migratory northern swan historically recorded in the Kathmandu Valley in the 19th century, now listed as Regionally Extinct in Nepal.",
    conservationNotes:
      "Assessed as Regionally Extinct in Nepal in the 2025 Official Checklist while breeding across northern Eurasia.",
    image:
      "https://images.unsplash.com/photo-1518992028580-6d57bd80f2dd?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Large white migratory waterfowl on highland lake",
    source: "Birds of Nepal: An Official Checklist (DNPWC & BCN, 2025)",
  },
];

export const BIRD_SPECIES_MAP: Record<string, BirdSpeciesProfile> =
  Object.fromEntries(BIRD_SPECIES_PROFILES.map((s) => [s.slug, s]));
