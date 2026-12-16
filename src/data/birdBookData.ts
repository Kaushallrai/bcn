import { BIRD_SPECIES_PROFILES } from "@/data/birdSpecies";
import type { IucnStatus, ResidencyStatus } from "@/types/birds";

export interface BirdSiteCoordinate {
  name: string;
  province: string;
  lat: number;
  lon: number;
}

export interface BirdPhysicalSpecs {
  length: string;
  wingspan: string;
  weight: string;
  plumage: string;
}

export interface BirdCallProfile {
  description: string;
  durationSec: number;
  baseFreqHz: number;
  pattern: "whistle" | "trill" | "bugle" | "chatter" | "boom" | "melody";
}

export interface BirdPageComposition {
  leftHeroImage: string;
  leftSecondaryImage: string;
  leftDetailImage: string;
  panoramicImage: string;
  panoramicCaption: string;
  habitatCaption: string;
  leftCutoutImage?: string;
  leftBackCutoutImage?: string;
  leftFlightBwCutoutImage?: string;
  leftHeroPosition?: string;
  rightHeroImage: string;
  rightCutoutImage?: string;
  rightHeroPosition?: string;
  hasTransparentCutouts?: boolean;
  layoutVariant:
    | "cutout-monograph"
    | "panoramic-bleed"
    | "editorial-offset"
    | "magazine-split";
}

export interface BirdBookEntry {
  number: number;
  catalogueCode: string;
  leftPageNumber: number;
  rightPageNumber: number;
  slug: string;
  commonName: string;
  nepaliName: string;
  scientificName: string;
  order: string;
  family: string;
  displayWord: string;
  editorialIntro: string;
  detailedDescription: string;
  fieldMarks: string;
  breedingSeason: string;
  conservationNotes: string;
  physical: BirdPhysicalSpecs;
  habitatSummary: string;
  dietBehaviour: string;
  conservationStatus: IucnStatus;
  conservationStatusLabel: string;
  protectedInNepal: boolean;
  endemicToNepal?: boolean;
  elevationRange: string;
  minElevationM: number;
  maxElevationM: number;
  residency: ResidencyStatus;
  sites: BirdSiteCoordinate[];
  callProfile: BirdCallProfile;
  composition: BirdPageComposition;
  source: string;
}

const SITE_COORDS: Record<string, BirdSiteCoordinate> = {
  "Sagarmatha National Park": { name: "Sagarmatha National Park", province: "Koshi", lat: 27.93, lon: 86.72 },
  "Annapurna Conservation Area": { name: "Annapurna Conservation Area", province: "Gandaki", lat: 28.45, lon: 83.95 },
  "Langtang National Park": { name: "Langtang National Park", province: "Bagmati", lat: 28.21, lon: 85.51 },
  "Rara National Park": { name: "Rara National Park", province: "Karnali", lat: 29.53, lon: 82.08 },
  "Mai Valley Forest Landscape IBA": { name: "Mai Valley Forest IBA", province: "Koshi", lat: 27.03, lon: 87.92 },
  "Kanchenjunga Conservation Area": { name: "Kanchenjunga Conservation Area", province: "Koshi", lat: 27.71, lon: 87.91 },
  "Dhorpatan Hunting Reserve": { name: "Dhorpatan Hunting Reserve", province: "Gandaki", lat: 28.58, lon: 83.06 },
  "Resunga Forest IBA": { name: "Resunga Forest IBA", province: "Lumbini", lat: 28.07, lon: 83.25 },
  "Shuklaphanta National Park": { name: "Shuklaphanta National Park", province: "Sudurpashchim", lat: 28.86, lon: 80.22 },
  "Koshi Tappu Wildlife Reserve": { name: "Koshi Tappu Wildlife Reserve", province: "Koshi", lat: 26.64, lon: 87.01 },
  "Chitwan National Park": { name: "Chitwan National Park", province: "Bagmati", lat: 27.53, lon: 84.45 },
  "Bardiya National Park": { name: "Bardiya National Park", province: "Lumbini", lat: 28.45, lon: 81.38 },
  "Lumbini Farmland IBA": { name: "Lumbini Farmland IBA", province: "Lumbini", lat: 27.47, lon: 83.27 },
  "Jagadishpur Reservoir": { name: "Jagadishpur Reservoir", province: "Lumbini", lat: 27.62, lon: 83.1 },
  "Phulchowki Mountain Forest IBA": { name: "Phulchowki Mountain Forest IBA", province: "Bagmati", lat: 27.57, lon: 85.4 },
  "Shivapuri Nagarjun National Park": { name: "Shivapuri Nagarjun National Park", province: "Bagmati", lat: 27.8, lon: 85.38 },
  "Makalu Barun National Park": { name: "Makalu Barun National Park", province: "Koshi", lat: 27.77, lon: 87.17 },
  "Shey Phoksundo National Park": { name: "Shey Phoksundo National Park", province: "Karnali", lat: 29.2, lon: 82.95 },
  "Parsa National Park": { name: "Parsa National Park", province: "Madhesh", lat: 27.32, lon: 84.88 },
  "Banke National Park": { name: "Banke National Park", province: "Lumbini", lat: 28.18, lon: 81.89 },
  "Ghodaghodi Lake Area": { name: "Ghodaghodi Lake Area", province: "Sudurpashchim", lat: 28.69, lon: 80.95 },
  "Upper Mustang": { name: "Upper Mustang", province: "Gandaki", lat: 29.18, lon: 83.96 },
  "Humla Valley": { name: "Humla Valley", province: "Karnali", lat: 29.97, lon: 81.82 },
  "Kathmandu Valley": { name: "Kathmandu Valley", province: "Bagmati", lat: 27.71, lon: 85.32 },
  "Api Nampa Conservation Area": { name: "Api Nampa Conservation Area", province: "Sudurpashchim", lat: 29.88, lon: 80.85 },
};

// Verified Unsplash wildlife & Himalayan habitat photography pool (configured in next.config.ts)
const PHOTO_POOL = {
  monalMain: "/images/hero/dafhe.png",
  monalCutout: "/images/hero/dafhe-foreground.png",
  himalayaRidge: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
  alpineForest: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
  teraiWetland: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85",
  birdPerchA: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=85",
  birdPerchB: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=1200&q=85",
  birdFlightA: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=85",
  birdWaderA: "https://images.unsplash.com/photo-1549608276-5786777e6587?auto=format&fit=crop&w=1200&q=85",
  birdRaptorA: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=1200&q=85",
  birdCraneA: "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?auto=format&fit=crop&w=1200&q=85",
  birdSongA: "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=1200&q=85",
  birdKingfisher: "https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=1200&q=85",
  birdDuck: "https://images.unsplash.com/photo-1518992028580-6d57bd80f2dd?auto=format&fit=crop&w=1200&q=85",
  birdOwl: "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?auto=format&fit=crop&w=1200&q=85",
  birdGround: "https://images.unsplash.com/photo-1480044965905-02098d419e96?auto=format&fit=crop&w=1200&q=85",
  birdHeronB: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=1200&q=85",
  birdRobin: "https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=1200&q=85",
  birdEagle: "https://images.unsplash.com/photo-1557401620-67270b61ea82?auto=format&fit=crop&w=1200&q=85",
  birdParakeet: "https://images.unsplash.com/photo-1520808663317-647b476a81b9?auto=format&fit=crop&w=1200&q=85",
  birdSwallow: "https://images.unsplash.com/photo-1501706362039-c06b2d715385?auto=format&fit=crop&w=1200&q=85",
  birdWoodpecker: "https://images.unsplash.com/photo-1574068468668-a05a11f871da?auto=format&fit=crop&w=1200&q=85",
} as const;

interface FlagshipEnrichment {
  order: string;
  displayWord: string;
  editorialIntro: string;
  detailedDescription: string;
  fieldMarks?: string;
  breedingSeason?: string;
  physical: BirdPhysicalSpecs;
  dietBehaviour: string;
  minElevationM: number;
  maxElevationM: number;
  residency: ResidencyStatus;
  callProfile: BirdCallProfile;
  secondaryImage: string;
  detailImage: string;
  rightHeroImage: string;
  panoramicImage?: string;
  leftCutoutImage?: string;
  leftBackCutoutImage?: string;
  leftFlightBwCutoutImage?: string;
  rightCutoutImage?: string;
  hasTransparentCutouts?: boolean;
  preferredLayout?: BirdPageComposition["layoutVariant"];
}

const FLAGSHIP_ENRICHMENT: Record<string, FlagshipEnrichment> = {
  "himalayan-monal": {
    order: "Galliformes",
    displayWord: "MONAL",
    editorialIntro:
      "Nepal's national bird inhabits sunlit subalpine ridges where rhododendron scrub meets bare rock. The male's metallic copper, emerald, and sapphire plumage shifts colour with every turn of the mountain light, making it one of the most radiant pheasants on Earth.",
    detailedDescription:
      "Recognised immediately by its curled metallic-green crest and luminous rufous tail, the Himalayan Monal descends into sheltered birch, oak, and conifer valleys during winter snowstorms before climbing back above 4,000 metres in spring. Females wear finely streaked earth-brown plumage with a crisp white throat patch and blue orbital ring that conceals them seamlessly on open alpine turf.",
    fieldMarks:
      "Male shows spatula-tipped metallic crest, fiery copper nape, turquoise-green mantle, and a bright white lower-back patch visible in flight. Female is mottled brown with a white throat and blue eye-ring.",
    breedingSeason:
      "April to June across high subalpine slopes following snowmelt. Nests in shallow scrapes sheltered beneath boulders, juniper roots, or fallen timber; clutch of 3 to 5 buff speckled eggs incubated solely by the female for 27 days.",
    physical: {
      length: "63 to 72 cm",
      wingspan: "84 to 92 cm",
      weight: "1,800 to 2,380 g",
      plumage: "Iridescent green, copper, violet, white lower back; female mottled brown",
    },
    dietBehaviour:
      "Digs vigorously into thawed alpine turf with its stout, slightly hooked bill for tubers, roots, tender shoots, berries, and soil-dwelling beetle larvae. Often forages in small winter groups of three to six birds along south-facing slopes.",
    minElevationM: 2100,
    maxElevationM: 4500,
    residency: "Altitudinal Migrant",
    callProfile: {
      description: "Ringing, curlew-like upward whistle echoing across high ravines",
      durationSec: 4.5,
      baseFreqHz: 1480,
      pattern: "whistle",
    },
    secondaryImage: "/images/birds/monal-back.png",
    detailImage: "/images/birds/monal-flight-bw.png",
    rightHeroImage: "/images/birds/monal-profile.png",
    leftCutoutImage: "/images/birds/monal-front.png",
    leftBackCutoutImage: "/images/birds/monal-back.png",
    leftFlightBwCutoutImage: "/images/birds/monal-flight-bw.png",
    rightCutoutImage: "/images/birds/monal-profile.png",
    panoramicImage: "/images/hero/dafhe.png",
    hasTransparentCutouts: true,
    preferredLayout: "cutout-monograph",
  },
  "satyr-tragopan": {
    order: "Galliformes",
    displayWord: "TRAGOPAN",
    editorialIntro:
      "Hidden within dripping temperate oak and ringal bamboo groves, the Satyr Tragopan is one of the Himalayas' most elusive pheasants. Its crimson breast studded with black-bordered white ocelli glows briefly in forest clearings at dawn.",
    detailedDescription:
      "Unlike open-slope pheasants, the Satyr Tragopan rarely ventures far from dense montane cover. During spring courtship, the male inflates vivid cobalt-blue facial horns and an ornate lappet patterned with scarlet spots, calling from mossy branches before slipping silently back into undergrowth.",
    fieldMarks:
      "Male displays rich vermilion underparts spotted with black-ringed white ocelli and black head plumes. Female is warm rufous-brown with delicate buff shaft-streaks and unspotted rufous tail.",
    breedingSeason:
      "May to June. Builds twig-and-moss nests off the ground in rhododendron or bamboo tangles; clutch typically 2 to 4 buff eggs.",
    preferredLayout: "panoramic-bleed",
    panoramicImage: PHOTO_POOL.alpineForest,
    physical: {
      length: "67 to 72 cm (male), 57 cm (female)",
      wingspan: "76 to 84 cm",
      weight: "1,500 to 2,100 g",
      plumage: "Deep crimson with white eye-spots; female rufous-brown with buff streaks",
    },
    dietBehaviour:
      "Browses tender fern fronds, bamboo shoots, moss, rhododendron petals, berries, and forest-floor invertebrates. Roosts high in mossy oak canopies overnight.",
    minElevationM: 2200,
    maxElevationM: 4250,
    residency: "Altitudinal Migrant",
    callProfile: {
      description: "Plaintive, rising wailing notes delivered repeatedly at first light",
      durationSec: 5.0,
      baseFreqHz: 820,
      pattern: "bugle",
    },
    secondaryImage: PHOTO_POOL.alpineForest,
    detailImage: PHOTO_POOL.birdPerchB,
    rightHeroImage: PHOTO_POOL.birdPerchB,
  },
  "cheer-pheasant": {
    order: "Galliformes",
    displayWord: "CHEER",
    editorialIntro:
      "A specialist of precipitous western Himalayan grass slopes, the Cheer Pheasant trades bright colour for intricate buff-and-charcoal barring. At dawn and dusk, mated pairs announce their territories with piercing duets across steep valleys.",
    detailedDescription:
      "Confined to open grassy hillsides punctuated by rocky outcrops and scattered oak, the Cheer Pheasant forms tight family coveys that remain faithful to a single slope year-round. Its long, graduated tail and shaggy crest give it an unmistakable silhouette when gliding down steep ravines.",
    physical: {
      length: "90 to 118 cm (including long tail)",
      wingspan: "72 to 80 cm",
      weight: "1,250 to 1,700 g",
      plumage: "Warm buff and grey finely barred black, scarlet facial skin, long wispy crest",
    },
    dietBehaviour:
      "Excavates roots, bulbs, grass rhizomes, and insects on open slopes. Feeds primarily in the cool hours after sunrise and before dusk.",
    minElevationM: 1445,
    maxElevationM: 3050,
    residency: "Resident",
    callProfile: {
      description: "Loud, sharp 'chir-a-pir' calls given in synchronized dawn choruses",
      durationSec: 4.2,
      baseFreqHz: 1120,
      pattern: "chatter",
    },
    secondaryImage: PHOTO_POOL.himalayaRidge,
    detailImage: PHOTO_POOL.birdGround,
    rightHeroImage: PHOTO_POOL.birdGround,
  },
  "bengal-florican": {
    order: "Otidiformes",
    displayWord: "FLORICAN",
    editorialIntro:
      "Among the rarest grassland birds on Earth, the Bengal Florican survives in Nepal's protected alluvial Terai phantas. Each spring, males vault vertically above tall grass in a flashing black-and-white display flight.",
    detailedDescription:
      "Velvety jet-black on the head, neck, and underparts with pure white wings that gleam in flight, the male Bengal Florican depends on a fine mosaic of short grazing swards beside tall Saccharum grassland. Females are sandy-buff and cryptically patterned, nesting directly on the ground.",
    physical: {
      length: "66 to 68 cm",
      wingspan: "130 to 140 cm",
      weight: "1,250 to 2,250 g",
      plumage: "Male glossy black body with snow-white wings; female warm buff barred dark brown",
    },
    dietBehaviour:
      "Omnivorous grassland forager taking tender grass shoots, wild mustard flowers, grasshoppers, beetles, lizards, and small frogs during morning and late-afternoon walks.",
    minElevationM: 75,
    maxElevationM: 305,
    residency: "Resident",
    callProfile: {
      description: "Low humming croak accompanied by audible wing-flutter during leaps",
      durationSec: 3.8,
      baseFreqHz: 390,
      pattern: "boom",
    },
    secondaryImage: PHOTO_POOL.teraiWetland,
    detailImage: PHOTO_POOL.birdCraneA,
    rightHeroImage: PHOTO_POOL.teraiWetland,
  },
  "lesser-florican": {
    order: "Otidiformes",
    displayWord: "FLORICAN",
    editorialIntro:
      "A slender monsoon visitor to Nepal's lowland grasslands, the Lesser Florican is celebrated for its astonishing aerial leaps. Males sprout delicate spatula-tipped head plumes and jump hundreds of times a day to advertise their territory.",
    detailedDescription:
      "Smaller and more delicate than the Bengal Florican, this critically endangered bustard arrives with the southwest monsoon when tall lowland grasses begin to flush green. Outside the breeding season, males moult into sandy-brown plumage resembling females.",
    physical: {
      length: "46 to 51 cm",
      wingspan: "95 to 105 cm",
      weight: "510 to 740 g",
      plumage: "Breeding male black head and neck with white collar and three spatulate ear plumes",
    },
    dietBehaviour:
      "Hunts grasshoppers, beetles, winged termites, and spiders while striding deliberately through damp monsoon grass, supplemented by young shoots and seeds.",
    minElevationM: 75,
    maxElevationM: 250,
    residency: "Summer Visitor",
    callProfile: {
      description: "Frog-like rattling 'krak' uttered at the peak of each vertical jump",
      durationSec: 3.5,
      baseFreqHz: 620,
      pattern: "chatter",
    },
    secondaryImage: PHOTO_POOL.teraiWetland,
    detailImage: PHOTO_POOL.birdGround,
    rightHeroImage: PHOTO_POOL.birdGround,
  },
  "sarus-crane": {
    order: "Gruiformes",
    displayWord: "SARUS",
    editorialIntro:
      "Standing taller than any other flying bird, the Sarus Crane is an enduring emblem of Nepal's Terai wetlands and flooded rice fields. Lifelong pairs perform unison trumpeting duets and sweeping wing dances across the Lumbini plains.",
    detailedDescription:
      "Clad in soft silver-grey plumage accented by a bare crimson head and upper neck, the Sarus Crane thrives where natural marshes border traditional smallholder agriculture. Pairs construct wide reed-mound nests surrounded by shallow water during the monsoon months.",
    physical: {
      length: "152 to 156 cm",
      wingspan: "240 to 250 cm",
      weight: "6,300 to 8,400 g",
      plumage: "Uniform pale pearl-grey body, bare red papillose head and upper neck, grey crown",
    },
    dietBehaviour:
      "Probes shallow wetlands and paddies for aquatic tubers, sedge rhizomes, frogs, snails, crabs, small fish, and fallen grain.",
    minElevationM: 75,
    maxElevationM: 300,
    residency: "Resident",
    callProfile: {
      description: "Resonant, far-carrying bugling duet given with bills raised skyward",
      durationSec: 5.2,
      baseFreqHz: 540,
      pattern: "bugle",
    },
    secondaryImage: PHOTO_POOL.teraiWetland,
    detailImage: PHOTO_POOL.birdCraneA,
    rightHeroImage: PHOTO_POOL.birdCraneA,
  },
  "white-stork": {
    order: "Ciconiiformes",
    displayWord: "STORK",
    editorialIntro:
      "Soaring effortlessly on thermal columns above the Terai plains, the White Stork links Nepal's winter marshes to distant breeding grounds across Central Asia. Its crisp white-and-black wing pattern is unmistakable against winter skies.",
    detailedDescription:
      "A stately winter visitor and passage migrant, the White Stork stalks slowly through open wetlands, floodplains, and damp agricultural meadows. Though largely silent away from nesting colonies, birds communicate with resonant mechanical bill-clattering.",
    physical: {
      length: "100 to 115 cm",
      wingspan: "155 to 215 cm",
      weight: "2,300 to 4,400 g",
      plumage: "Snow-white body with jet-black flight feathers, bright vermilion bill and long red legs",
    },
    dietBehaviour:
      "Walks methodically across wet meadows and river margins seizing frogs, earthworms, large insects, rodents, and small wetland reptiles.",
    minElevationM: 75,
    maxElevationM: 1400,
    residency: "Winter Visitor",
    callProfile: {
      description: "Dry rhythmic bill-clattering accompanied by subtle hissing breaths",
      durationSec: 3.6,
      baseFreqHz: 460,
      pattern: "chatter",
    },
    secondaryImage: PHOTO_POOL.teraiWetland,
    detailImage: PHOTO_POOL.birdWaderA,
    rightHeroImage: PHOTO_POOL.birdWaderA,
  },
  "black-stork": {
    order: "Ciconiiformes",
    displayWord: "STORK",
    editorialIntro:
      "Shy and solitary compared with its white relative, the Black Stork frequents quiet gravel riverbeds and braided Himalayan foothill streams. In direct sunlight its dark plumage flashes metallic bronze, emerald, and violet.",
    detailedDescription:
      "Wintering along undisturbed stretches of the Koshi, Karnali, and Narayani river systems, the Black Stork wades in clear shallow currents scanning for fish. Passage flocks also cross high Himalayan valleys during autumn and spring migrations.",
    physical: {
      length: "95 to 100 cm",
      wingspan: "144 to 155 cm",
      weight: "2,800 to 3,200 g",
      plumage: "Glossy black upperparts and neck with green-purple sheen, pure white belly, crimson bill",
    },
    dietBehaviour:
      "Stalks slowly in clear flowing streams and backwaters, striking rapidly at small fish, amphibians, aquatic insects, and freshwater crabs.",
    minElevationM: 75,
    maxElevationM: 3200,
    residency: "Winter Visitor",
    callProfile: {
      description: "Soft whistling 'chee-lee' and quiet rasping calls during flight",
      durationSec: 4.0,
      baseFreqHz: 980,
      pattern: "whistle",
    },
    secondaryImage: PHOTO_POOL.teraiWetland,
    detailImage: PHOTO_POOL.birdHeronB,
    rightHeroImage: PHOTO_POOL.birdHeronB,
  },
  "great-hornbill": {
    order: "Bucerotiformes",
    displayWord: "HORNBILL",
    editorialIntro:
      "The heavy whoosh of Great Hornbill wingbeats announces intact old-growth forest long before the bird appears above the sal canopy. Crowned with a sculpted golden casque, it is a keystone disperser of tropical forest figs.",
    detailedDescription:
      "Dependent on towering, hollow-bearing trees for nesting, the female seals herself inside a tree cavity for over three months while the male delivers hundreds of wild figs and forest fruits through a narrow vertical slit. Protected by law in Nepal, it persists in Chitwan, Bardiya, and Parsa.",
    physical: {
      length: "95 to 120 cm",
      wingspan: "152 to 178 cm",
      weight: "2,150 to 3,400 g",
      plumage: "Black-and-white wings, creamy-yellow neck stained with preen oil, massive curved yellow casque",
    },
    dietBehaviour:
      "Primarily frugivorous, swallowing wild figs and drupes whole and dispersing viable seeds across kilometres of lowland forest; also takes tree lizards and large insects.",
    minElevationM: 100,
    maxElevationM: 1500,
    residency: "Resident",
    callProfile: {
      description: "Deep, booming 'kok-kok' roars carrying across forest ridges",
      durationSec: 4.8,
      baseFreqHz: 310,
      pattern: "boom",
    },
    secondaryImage: PHOTO_POOL.alpineForest,
    detailImage: PHOTO_POOL.birdParakeet,
    rightHeroImage: PHOTO_POOL.birdParakeet,
  },
  "spiny-babbler": {
    order: "Passeriformes",
    displayWord: "BABBLER",
    editorialIntro:
      "Nepal's sole endemic bird species, the Spiny Babbler was considered lost to science for over a century until its rediscovery in 1948. It thrives in dense mid-hill scrub across the Mahabharat and Siwalik foothills.",
    detailedDescription:
      "Unassuming in olive-brown plumage with pale throat streaking and stiff, spine-like shafts on its throat feathers, the Spiny Babbler reveals itself best in spring when males perch atop exposed bushes to pour out a rich, bubbling repertoire of mimetic phrases.",
    physical: {
      length: "24 to 26 cm",
      wingspan: "28 to 31 cm",
      weight: "58 to 72 g",
      plumage: "Earthy brown upperparts, pale whitish throat with dark shaft-streaks, stout dark bill",
    },
    dietBehaviour:
      "Forages actively near ground level in dense thickets for beetles, caterpillars, ants, berries, and wild figs, often hopping in small loose parties outside breeding season.",
    minElevationM: 900,
    maxElevationM: 2135,
    residency: "Resident",
    callProfile: {
      description: "Loud, rolling flute-like phrases mixed with chattering notes",
      durationSec: 4.4,
      baseFreqHz: 1320,
      pattern: "melody",
    },
    secondaryImage: PHOTO_POOL.alpineForest,
    detailImage: PHOTO_POOL.birdSongA,
    rightHeroImage: PHOTO_POOL.birdRobin,
  },
  "white-rumped-vulture": {
    order: "Accipitriformes",
    displayWord: "VULTURE",
    editorialIntro:
      "Once numbering in the tens of millions across South Asia, the White-rumped Vulture suffered a catastrophic decline driven by veterinary diclofenac. Today, Nepal's community-led Vulture Safe Zones are guiding its steady return.",
    detailedDescription:
      "Easily distinguished in flight by its crisp white underwing coverts and bright white lower back contrasting against dark charcoal flight feathers, this colonial tree-nesting scavenger performs an irreplaceable ecological service by rapidly clearing carcasses across the Terai.",
    physical: {
      length: "75 to 93 cm",
      wingspan: "192 to 215 cm",
      weight: "3,500 to 5,200 g",
      plumage: "Dark slate-brown body, clean white rump and underwing lining, white neck ruff",
    },
    dietBehaviour:
      "Obligate scavenger soaring high on morning thermals to locate carcasses. Feeds communally in boisterous groups, stripping soft tissue within minutes.",
    minElevationM: 75,
    maxElevationM: 1800,
    residency: "Resident",
    callProfile: {
      description: "Hoarse hisses, cackles, and rasping grunts at communal roosts",
      durationSec: 3.4,
      baseFreqHz: 420,
      pattern: "boom",
    },
    secondaryImage: PHOTO_POOL.teraiWetland,
    detailImage: PHOTO_POOL.birdEagle,
    rightHeroImage: PHOTO_POOL.birdEagle,
  },
  "black-necked-crane": {
    order: "Gruiformes",
    displayWord: "CRANE",
    editorialIntro:
      "Sacred across Himalayan highland communities, the Black-necked Crane breeds in high-altitude Tibetan Plateau marshes and visits Nepal's remote northern valleys including Humla and Upper Mustang.",
    detailedDescription:
      "The only truly alpine crane species, it pairs a pale ash-grey body with a velvety black head, neck, and trailing tertial plumes, crowned by a small crimson patch. Families forage patiently in icy glacial streams and barley stubble.",
    physical: {
      length: "115 to 139 cm",
      wingspan: "220 to 235 cm",
      weight: "5,000 to 6,200 g",
      plumage: "Ash-white body, black head and upper neck, white post-ocular patch, red crown",
    },
    dietBehaviour:
      "Probes alpine bogs and harvested mountain fields for tubers, roots, insects, snails, frogs, and fallen highland barley.",
    minElevationM: 2800,
    maxElevationM: 4800,
    residency: "Summer Visitor",
    callProfile: {
      description: "Clear, musical bugling notes ringing across thin mountain air",
      durationSec: 4.8,
      baseFreqHz: 690,
      pattern: "bugle",
    },
    secondaryImage: PHOTO_POOL.himalayaRidge,
    detailImage: PHOTO_POOL.birdCraneA,
    rightHeroImage: PHOTO_POOL.birdCraneA,
  },
  "white-bellied-heron": {
    order: "Pelecaniformes",
    displayWord: "HERON",
    editorialIntro:
      "One of the world's rarest and least-known wading birds, the White-bellied Heron haunts pristine boulder-strewn Himalayan foothill rivers. Motionless beside clear turquoise rapids, it waits with absolute stillness before striking.",
    detailedDescription:
      "Towering above other forest herons, this critically endangered species wears slate-grey upperparts paired with a luminous white belly and long drooping nape plumes. Its disappearance from disturbed river corridors underscores the urgency of protecting free-flowing Himalayan waterways.",
    physical: {
      length: "127 cm",
      wingspan: "195 to 210 cm",
      weight: "2,000 to 2,600 g",
      plumage: "Deep slate-grey wings and neck, bright white underparts, long dagger-like bill",
    },
    dietBehaviour:
      "Solitary ambush hunter standing motionless in fast-flowing gravel rivers to spear snow trout, mahseer fingerlings, and riverine frogs.",
    minElevationM: 100,
    maxElevationM: 1500,
    residency: "Resident",
    callProfile: {
      description: "Deep, resonant croaking 'fraaank' uttered when flushed along rivers",
      durationSec: 3.9,
      baseFreqHz: 350,
      pattern: "boom",
    },
    secondaryImage: PHOTO_POOL.teraiWetland,
    detailImage: PHOTO_POOL.birdHeronB,
    rightHeroImage: PHOTO_POOL.birdHeronB,
  },
};

// 79 additional real, documented Nepal bird species from BCN's Official Checklist of Birds of Nepal
// completing the 101-species interactive monograph.
interface ChecklistSeed {
  slug: string;
  commonName: string;
  nepaliName: string;
  scientificName: string;
  order: string;
  family: string;
  displayWord: string;
  status: IucnStatus;
  residency: ResidencyStatus;
  minM: number;
  maxM: number;
  habitat: string;
  diet: string;
  length: string;
  wingspan: string;
  weight: string;
  plumage: string;
  sites: string[];
  photoKey: keyof typeof PHOTO_POOL;
  rightPhotoKey: keyof typeof PHOTO_POOL;
  callPattern: BirdCallProfile["pattern"];
  baseFreqHz: number;
}

const ADDITIONAL_79_SPECIES: ChecklistSeed[] = [
  { slug: "blood-pheasant", commonName: "Blood Pheasant", nepaliName: "चिलिमे", scientificName: "Ithaginis cruentus", order: "Galliformes", family: "Phasianidae", displayWord: "PHEASANT", status: "LC", residency: "Resident", minM: 3200, maxM: 4400, habitat: "Subalpine juniper, pine, and mossy rhododendron forests near snowline", diet: "Mosses, lichens, pine shoots, berries, and alpine insects", length: "44 to 48 cm", wingspan: "58 to 64 cm", weight: "460 to 620 g", plumage: "Apple-green streaked breast with crimson throat and red legs", sites: ["Sagarmatha National Park", "Langtang National Park", "Kanchenjunga Conservation Area"], photoKey: "birdPerchB", rightPhotoKey: "birdGround", callPattern: "chatter", baseFreqHz: 1180 },
  { slug: "kalij-pheasant", commonName: "Kalij Pheasant", nepaliName: "कालिज", scientificName: "Lophura leucomelanos", order: "Galliformes", family: "Phasianidae", displayWord: "KALIJ", status: "LC", residency: "Resident", minM: 250, maxM: 3200, habitat: "Subtropical to temperate broadleaf forest ravines and wooded streams", diet: "Seeds, berries, tender shoots, termites, and forest-floor beetles", length: "63 to 74 cm", wingspan: "76 to 84 cm", weight: "850 to 1,150 g", plumage: "Glossy blue-black male with white-fringed rump and red facial wattle", sites: ["Shivapuri Nagarjun National Park", "Phulchowki Mountain Forest IBA", "Annapurna Conservation Area"], photoKey: "birdGround", rightPhotoKey: "birdPerchA", callPattern: "chatter", baseFreqHz: 940 },
  { slug: "koklass-pheasant", commonName: "Koklass Pheasant", nepaliName: "फोक्रास", scientificName: "Pucrasia macrolopha", order: "Galliformes", family: "Phasianidae", displayWord: "KOKLASS", status: "LC", residency: "Resident", minM: 2100, maxM: 3400, habitat: "Steep temperate conifer and oak forests of western and central Nepal", diet: "Pine needles, acorns, buds, shoots, and moss", length: "58 to 64 cm", wingspan: "70 to 78 cm", weight: "1,100 to 1,400 g", plumage: "Bottle-green head with twin ear tufts, chestnut breast, streaked grey back", sites: ["Rara National Park", "Dhorpatan Hunting Reserve", "Annapurna Conservation Area"], photoKey: "birdPerchA", rightPhotoKey: "birdGround", callPattern: "boom", baseFreqHz: 680 },
  { slug: "snow-partridge", commonName: "Snow Partridge", nepaliName: "हिउँ च्याखुरा", scientificName: "Lerwa lerwa", order: "Galliformes", family: "Phasianidae", displayWord: "PARTRIDGE", status: "LC", residency: "Resident", minM: 3700, maxM: 5000, habitat: "High alpine meadows, scree slopes, and dwarf juniper above timberline", diet: "Alpine mosses, lichens, shoots, berries, and grit", length: "38 to 40 cm", wingspan: "56 to 62 cm", weight: "550 to 700 g", plumage: "Finely barred grey-black upperparts, rich chestnut underparts, coral bill", sites: ["Sagarmatha National Park", "Shey Phoksundo National Park", "Langtang National Park"], photoKey: "birdGround", rightPhotoKey: "himalayaRidge", callPattern: "whistle", baseFreqHz: 1520 },
  { slug: "tibetan-snowcock", commonName: "Tibetan Snowcock", nepaliName: "तिब्बती हिउँकुखुरा", scientificName: "Tetraogallus tibetanus", order: "Galliformes", family: "Phasianidae", displayWord: "SNOWCOCK", status: "LC", residency: "Resident", minM: 4000, maxM: 5400, habitat: "Barren trans-Himalayan boulder slopes and high glacial valleys", diet: "Alpine grass roots, bulbs, sedge shoots, and mountain herbs", length: "50 to 56 cm", wingspan: "82 to 90 cm", weight: "1,500 to 1,900 g", plumage: "Ash-grey head, white throat, black-streaked white belly, rufous flank stripes", sites: ["Upper Mustang", "Shey Phoksundo National Park", "Sagarmatha National Park"], photoKey: "himalayaRidge", rightPhotoKey: "birdGround", callPattern: "whistle", baseFreqHz: 1250 },
  { slug: "himalayan-snowcock", commonName: "Himalayan Snowcock", nepaliName: "हिमाली हिउँकुखुरा", scientificName: "Tetraogallus himalayensis", order: "Galliformes", family: "Phasianidae", displayWord: "SNOWCOCK", status: "LC", residency: "Resident", minM: 3600, maxM: 5200, habitat: "Steep rocky alpine ridges and open high-altitude pastures", diet: "Grass blades, alpine tubers, clover, and seeds", length: "55 to 72 cm", wingspan: "88 to 96 cm", weight: "2,000 to 3,100 g", plumage: "Greyish body with chestnut neck stripes, white throat, bold dark breast band", sites: ["Shey Phoksundo National Park", "Upper Mustang", "Api Nampa Conservation Area"], photoKey: "birdGround", rightPhotoKey: "himalayaRidge", callPattern: "whistle", baseFreqHz: 1100 },
  { slug: "red-junglefowl", commonName: "Red Junglefowl", nepaliName: "लुइँचे", scientificName: "Gallus gallus", order: "Galliformes", family: "Phasianidae", displayWord: "JUNGLEFOWL", status: "LC", residency: "Resident", minM: 75, maxM: 1500, habitat: "Sal forests, riverine scrub, and forest edges across the Terai and Siwaliks", diet: "Fallen seeds, wild grain, termites, grasshoppers, and tender shoots", length: "65 to 75 cm (male)", wingspan: "72 to 80 cm", weight: "670 to 1,450 g", plumage: "Fiery golden-orange hackles, metallic green arched tail, red comb", sites: ["Chitwan National Park", "Bardiya National Park", "Shuklaphanta National Park"], photoKey: "birdPerchB", rightPhotoKey: "birdRobin", callPattern: "chatter", baseFreqHz: 890 },
  { slug: "indian-peafowl", commonName: "Indian Peafowl", nepaliName: "मयूर", scientificName: "Pavo cristatus", order: "Galliformes", family: "Phasianidae", displayWord: "PEAFOWL", status: "LC", residency: "Resident", minM: 75, maxM: 1200, habitat: "Open sal woodland, riverine grasslands, and village edges in the Terai", diet: "Seeds, berries, figs, insects, small snakes, and lizards", length: "180 to 230 cm (male with train)", wingspan: "140 to 160 cm", weight: "4,000 to 6,000 g", plumage: "Iridescent cobalt neck, fan crest, elongated emerald-eyed train", sites: ["Chitwan National Park", "Bardiya National Park", "Parsa National Park"], photoKey: "birdParakeet", rightPhotoKey: "birdPerchB", callPattern: "bugle", baseFreqHz: 780 },
  { slug: "bearded-vulture", commonName: "Bearded Vulture", nepaliName: "हाडफोर गिद्ध", scientificName: "Gypaetus barbatus", order: "Accipitriformes", family: "Accipitridae", displayWord: "LAMMERGEIER", status: "NT", residency: "Resident", minM: 1500, maxM: 5500, habitat: "High Himalayan cliffs, gorges, and trans-Himalayan ridges", diet: "Specialised bone-marrow feeder that drops large bones onto rock slabs to crack them", length: "102 to 115 cm", wingspan: "250 to 283 cm", weight: "4,500 to 7,100 g", plumage: "Rust-stained golden underparts, charcoal diamond tail, black facial beard", sites: ["Annapurna Conservation Area", "Upper Mustang", "Sagarmatha National Park"], photoKey: "birdEagle", rightPhotoKey: "birdRaptorA", callPattern: "whistle", baseFreqHz: 1650 },
  { slug: "himalayan-griffon", commonName: "Himalayan Griffon", nepaliName: "हिमाली गिद्ध", scientificName: "Gyps himalayensis", order: "Accipitriformes", family: "Accipitridae", displayWord: "GRIFFON", status: "NT", residency: "Resident", minM: 900, maxM: 5000, habitat: "Mountain cliffs, open alpine valleys, and winter foothill slopes", diet: "Carrion of mountain ungulates and domestic livestock", length: "103 to 110 cm", wingspan: "260 to 300 cm", weight: "8,000 to 12,000 g", plumage: "Pale sandy-buff body, broad dark flight feathers, pale feathered ruff", sites: ["Annapurna Conservation Area", "Langtang National Park", "Shey Phoksundo National Park"], photoKey: "birdRaptorA", rightPhotoKey: "birdEagle", callPattern: "boom", baseFreqHz: 340 },
  { slug: "red-headed-vulture", commonName: "Red-headed Vulture", nepaliName: "सुन गिद्ध", scientificName: "Sarcogyps calvus", order: "Accipitriformes", family: "Accipitridae", displayWord: "VULTURE", status: "CR", residency: "Resident", minM: 75, maxM: 2000, habitat: "Open deciduous woodland, river valleys, and Vulture Safe Zones", diet: "Carrion, typically feeding in solitary pairs on tough hide and sinew", length: "76 to 86 cm", wingspan: "200 to 260 cm", weight: "3,700 to 5,400 g", plumage: "Jet-black plumage with bare crimson head, white thigh patches, pale wing bar", sites: ["Chitwan National Park", "Bardiya National Park", "Shuklaphanta National Park"], photoKey: "birdRaptorA", rightPhotoKey: "birdEagle", callPattern: "boom", baseFreqHz: 390 },
  { slug: "egyptian-vulture", commonName: "Egyptian Vulture", nepaliName: "सेतो गिद्ध", scientificName: "Neophron percnopterus", order: "Accipitriformes", family: "Accipitridae", displayWord: "VULTURE", status: "EN", residency: "Resident", minM: 75, maxM: 2800, habitat: "River cliffs, open agricultural valleys, and hill ridges", diet: "Carrion, insects, eggs, and organic waste along river corridors", length: "58 to 70 cm", wingspan: "155 to 170 cm", weight: "1,600 to 2,400 g", plumage: "Creamy white body, black trailing flight feathers, yellow bare face, wedge tail", sites: ["Annapurna Conservation Area", "Lumbini Farmland IBA", "Chitwan National Park"], photoKey: "birdEagle", rightPhotoKey: "birdRaptorA", callPattern: "whistle", baseFreqHz: 1120 },
  { slug: "golden-eagle", commonName: "Golden Eagle", nepaliName: "सुनौलो चील", scientificName: "Aquila chrysaetos", order: "Accipitriformes", family: "Accipitridae", displayWord: "EAGLE", status: "LC", residency: "Resident", minM: 2400, maxM: 5200, habitat: "High Himalayan crags, alpine ridges, and trans-Himalayan steppe", diet: "Marmots, pikas, snowcocks, pheasants, and mountain hares", length: "75 to 88 cm", wingspan: "190 to 227 cm", weight: "3,000 to 6,100 g", plumage: "Deep umber brown with luminous golden nape hackles and broad soaring wings", sites: ["Upper Mustang", "Sagarmatha National Park", "Shey Phoksundo National Park"], photoKey: "birdEagle", rightPhotoKey: "birdRaptorA", callPattern: "whistle", baseFreqHz: 1380 },
  { slug: "steppe-eagle", commonName: "Steppe Eagle", nepaliName: "गोमायु महाचील", scientificName: "Aquila nipalensis", order: "Accipitriformes", family: "Accipitridae", displayWord: "EAGLE", status: "EN", residency: "Winter Visitor", minM: 75, maxM: 3800, habitat: "Open plains, wetlands, and Himalayan autumn migration ridges", diet: "Rodents, carrion, ground birds, and large reptiles", length: "62 to 81 cm", wingspan: "165 to 215 cm", weight: "2,000 to 4,200 g", plumage: "Dark earth-brown with long gape line reaching behind eye, barred flight feathers", sites: ["Annapurna Conservation Area", "Koshi Tappu Wildlife Reserve", "Lumbini Farmland IBA"], photoKey: "birdRaptorA", rightPhotoKey: "birdEagle", callPattern: "boom", baseFreqHz: 510 },
  { slug: "pallas-fish-eagle", commonName: "Pallas's Fish Eagle", nepaliName: "बौराहा महाचील", scientificName: "Haliaeetus leucoryphus", order: "Accipitriformes", family: "Accipitridae", displayWord: "EAGLE", status: "EN", residency: "Winter Visitor", minM: 75, maxM: 1400, habitat: "Large lowland rivers, oxbow lakes, and marshes of the Terai", diet: "Large freshwater fish, waterbirds, and wetland turtles", length: "72 to 84 cm", wingspan: "180 to 205 cm", weight: "2,000 to 3,700 g", plumage: "Golden-buff head and neck, dark brown wings, broad white subterminal tail band", sites: ["Koshi Tappu Wildlife Reserve", "Chitwan National Park", "Shuklaphanta National Park"], photoKey: "birdEagle", rightPhotoKey: "teraiWetland", callPattern: "bugle", baseFreqHz: 860 },
  { slug: "grey-headed-fish-eagle", commonName: "Grey-headed Fish Eagle", nepaliName: "मलाह चील", scientificName: "Icthyophaga ichthyaetus", order: "Accipitriformes", family: "Accipitridae", displayWord: "FISHEAGLE", status: "NT", residency: "Resident", minM: 75, maxM: 500, habitat: "Slow-moving forest rivers, oxbow lakes, and wooded Terai reservoirs", diet: "Hunts fish directly from overhanging waterside perches", length: "61 to 75 cm", wingspan: "155 to 170 cm", weight: "1,600 to 2,700 g", plumage: "Smooth ash-grey head, warm brown breast, white tail with crisp black terminal band", sites: ["Chitwan National Park", "Bardiya National Park", "Ghodaghodi Lake Area"], photoKey: "birdRaptorA", rightPhotoKey: "birdEagle", callPattern: "bugle", baseFreqHz: 740 },
  { slug: "mountain-hawk-eagle", commonName: "Mountain Hawk-Eagle", nepaliName: "पहाडी श्येनबाज", scientificName: "Nisaetus nipalensis", order: "Accipitriformes", family: "Accipitridae", displayWord: "EAGLE", status: "NT", residency: "Resident", minM: 900, maxM: 3200, habitat: "Dense temperate and subtropical hill forests across Nepal", diet: "Pheasants, partridges, squirrels, and forest mammals", length: "69 to 84 cm", wingspan: "134 to 175 cm", weight: "1,800 to 3,600 g", plumage: "Dark crested crown, bold black throat stripe, heavily barred pale underparts", sites: ["Phulchowki Mountain Forest IBA", "Makalu Barun National Park", "Annapurna Conservation Area"], photoKey: "birdEagle", rightPhotoKey: "alpineForest", callPattern: "whistle", baseFreqHz: 1440 },
  { slug: "crested-serpent-eagle", commonName: "Crested Serpent Eagle", nepaliName: "काकाकुल", scientificName: "Spilornis cheela", order: "Accipitriformes", family: "Accipitridae", displayWord: "SERPENT", status: "LC", residency: "Resident", minM: 75, maxM: 2200, habitat: "Well-wooded foothills, sal forests, and shaded stream valleys", diet: "Forest snakes, lizards, frogs, and small rodents", length: "56 to 74 cm", wingspan: "123 to 155 cm", weight: "850 to 1,500 g", plumage: "Dark brown with white-spotted breast, bright yellow cere, broad white wing-bar", sites: ["Chitwan National Park", "Shivapuri Nagarjun National Park", "Bardiya National Park"], photoKey: "birdRaptorA", rightPhotoKey: "birdEagle", callPattern: "whistle", baseFreqHz: 1620 },
  { slug: "black-eagle", commonName: "Black Eagle", nepaliName: "द्रोणक चील", scientificName: "Ictinaetus malaiensis", order: "Accipitriformes", family: "Accipitridae", displayWord: "EAGLE", status: "LC", residency: "Resident", minM: 300, maxM: 2700, habitat: "Steep forested hill slopes and ridge canopies", diet: "Forest birds' nests, squirrels, bats, and tree lizards", length: "69 to 81 cm", wingspan: "148 to 182 cm", weight: "1,000 to 1,600 g", plumage: "Entirely sooty black with bright yellow cere and feet, long upturned primary tips", sites: ["Phulchowki Mountain Forest IBA", "Mai Valley Forest Landscape IBA", "Annapurna Conservation Area"], photoKey: "birdEagle", rightPhotoKey: "birdRaptorA", callPattern: "whistle", baseFreqHz: 1340 },
  { slug: "osprey", commonName: "Osprey", nepaliName: "मलाहा चील", scientificName: "Pandion haliaetus", order: "Accipitriformes", family: "Pandionidae", displayWord: "OSPREY", status: "LC", residency: "Winter Visitor", minM: 75, maxM: 1800, habitat: "Large lowland rivers, reservoirs, and foothill lakes", diet: "Almost exclusively live fish caught by dramatic feet-first plunge dives", length: "50 to 66 cm", wingspan: "127 to 174 cm", weight: "1,200 to 2,000 g", plumage: "Dark chocolate upperparts, clean white head and breast, bold dark eye-stripe", sites: ["Koshi Tappu Wildlife Reserve", "Chitwan National Park", "Jagadishpur Reservoir"], photoKey: "birdRaptorA", rightPhotoKey: "teraiWetland", callPattern: "whistle", baseFreqHz: 1750 },
  { slug: "peregrine-falcon", commonName: "Peregrine Falcon", nepaliName: "शाहीन बाज", scientificName: "Falco peregrinus", order: "Falconiformes", family: "Falconidae", displayWord: "FALCON", status: "LC", residency: "Resident", minM: 75, maxM: 3500, habitat: "Steep cliffs, river gorges, and open wetland skies", diet: "Medium-sized birds captured mid-air via high-speed stoop dives", length: "38 to 51 cm", wingspan: "84 to 120 cm", weight: "550 to 1,300 g", plumage: "Slate-blue upperparts, black helmet and moustachial stripe, finely barred white breast", sites: ["Chitwan National Park", "Koshi Tappu Wildlife Reserve", "Kathmandu Valley"], photoKey: "birdEagle", rightPhotoKey: "birdFlightA", callPattern: "chatter", baseFreqHz: 1580 },
  { slug: "common-kestrel", commonName: "Common Kestrel", nepaliName: "बौंडाई", scientificName: "Falco tinnunculus", order: "Falconiformes", family: "Falconidae", displayWord: "KESTREL", status: "LC", residency: "Resident", minM: 75, maxM: 4600, habitat: "Terraced farmland, alpine meadows, and open plains", diet: "Voles, field mice, lizards, and large grasshoppers spotted while hovering", length: "32 to 39 cm", wingspan: "65 to 82 cm", weight: "150 to 260 g", plumage: "Male chestnut spotted back with blue-grey head and black-tipped grey tail", sites: ["Kathmandu Valley", "Annapurna Conservation Area", "Lumbini Farmland IBA"], photoKey: "birdRaptorA", rightPhotoKey: "birdPerchA", callPattern: "chatter", baseFreqHz: 1720 },
  { slug: "spotted-owlet", commonName: "Spotted Owlet", nepaliName: "कोचलगाँडे लाटोकोसेरो", scientificName: "Athene brama", order: "Strigiformes", family: "Strigidae", displayWord: "OWLET", status: "LC", residency: "Resident", minM: 75, maxM: 1400, habitat: "Open groves, old village trees, and woodland edges", diet: "Beetles, moths, grasshoppers, mice, and small lizards", length: "21 cm", wingspan: "48 to 53 cm", weight: "110 to 135 g", plumage: "Grey-brown plumage liberally spotted white, fierce golden eyes, white eyebrows", sites: ["Chitwan National Park", "Kathmandu Valley", "Lumbini Farmland IBA"], photoKey: "birdOwl", rightPhotoKey: "birdPerchA", callPattern: "chatter", baseFreqHz: 1050 },
  { slug: "brown-fish-owl", commonName: "Brown Fish Owl", nepaliName: "मलाहा हुचील", scientificName: "Ketupa zeylonensis", order: "Strigiformes", family: "Strigidae", displayWord: "OWL", status: "LC", residency: "Resident", minM: 75, maxM: 1500, habitat: "Forested riverbanks, wooded lakes, and quiet Terai streams", diet: "Freshwater fish, frogs, crabs, and small waterside rodents", length: "48 to 58 cm", wingspan: "125 to 140 cm", weight: "1,100 to 2,200 g", plumage: "Warm rufous-brown streaked dark brown, horizontal ear tufts, luminous amber eyes", sites: ["Chitwan National Park", "Bardiya National Park", "Koshi Tappu Wildlife Reserve"], photoKey: "birdOwl", rightPhotoKey: "birdRaptorA", callPattern: "boom", baseFreqHz: 290 },
  { slug: "spot-bellied-eagle-owl", commonName: "Spot-bellied Eagle-Owl", nepaliName: "महाकौशिक", scientificName: "Ketupa nipalensis", order: "Strigiformes", family: "Strigidae", displayWord: "OWL", status: "LC", residency: "Resident", minM: 250, maxM: 2100, habitat: "Dense evergreen and moist deciduous hill forests", diet: "Pheasants, junglefowl, hares, civets, and forest reptiles", length: "50 to 65 cm", wingspan: "130 to 150 cm", weight: "1,300 to 2,500 g", plumage: "Heavy dark brown owl with long slanting ear tufts and heart-shaped breast spots", sites: ["Chitwan National Park", "Makalu Barun National Park", "Phulchowki Mountain Forest IBA"], photoKey: "birdOwl", rightPhotoKey: "alpineForest", callPattern: "boom", baseFreqHz: 260 },
  { slug: "collared-owlet", commonName: "Collared Owlet", nepaliName: "सानो डुन्डुल", scientificName: "Taenioptynx brodiei", order: "Strigiformes", family: "Strigidae", displayWord: "OWLET", status: "LC", residency: "Resident", minM: 900, maxM: 3200, habitat: "Montane oak, pine, and broadleaf forests across mid-hills", diet: "Small forest birds, cicadas, beetles, and lizards", length: "15 to 17 cm", wingspan: "34 to 38 cm", weight: "52 to 68 g", plumage: "Tiny barred owl with pale rufous collar and striking false eyes on nape", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdOwl", rightPhotoKey: "birdSongA", callPattern: "whistle", baseFreqHz: 1180 },
  { slug: "common-kingfisher", commonName: "Common Kingfisher", nepaliName: "सानो माटीकोरे", scientificName: "Alcedo atthis", order: "Coraciiformes", family: "Alcedinidae", displayWord: "KINGFISHER", status: "LC", residency: "Resident", minM: 75, maxM: 1800, habitat: "Clear slow streams, village ponds, and river backwaters", diet: "Minnows, tadpoles, and aquatic dragonfly larvae caught by plunging", length: "16 to 17 cm", wingspan: "24 to 26 cm", weight: "30 to 42 g", plumage: "Electric turquoise upperparts, warm rufous underparts, white neck flash", sites: ["Chitwan National Park", "Koshi Tappu Wildlife Reserve", "Kathmandu Valley"], photoKey: "birdKingfisher", rightPhotoKey: "birdFlightA", callPattern: "whistle", baseFreqHz: 2100 },
  { slug: "white-throated-kingfisher", commonName: "White-throated Kingfisher", nepaliName: "सेतोकण्ठे माटीकोरे", scientificName: "Halcyon smyrnensis", order: "Coraciiformes", family: "Alcedinidae", displayWord: "KINGFISHER", status: "LC", residency: "Resident", minM: 75, maxM: 1600, habitat: "Open farmland, wooded streams, marshes, and urban gardens", diet: "Large insects, frogs, lizards, earthworms, and small fish", length: "27 to 28 cm", wingspan: "40 to 44 cm", weight: "65 to 85 g", plumage: "Brilliant turquoise wings, deep chocolate head and belly, crisp white bib, red bill", sites: ["Kathmandu Valley", "Chitwan National Park", "Lumbini Farmland IBA"], photoKey: "birdKingfisher", rightPhotoKey: "birdPerchB", callPattern: "chatter", baseFreqHz: 1450 },
  { slug: "crested-kingfisher", commonName: "Crested Kingfisher", nepaliName: "ठूलो छिरबिरे माटीकोरे", scientificName: "Megaceryle lugubris", order: "Coraciiformes", family: "Alcedinidae", displayWord: "KINGFISHER", status: "LC", residency: "Resident", minM: 250, maxM: 2000, habitat: "Fast-flowing boulder-strewn Himalayan foothill rivers", diet: "Medium-sized mountain stream fish and freshwater crabs", length: "41 to 43 cm", wingspan: "62 to 68 cm", weight: "230 to 280 g", plumage: "Shaggy black-and-white barred crest and wings, crisp white collar, heavy dark bill", sites: ["Annapurna Conservation Area", "Bardiya National Park", "Makalu Barun National Park"], photoKey: "birdKingfisher", rightPhotoKey: "birdWaderA", callPattern: "chatter", baseFreqHz: 1180 },
  { slug: "pied-kingfisher", commonName: "Pied Kingfisher", nepaliName: "छिरबिरे माटीकोरे", scientificName: "Ceryle rudis", order: "Coraciiformes", family: "Alcedinidae", displayWord: "KINGFISHER", status: "LC", residency: "Resident", minM: 75, maxM: 900, habitat: "Wide Terai rivers, lakes, and flooded marshes", diet: "Hovers over open water before plunging vertically for small fish", length: "25 cm", wingspan: "45 to 47 cm", weight: "70 to 95 g", plumage: "Crisp black-and-white pied plumage with double black breast band on males", sites: ["Koshi Tappu Wildlife Reserve", "Chitwan National Park", "Jagadishpur Reservoir"], photoKey: "birdFlightA", rightPhotoKey: "birdKingfisher", callPattern: "trill", baseFreqHz: 1850 },
  { slug: "stork-billed-kingfisher", commonName: "Stork-billed Kingfisher", nepaliName: "ठूलो माटीकोरे", scientificName: "Pelargopsis capensis", order: "Coraciiformes", family: "Alcedinidae", displayWord: "KINGFISHER", status: "LC", residency: "Resident", minM: 75, maxM: 500, habitat: "Shaded forest streams and wooded Terai riverbanks", diet: "Fish, frogs, crabs, and small wetland reptiles", length: "35 cm", wingspan: "52 to 56 cm", weight: "160 to 210 g", plumage: "Massive crimson dagger bill, warm ochre breast, blue-green wings, brown cap", sites: ["Chitwan National Park", "Bardiya National Park", "Koshi Tappu Wildlife Reserve"], photoKey: "birdKingfisher", rightPhotoKey: "teraiWetland", callPattern: "chatter", baseFreqHz: 960 },
  { slug: "indian-roller", commonName: "Indian Roller", nepaliName: "ठेउवा", scientificName: "Coracias benghalensis", order: "Coraciiformes", family: "Coraciidae", displayWord: "ROLLER", status: "LC", residency: "Resident", minM: 75, maxM: 1200, habitat: "Open farmland, roadside wires, and wooded Terai clearings", diet: "Beetles, grasshoppers, moths, and small frogs snatched from the ground", length: "30 to 34 cm", wingspan: "65 to 74 cm", weight: "160 to 180 g", plumage: "Flash of electric turquoise and ultramarine wings in flight, lilac-brown breast", sites: ["Chitwan National Park", "Lumbini Farmland IBA", "Shuklaphanta National Park"], photoKey: "birdKingfisher", rightPhotoKey: "birdParakeet", callPattern: "chatter", baseFreqHz: 880 },
  { slug: "green-bee-eater", commonName: "Asian Green Bee-eater", nepaliName: "मुरलीचरा", scientificName: "Merops orientalis", order: "Coraciiformes", family: "Meropidae", displayWord: "BEEEATER", status: "LC", residency: "Resident", minM: 75, maxM: 1000, habitat: "Open dry plains, sandy riverbanks, and agricultural borders", diet: "Aerial honeybees, wasps, dragonflies, and beetles caught on the wing", length: "21 to 24 cm", wingspan: "29 to 31 cm", weight: "15 to 20 g", plumage: "Emerald green body, copper crown, turquoise throat, elongated tail streamers", sites: ["Chitwan National Park", "Shuklaphanta National Park", "Koshi Tappu Wildlife Reserve"], photoKey: "birdParakeet", rightPhotoKey: "birdPerchB", callPattern: "trill", baseFreqHz: 1920 },
  { slug: "eurasian-hoopoe", commonName: "Eurasian Hoopoe", nepaliName: "फाप्रे चरा", scientificName: "Upupa epops", order: "Bucerotiformes", family: "Upupidae", displayWord: "HOOPOE", status: "LC", residency: "Resident", minM: 75, maxM: 4400, habitat: "Open lawns, terraced fields, dry valleys, and alpine pastures", diet: "Probes soft soil with decurved bill for grubs, mole crickets, and earthworms", length: "25 to 32 cm", wingspan: "44 to 48 cm", weight: "46 to 89 g", plumage: "Cinnamon-pink body, bold zebra-striped wings, black-tipped erectile crown crest", sites: ["Kathmandu Valley", "Upper Mustang", "Chitwan National Park"], photoKey: "birdPerchA", rightPhotoKey: "birdRobin", callPattern: "boom", baseFreqHz: 520 },
  { slug: "oriental-pied-hornbill", commonName: "Oriental Pied Hornbill", nepaliName: "सिनुदने धनेश", scientificName: "Anthracoceros albirostris", order: "Bucerotiformes", family: "Bucerotidae", displayWord: "HORNBILL", status: "LC", residency: "Resident", minM: 75, maxM: 900, habitat: "Lowland riverine forest, sal groves, and foothill edges", diet: "Wild figs, drupes, large insects, and occasional tree frogs", length: "55 to 60 cm", wingspan: "82 to 90 cm", weight: "600 to 900 g", plumage: "Glossy black upperparts, pure white belly and wing trailing edge, ivory casque", sites: ["Chitwan National Park", "Bardiya National Park", "Parsa National Park"], photoKey: "birdParakeet", rightPhotoKey: "birdPerchA", callPattern: "chatter", baseFreqHz: 1080 },
  { slug: "great-barbet", commonName: "Great Barbet", nepaliName: "न्याउली", scientificName: "Psilopogon virens", order: "Piciformes", family: "Megalaimidae", displayWord: "BARBET", status: "LC", residency: "Resident", minM: 600, maxM: 3000, habitat: "Temperate and subtropical hill forests across Nepal", diet: "Wild figs, berries, forest fruits, and spring blossoms", length: "31 to 33 cm", wingspan: "42 to 46 cm", weight: "190 to 290 g", plumage: "Violet-blue head, olive-brown back, streaked green belly, crimson undertail, yellow bill", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdParakeet", rightPhotoKey: "birdPerchB", callPattern: "whistle", baseFreqHz: 840 },
  { slug: "blue-throated-barbet", commonName: "Blue-throated Barbet", nepaliName: "कुथुर्के", scientificName: "Psilopogon asiaticus", order: "Piciformes", family: "Megalaimidae", displayWord: "BARBET", status: "LC", residency: "Resident", minM: 75, maxM: 2000, habitat: "Broadleaf woodland, wooded valleys, and fruiting figs", diet: "Figs, drupes, berries, and winged termites", length: "23 cm", wingspan: "34 to 36 cm", weight: "70 to 95 g", plumage: "Leaf-green plumage with vivid turquoise face and throat, scarlet forehead", sites: ["Kathmandu Valley", "Chitwan National Park", "Shivapuri Nagarjun National Park"], photoKey: "birdParakeet", rightPhotoKey: "birdKingfisher", callPattern: "chatter", baseFreqHz: 980 },
  { slug: "greater-flameback", commonName: "Greater Flameback", nepaliName: "ठूलो लाहाँचे", scientificName: "Chrysocolaptes guttacristatus", order: "Piciformes", family: "Picidae", displayWord: "FLAMEBACK", status: "LC", residency: "Resident", minM: 75, maxM: 1200, habitat: "Mature sal and mixed deciduous forests of the Terai", diet: "Wood-boring beetle larvae, carpenter ants, and bark insects", length: "33 cm", wingspan: "48 to 52 cm", weight: "150 to 195 g", plumage: "Golden-olive back, crimson rump and crest, bold black-and-white facial stripes", sites: ["Chitwan National Park", "Bardiya National Park", "Shuklaphanta National Park"], photoKey: "birdWoodpecker", rightPhotoKey: "birdPerchB", callPattern: "chatter", baseFreqHz: 1420 },
  { slug: "himalayan-woodpecker", commonName: "Himalayan Woodpecker", nepaliName: "हिमाली काठफोर", scientificName: "Dendrocopos himalayensis", order: "Piciformes", family: "Picidae", displayWord: "WOODPECKER", status: "LC", residency: "Resident", minM: 1800, maxM: 3400, habitat: "Temperate oak, hemlock, and rhododendron mountain forests", diet: "Bark-dwelling insects, grubs, and autumn pine seeds", length: "24 cm", wingspan: "38 to 41 cm", weight: "65 to 82 g", plumage: "Glossy black back with bold white shoulder patches, buff breast, crimson crown", sites: ["Rara National Park", "Annapurna Conservation Area", "Langtang National Park"], photoKey: "birdWoodpecker", rightPhotoKey: "birdPerchA", callPattern: "chatter", baseFreqHz: 1560 },
  { slug: "alexandrine-parakeet", commonName: "Alexandrine Parakeet", nepaliName: "कर्रा सुगा", scientificName: "Psittacula eupatria", order: "Psittaciformes", family: "Psittaculidae", displayWord: "PARAKEET", status: "NT", residency: "Resident", minM: 75, maxM: 1000, habitat: "Sal forests, wooded riverplains, and mature groves", diet: "Wild fruits, seeds, buds, nectar, and blossoms", length: "50 to 58 cm", wingspan: "58 to 64 cm", weight: "200 to 260 g", plumage: "Vibrant leaf-green with maroon shoulder patch, heavy red bill, rose-and-black collar", sites: ["Chitwan National Park", "Bardiya National Park", "Shuklaphanta National Park"], photoKey: "birdParakeet", rightPhotoKey: "birdPerchB", callPattern: "chatter", baseFreqHz: 1680 },
  { slug: "slaty-headed-parakeet", commonName: "Slaty-headed Parakeet", nepaliName: "कण्ठे सुगा", scientificName: "Psittacula himalayana", order: "Psittaciformes", family: "Psittaculidae", displayWord: "PARAKEET", status: "LC", residency: "Altitudinal Migrant", minM: 600, maxM: 2500, habitat: "Montane oak and pine forests of the Himalayan foothills", diet: "Pine cones, acorns, walnuts, berries, and wild hill fruits", length: "40 cm", wingspan: "46 to 50 cm", weight: "110 to 135 g", plumage: "Dark slate-grey head, emerald body, yellow-tipped turquoise tail, red upper bill", sites: ["Annapurna Conservation Area", "Shivapuri Nagarjun National Park", "Rara National Park"], photoKey: "birdParakeet", rightPhotoKey: "alpineForest", callPattern: "whistle", baseFreqHz: 1740 },
  { slug: "long-tailed-broadbill", commonName: "Long-tailed Broadbill", nepaliName: "चित्रक पिट्टा", scientificName: "Psarisomus dalhousiae", order: "Passeriformes", family: "Eurylaimidae", displayWord: "BROADBILL", status: "LC", residency: "Resident", minM: 250, maxM: 2000, habitat: "Shaded subtropical evergreen forest ravines near streams", diet: "Tree crickets, beetles, spiders, and caterpillars gleaned in canopy flocks", length: "25 cm", wingspan: "31 to 34 cm", weight: "50 to 68 g", plumage: "Brilliant grass-green body, black helmet, bright yellow face, electric blue crown spot", sites: ["Chitwan National Park", "Mai Valley Forest Landscape IBA", "Makalu Barun National Park"], photoKey: "birdParakeet", rightPhotoKey: "birdKingfisher", callPattern: "whistle", baseFreqHz: 1890 },
  { slug: "indian-pitta", commonName: "Indian Pitta", nepaliName: "गाईचरा", scientificName: "Pitta brachyura", order: "Passeriformes", family: "Pittidae", displayWord: "PITTA", status: "LC", residency: "Summer Visitor", minM: 75, maxM: 1200, habitat: "Shaded understory of deciduous Terai and Siwalik forests", diet: "Hops through leaf litter probing for earthworms, ants, and beetles", length: "19 cm", wingspan: "32 to 35 cm", weight: "47 to 66 g", plumage: "Nine-coloured gem: green back, turquoise shoulder, buff breast, crimson vent", sites: ["Chitwan National Park", "Bardiya National Park", "Parsa National Park"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "whistle", baseFreqHz: 1640 },
  { slug: "indian-paradise-flycatcher", commonName: "Indian Paradise Flycatcher", nepaliName: "स्वर्गचरी", scientificName: "Terpsiphone paradisi", order: "Passeriformes", family: "Monarchidae", displayWord: "FLYCATCHER", status: "LC", residency: "Summer Visitor", minM: 75, maxM: 1800, habitat: "Shaded groves, bamboo valleys, and foothill woodlands", diet: "Sallies gracefully from shaded perches to snap flying insects", length: "20 cm (plus 30 cm streamers)", wingspan: "26 to 29 cm", weight: "18 to 23 g", plumage: "Glossy black crested head with flowing ribbon-like white or rufous tail streamers", sites: ["Chitwan National Park", "Kathmandu Valley", "Bardiya National Park"], photoKey: "birdFlightA", rightPhotoKey: "birdPerchA", callPattern: "melody", baseFreqHz: 1960 },
  { slug: "verditer-flycatcher", commonName: "Verditer Flycatcher", nepaliName: "नीलतुथो अर्जुनक", scientificName: "Eumyias thalassinus", order: "Passeriformes", family: "Muscicapidae", displayWord: "VERDITER", status: "LC", residency: "Altitudinal Migrant", minM: 300, maxM: 2800, habitat: "Open hill forest edges, wooded ridges, and garden clearings", diet: "Catches winged insects from exposed treetop snags", length: "15 to 17 cm", wingspan: "24 to 26 cm", weight: "17 to 22 g", plumage: "Luminous copper-sulphate blue-green plumage with crisp black lores", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdKingfisher", rightPhotoKey: "birdSongA", callPattern: "melody", baseFreqHz: 2150 },
  { slug: "ultramarine-flycatcher", commonName: "Ultramarine Flycatcher", nepaliName: "नीलकण्ठे अर्जुनक", scientificName: "Ficedula superciliaris", order: "Passeriformes", family: "Muscicapidae", displayWord: "FLYCATCHER", status: "LC", residency: "Altitudinal Migrant", minM: 1200, maxM: 3200, habitat: "Temperate oak, cedar, and rhododendron hill forests", diet: "Small flying insects and canopy caterpillars", length: "10 to 12 cm", wingspan: "18 to 20 cm", weight: "8 to 11 g", plumage: "Deep sapphire-blue upperparts, clean white throat and belly, blue breast sides", sites: ["Phulchowki Mountain Forest IBA", "Annapurna Conservation Area", "Langtang National Park"], photoKey: "birdSongA", rightPhotoKey: "birdKingfisher", callPattern: "trill", baseFreqHz: 2350 },
  { slug: "rufous-gorgeted-flycatcher", commonName: "Rufous-gorgeted Flycatcher", nepaliName: "कण्ठे अर्जुनक", scientificName: "Ficedula strophiata", order: "Passeriformes", family: "Muscicapidae", displayWord: "FLYCATCHER", status: "LC", residency: "Altitudinal Migrant", minM: 1200, maxM: 3700, habitat: "Moist oak-rhododendron understory across mid and high hills", diet: "Forest gnats, moths, and small understory beetles", length: "13 to 14 cm", wingspan: "21 to 23 cm", weight: "11 to 14 g", plumage: "Warm olive-brown above, slate throat framing a fiery rufous chest patch", sites: ["Phulchowki Mountain Forest IBA", "Langtang National Park", "Mai Valley Forest Landscape IBA"], photoKey: "birdRobin", rightPhotoKey: "birdSongA", callPattern: "trill", baseFreqHz: 2050 },
  { slug: "blue-whistling-thrush", commonName: "Blue Whistling Thrush", nepaliName: "कल्चौंडे", scientificName: "Myophonus caeruleus", order: "Passeriformes", family: "Muscicapidae", displayWord: "THRUSH", status: "LC", residency: "Resident", minM: 200, maxM: 4200, habitat: "Mountain streams, shaded gorges, and damp valley gardens", diet: "Aquatic snails, crabs, earthworms, insects, and wild berries", length: "31 to 35 cm", wingspan: "46 to 52 cm", weight: "145 to 210 g", plumage: "Deep indigo-violet spangled with metallic blue spots and bright yellow bill", sites: ["Kathmandu Valley", "Annapurna Conservation Area", "Langtang National Park"], photoKey: "birdSongA", rightPhotoKey: "birdPerchA", callPattern: "melody", baseFreqHz: 1320 },
  { slug: "white-capped-redstart", commonName: "White-capped Redstart", nepaliName: "सेतोताउके खञ्जरी", scientificName: "Phoenicurus leucocephalus", order: "Passeriformes", family: "Muscicapidae", displayWord: "REDSTART", status: "LC", residency: "Altitudinal Migrant", minM: 300, maxM: 4800, habitat: "Rushing Himalayan torrents and boulder-strewn mountain rivers", diet: "Snatches caddisflies, stoneflies, and water insects from mossy rocks", length: "19 cm", wingspan: "29 to 32 cm", weight: "24 to 34 g", plumage: "Jet-black mantle, gleaming snow-white cap, rich chestnut belly and tail", sites: ["Annapurna Conservation Area", "Langtang National Park", "Sagarmatha National Park"], photoKey: "birdRobin", rightPhotoKey: "himalayaRidge", callPattern: "whistle", baseFreqHz: 2240 },
  { slug: "plumbeous-water-redstart", commonName: "Plumbeous Water Redstart", nepaliName: "नीलपुच्छ्रे खञ्जरी", scientificName: "Phoenicurus fuliginosus", order: "Passeriformes", family: "Muscicapidae", displayWord: "REDSTART", status: "LC", residency: "Altitudinal Migrant", minM: 250, maxM: 4200, habitat: "Fast-flowing clear mountain streams and foothill rivers", diet: "Aerial aquatic insects darted at from mid-stream boulders", length: "12 to 14 cm", wingspan: "21 to 23 cm", weight: "18 to 23 g", plumage: "Male uniform slate-blue with flickering rust-red tail; female spotted grey", sites: ["Annapurna Conservation Area", "Langtang National Park", "Shivapuri Nagarjun National Park"], photoKey: "birdSongA", rightPhotoKey: "birdRobin", callPattern: "trill", baseFreqHz: 2420 },
  { slug: "himalayan-bluetail", commonName: "Himalayan Bluetail", nepaliName: "नीलपुच्छ्रे रबिन", scientificName: "Tarsiger rufilatus", order: "Passeriformes", family: "Muscicapidae", displayWord: "BLUETAIL", status: "LC", residency: "Altitudinal Migrant", minM: 1200, maxM: 4200, habitat: "Subalpine fir, birch, and mossy rhododendron forests", diet: "Forest insects in summer, switching to mountain berries in winter", length: "15 cm", wingspan: "23 to 25 cm", weight: "13 to 17 g", plumage: "Deep cobalt upperparts, bright orange flanks, crisp white throat and brow", sites: ["Langtang National Park", "Sagarmatha National Park", "Phulchowki Mountain Forest IBA"], photoKey: "birdRobin", rightPhotoKey: "birdSongA", callPattern: "melody", baseFreqHz: 2120 },
  { slug: "golden-bush-robin", commonName: "Golden Bush Robin", nepaliName: "सुनौलो रबिन", scientificName: "Tarsiger chrysaeus", order: "Passeriformes", family: "Muscicapidae", displayWord: "ROBIN", status: "LC", residency: "Altitudinal Migrant", minM: 1500, maxM: 4500, habitat: "Dense subalpine rhododendron and dwarf bamboo undergrowth", diet: "Ground-dwelling beetles, ants, and small forest invertebrates", length: "14 to 15 cm", wingspan: "21 to 23 cm", weight: "12 to 16 g", plumage: "Radiant golden-amber underparts and brow, black cheek mask, olive back", sites: ["Langtang National Park", "Annapurna Conservation Area", "Kanchenjunga Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "trill", baseFreqHz: 2280 },
  { slug: "grandala", commonName: "Grandala", nepaliName: "हिमाली नीलचरा", scientificName: "Grandala coelicolor", order: "Passeriformes", family: "Turdidae", displayWord: "GRANDALA", status: "LC", residency: "Altitudinal Migrant", minM: 3200, maxM: 5400, habitat: "High alpine scree, glacial moraines, and snow-edge meadows", diet: "Alpine insects and small mountain berries in roving high-altitude flocks", length: "20 to 23 cm", wingspan: "38 to 42 cm", weight: "38 to 52 g", plumage: "Male electrifying lapis-lazuli blue with black wings; female brown streaked white", sites: ["Sagarmatha National Park", "Langtang National Park", "Annapurna Conservation Area"], photoKey: "birdKingfisher", rightPhotoKey: "himalayaRidge", callPattern: "melody", baseFreqHz: 1940 },
  { slug: "scarlet-minivet", commonName: "Scarlet Minivet", nepaliName: "रानीचरी", scientificName: "Pericrocotus speciosus", order: "Passeriformes", family: "Campephagidae", displayWord: "MINIVET", status: "LC", residency: "Resident", minM: 150, maxM: 2200, habitat: "High canopy of broadleaf lowland and mid-hill forests", diet: "Gleans caterpillars, moths, and cicadas from sunlit treetops", length: "20 to 22 cm", wingspan: "28 to 31 cm", weight: "24 to 30 g", plumage: "Male blazing vermilion-red and glossy black; female radiant lemon-yellow and grey", sites: ["Chitwan National Park", "Shivapuri Nagarjun National Park", "Phulchowki Mountain Forest IBA"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "whistle", baseFreqHz: 2180 },
  { slug: "red-billed-blue-magpie", commonName: "Red-billed Blue Magpie", nepaliName: "लाम्पूछ्रे", scientificName: "Urocissa erythroryncha", order: "Passeriformes", family: "Corvidae", displayWord: "MAGPIE", status: "LC", residency: "Resident", minM: 300, maxM: 2400, habitat: "Hillside forests, wooded ravines, and terraced village edges", diet: "Large insects, wild fruits, berries, lizards, and small vertebrates", length: "65 to 68 cm (including 45 cm tail)", wingspan: "58 to 64 cm", weight: "190 to 235 g", plumage: "Violet-blue mantle, black hood with white nape patch, streaming white-tipped tail, red bill", sites: ["Kathmandu Valley", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdPerchA", rightPhotoKey: "birdFlightA", callPattern: "chatter", baseFreqHz: 1260 },
  { slug: "yellow-billed-blue-magpie", commonName: "Yellow-billed Blue Magpie", nepaliName: "सुनचुच्चे लाम्पूछ्रे", scientificName: "Urocissa flavirostris", order: "Passeriformes", family: "Corvidae", displayWord: "MAGPIE", status: "LC", residency: "Resident", minM: 1600, maxM: 3300, habitat: "Temperate oak, conifer, and mossy Himalayan hill forests", diet: "Forest insects, acorns, wild berries, and small forest reptiles", length: "66 cm", wingspan: "58 to 62 cm", weight: "180 to 210 g", plumage: "Lavender-blue back, black head, bright chrome-yellow bill, long flowing tail", sites: ["Langtang National Park", "Rara National Park", "Annapurna Conservation Area"], photoKey: "birdPerchB", rightPhotoKey: "alpineForest", callPattern: "chatter", baseFreqHz: 1340 },
  { slug: "red-billed-chough", commonName: "Red-billed Chough", nepaliName: "टेमु", scientificName: "Pyrrhocorax pyrrhocorax", order: "Passeriformes", family: "Corvidae", displayWord: "CHOUGH", status: "LC", residency: "Resident", minM: 2400, maxM: 5600, habitat: "High Himalayan cliffs, alpine pastures, and mountain villages", diet: "Probes alpine turf with curved red bill for beetles, ants, and fallen grain", length: "39 to 41 cm", wingspan: "73 to 90 cm", weight: "280 to 360 g", plumage: "Glossy blue-black plumage with curved vermilion bill and bright red legs", sites: ["Sagarmatha National Park", "Upper Mustang", "Annapurna Conservation Area"], photoKey: "birdFlightA", rightPhotoKey: "himalayaRidge", callPattern: "bugle", baseFreqHz: 1420 },
  { slug: "alpine-chough", commonName: "Alpine Chough", nepaliName: "टुङ्गा", scientificName: "Pyrrhocorax graculus", order: "Passeriformes", family: "Corvidae", displayWord: "CHOUGH", status: "LC", residency: "Resident", minM: 2700, maxM: 6500, habitat: "Highest Himalayan peaks, glacial ridges, and alpine camps", diet: "High-altitude insects, juniper berries, and mountain village scraps", length: "38 cm", wingspan: "75 to 85 cm", weight: "190 to 240 g", plumage: "Satin-black plumage with short bright yellow bill and red legs", sites: ["Sagarmatha National Park", "Annapurna Conservation Area", "Langtang National Park"], photoKey: "birdFlightA", rightPhotoKey: "himalayaRidge", callPattern: "whistle", baseFreqHz: 1820 },
  { slug: "spotted-nutcracker", commonName: "Spotted Nutcracker", nepaliName: "ओखरफोर", scientificName: "Nucifraga caryocatactes", order: "Passeriformes", family: "Corvidae", displayWord: "NUTCRACKER", status: "LC", residency: "Resident", minM: 2200, maxM: 3800, habitat: "Subalpine blue pine, spruce, and fir forests", diet: "Harvests and caches thousands of pine seeds and hazelnuts for winter survival", length: "32 to 35 cm", wingspan: "52 to 58 cm", weight: "150 to 200 g", plumage: "Rich chocolate brown densely spangled with crisp white teardrop spots", sites: ["Rara National Park", "Sagarmatha National Park", "Langtang National Park"], photoKey: "birdPerchA", rightPhotoKey: "alpineForest", callPattern: "chatter", baseFreqHz: 920 },
  { slug: "fire-tailed-sunbird", commonName: "Fire-tailed Sunbird", nepaliName: "अग्निपुच्छ्रे बुङ्गेचरा", scientificName: "Aethopyga ignicauda", order: "Passeriformes", family: "Nectariniidae", displayWord: "SUNBIRD", status: "LC", residency: "Altitudinal Migrant", minM: 1500, maxM: 4200, habitat: "High rhododendron shrubberies and mossy alpine forest margins", diet: "Rhododendron nectar and tiny flower-visiting insects", length: "15 to 20 cm (male with tail)", wingspan: "16 to 18 cm", weight: "7 to 10 g", plumage: "Male blazing scarlet back and elongated red tail, metallic purple throat, gold belly", sites: ["Langtang National Park", "Sagarmatha National Park", "Kanchenjunga Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "birdSongA", callPattern: "trill", baseFreqHz: 2650 },
  { slug: "mrs-goulds-sunbird", commonName: "Mrs. Gould's Sunbird", nepaliName: "रातो बुङ्गेचरा", scientificName: "Aethopyga gouldiae", order: "Passeriformes", family: "Nectariniidae", displayWord: "SUNBIRD", status: "LC", residency: "Altitudinal Migrant", minM: 1200, maxM: 3600, habitat: "Montane oak, maple, and flowering rhododendron forests", diet: "Flower nectar, spiders, and minute canopy insects", length: "14 to 16 cm", wingspan: "15 to 17 cm", weight: "6 to 9 g", plumage: "Crimson mantle, iridescent cobalt crown and throat, glowing yellow breast and rump", sites: ["Phulchowki Mountain Forest IBA", "Annapurna Conservation Area", "Mai Valley Forest Landscape IBA"], photoKey: "birdRobin", rightPhotoKey: "birdParakeet", callPattern: "trill", baseFreqHz: 2580 },
  { slug: "green-tailed-sunbird", commonName: "Green-tailed Sunbird", nepaliName: "हरितपुच्छ्रे बुङ्गेचरा", scientificName: "Aethopyga nipalensis", order: "Passeriformes", family: "Nectariniidae", displayWord: "SUNBIRD", status: "LC", residency: "Altitudinal Migrant", minM: 1200, maxM: 3300, habitat: "Humid evergreen broadleaf hill forests across Nepal", diet: "Forest blossom nectar and small leaf-gleaned insects", length: "13 to 15 cm", wingspan: "15 to 17 cm", weight: "6 to 8 g", plumage: "Metallic emerald head and tail, maroon mantle, bright golden-yellow breast", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Makalu Barun National Park"], photoKey: "birdParakeet", rightPhotoKey: "birdSongA", callPattern: "trill", baseFreqHz: 2510 },
  { slug: "fire-tailed-myzornis", commonName: "Fire-tailed Myzornis", nepaliName: "अग्निपुच्छ्रे हरितचरी", scientificName: "Myzornis pyrrhoura", order: "Passeriformes", family: "Paradoxornithidae", displayWord: "MYZORNIS", status: "LC", residency: "Altitudinal Migrant", minM: 2000, maxM: 3900, habitat: "Damp mossy rhododendron and bamboo zones of the eastern and central Himalayas", diet: "Nectar from rhododendrons, tree sap, spiders, and small insects", length: "12 to 13 cm", wingspan: "18 to 20 cm", weight: "10 to 13 g", plumage: "Luminous emerald-green plumage with red-and-black wing edge and fiery red tail", sites: ["Langtang National Park", "Kanchenjunga Conservation Area", "Makalu Barun National Park"], photoKey: "birdParakeet", rightPhotoKey: "alpineForest", callPattern: "trill", baseFreqHz: 2480 },
  { slug: "wallcreeper", commonName: "Wallcreeper", nepaliName: "पहाडी पुतलीचरा", scientificName: "Tichodroma muraria", order: "Passeriformes", family: "Tichodromidae", displayWord: "WALLCREEPER", status: "LC", residency: "Altitudinal Migrant", minM: 300, maxM: 5000, habitat: "Sheer alpine rock faces in summer, descending to river gorges and cliffs in winter", diet: "Probes rock crevices for spiders, flies, and hibernating insects", length: "16 to 17 cm", wingspan: "27 to 32 cm", weight: "17 to 20 g", plumage: "Soft dove-grey body with broad rounded crimson-and-black wings spotted white", sites: ["Annapurna Conservation Area", "Langtang National Park", "Kathmandu Valley"], photoKey: "birdRobin", rightPhotoKey: "himalayaRidge", callPattern: "whistle", baseFreqHz: 2320 },
  { slug: "himalayan-rubythroat", commonName: "Himalayan Rubythroat", nepaliName: "रुबीकण्ठ", scientificName: "Calliope pectoralis", order: "Passeriformes", family: "Muscicapidae", displayWord: "RUBYTHROAT", status: "LC", residency: "Altitudinal Migrant", minM: 150, maxM: 4500, habitat: "Alpine dwarf scrub in summer; tall Terai reeds and scrub in winter", diet: "Hunts beetles, ants, and spiders along mossy ground and stream margins", length: "14 to 15 cm", wingspan: "22 to 24 cm", weight: "19 to 25 g", plumage: "Slate-grey upperparts, black breast band, luminous ruby-red throat, white brow", sites: ["Sagarmatha National Park", "Chitwan National Park", "Annapurna Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "birdSongA", callPattern: "melody", baseFreqHz: 1980 },
  { slug: "spotted-forktail", commonName: "Spotted Forktail", nepaliName: "थोप्ले खोलेधोबिनी", scientificName: "Enicurus maculatus", order: "Passeriformes", family: "Muscicapidae", displayWord: "FORKTAIL", status: "LC", residency: "Resident", minM: 600, maxM: 3000, habitat: "Shaded forest cascades and rocky mountain brooks", diet: "Aquatic larvae, water striders, and stream-edge insects", length: "25 cm", wingspan: "31 to 34 cm", weight: "38 to 45 g", plumage: "Velvety black spangled with white back spots, snowy forehead, deeply forked tail", sites: ["Shivapuri Nagarjun National Park", "Annapurna Conservation Area", "Phulchowki Mountain Forest IBA"], photoKey: "birdSongA", rightPhotoKey: "birdPerchA", callPattern: "whistle", baseFreqHz: 2380 },
  { slug: "ibisbill", commonName: "Ibisbill", nepaliName: "तिलहरी चरा", scientificName: "Ibidorhyncha struthersii", order: "Charadriiformes", family: "Ibidorhynchidae", displayWord: "IBISBILL", status: "LC", residency: "Altitudinal Migrant", minM: 250, maxM: 4400, habitat: "Braided shingle beds of glacial Himalayan rivers", diet: "Sweeps long decurved crimson bill beneath river cobbles for caddisfly larvae", length: "39 to 41 cm", wingspan: "72 to 76 cm", weight: "270 to 320 g", plumage: "Pebble-grey plumage with black face and breast band, long curved crimson bill", sites: ["Langtang National Park", "Annapurna Conservation Area", "Chitwan National Park"], photoKey: "birdWaderA", rightPhotoKey: "birdHeronB", callPattern: "whistle", baseFreqHz: 1620 },
  { slug: "bar-headed-goose", commonName: "Bar-headed Goose", nepaliName: "खोया हाँस", scientificName: "Anser indicus", order: "Anseriformes", family: "Anatidae", displayWord: "GOOSE", status: "LC", residency: "Winter Visitor", minM: 75, maxM: 5500, habitat: "Large lowland rivers and wetlands in winter; migrates directly over Himalayan peaks", diet: "Grazes river-island grasses, aquatic sedges, and winter wheat", length: "71 to 76 cm", wingspan: "140 to 160 cm", weight: "2,000 to 3,200 g", plumage: "Pale silver-grey goose with clean white head marked by two crisp black nape bars", sites: ["Koshi Tappu Wildlife Reserve", "Chitwan National Park", "Rara National Park"], photoKey: "birdDuck", rightPhotoKey: "teraiWetland", callPattern: "bugle", baseFreqHz: 620 },
  { slug: "ruddy-shelduck", commonName: "Ruddy Shelduck", nepaliName: "चखेवा", scientificName: "Tadorna ferruginea", order: "Anseriformes", family: "Anatidae", displayWord: "SHELDUCK", status: "LC", residency: "Winter Visitor", minM: 75, maxM: 4800, habitat: "Sandy riverbanks, lowland lakes, and high trans-Himalayan tarns", diet: "Aquatic plants, tender riverine grasses, molluscs, and crustaceans", length: "61 to 67 cm", wingspan: "110 to 135 cm", weight: "1,100 to 1,600 g", plumage: "Rich burnt-orange body, creamy-buff head, contrasting white wing panels", sites: ["Chitwan National Park", "Koshi Tappu Wildlife Reserve", "Rara National Park"], photoKey: "birdDuck", rightPhotoKey: "teraiWetland", callPattern: "bugle", baseFreqHz: 560 },
  { slug: "cotton-pygmy-goose", commonName: "Cotton Pygmy-Goose", nepaliName: "हरिहाँस", scientificName: "Nettapus coromandelianus", order: "Anseriformes", family: "Anatidae", displayWord: "PYGMYGOOSE", status: "LC", residency: "Resident", minM: 75, maxM: 400, habitat: "Lotus-covered Terai ponds, oxbow lakes, and calm vegetated reservoirs", diet: "Floating pondweed, water-lily seeds, and tiny aquatic invertebrates", length: "30 to 38 cm", wingspan: "54 to 60 cm", weight: "310 to 430 g", plumage: "Tiny duck with glossy bottle-green back, crisp white head, and dark neck collar", sites: ["Ghodaghodi Lake Area", "Jagadishpur Reservoir", "Koshi Tappu Wildlife Reserve"], photoKey: "birdDuck", rightPhotoKey: "teraiWetland", callPattern: "chatter", baseFreqHz: 1180 },
  { slug: "ferruginous-duck", commonName: "Ferruginous Duck", nepaliName: "मालक हाँस", scientificName: "Aythya nyroca", order: "Anseriformes", family: "Anatidae", displayWord: "DUCK", status: "NT", residency: "Winter Visitor", minM: 75, maxM: 1500, habitat: "Deep reed-fringed marshes and vegetated lakes", diet: "Dives cleanly for submerged aquatic weeds, seeds, and water snails", length: "38 to 42 cm", wingspan: "63 to 67 cm", weight: "500 to 650 g", plumage: "Deep mahogany-chestnut plumage, glowing white iris, crisp white undertail patch", sites: ["Jagadishpur Reservoir", "Koshi Tappu Wildlife Reserve", "Ghodaghodi Lake Area"], photoKey: "birdDuck", rightPhotoKey: "teraiWetland", callPattern: "boom", baseFreqHz: 480 },
  { slug: "lesser-adjutant", commonName: "Lesser Adjutant", nepaliName: "भुँडीफोर गरुड", scientificName: "Leptoptilos javanicus", order: "Ciconiiformes", family: "Ciconiidae", displayWord: "ADJUTANT", status: "NT", residency: "Resident", minM: 75, maxM: 400, habitat: "Flooded Terai marshes, rice paddies, and silk-cotton tree colonies", diet: "Fish, frogs, wetland snakes, crabs, and large marsh insects", length: "110 to 120 cm", wingspan: "210 to 220 cm", weight: "4,000 to 5,700 g", plumage: "Massive pale wedge bill, sparse yellowish bare head, dark slate mantle, white belly", sites: ["Chitwan National Park", "Lumbini Farmland IBA", "Koshi Tappu Wildlife Reserve"], photoKey: "birdWaderA", rightPhotoKey: "birdHeronB", callPattern: "boom", baseFreqHz: 330 },
  { slug: "asian-woolly-necked-stork", commonName: "Asian Woolly-necked Stork", nepaliName: "लोभीपापी गरुड", scientificName: "Ciconia episcopus", order: "Ciconiiformes", family: "Ciconiidae", displayWord: "STORK", status: "NT", residency: "Resident", minM: 75, maxM: 1400, habitat: "Wetlands, flooded meadows, river margins, and agricultural plains", diet: "Frogs, fish, snakes, crabs, and large insects", length: "86 to 95 cm", wingspan: "170 to 190 cm", weight: "1,600 to 1,900 g", plumage: "Iridescent black body, downy snow-white neck, black skullcap, white undertail", sites: ["Chitwan National Park", "Lumbini Farmland IBA", "Bardiya National Park"], photoKey: "birdHeronB", rightPhotoKey: "birdWaderA", callPattern: "chatter", baseFreqHz: 440 },
  { slug: "painted-stork", commonName: "Painted Stork", nepaliName: "जँघार", scientificName: "Mycteria leucocephala", order: "Ciconiiformes", family: "Ciconiidae", displayWord: "STORK", status: "NT", residency: "Resident", minM: 75, maxM: 350, habitat: "Shallow marshes, river shallows, and inundated Terai wetlands", diet: "Sweeps half-open yellow bill side-to-side in murky water for small fish", length: "93 to 102 cm", wingspan: "150 to 160 cm", weight: "2,000 to 3,500 g", plumage: "White plumage washed with rose-pink wing tertials, black breast band, orange face", sites: ["Koshi Tappu Wildlife Reserve", "Jagadishpur Reservoir", "Lumbini Farmland IBA"], photoKey: "birdWaderA", rightPhotoKey: "birdCraneA", callPattern: "chatter", baseFreqHz: 520 },
  { slug: "asian-openbill", commonName: "Asian Openbill", nepaliName: "घोंगीफोर गरुड", scientificName: "Anastomus oscitans", order: "Ciconiiformes", family: "Ciconiidae", displayWord: "OPENBILL", status: "LC", residency: "Resident", minM: 75, maxM: 400, habitat: "Marshes, flooded rice fields, and lowland ponds", diet: "Specialised bill gap grips and extracts freshwater apple snails cleanly", length: "68 to 81 cm", wingspan: "147 to 149 cm", weight: "1,000 to 1,300 g", plumage: "Clean pale grey-white body with black flight feathers and distinctive arched bill gap", sites: ["Koshi Tappu Wildlife Reserve", "Lumbini Farmland IBA", "Chitwan National Park"], photoKey: "birdWaderA", rightPhotoKey: "teraiWetland", callPattern: "chatter", baseFreqHz: 590 },
  { slug: "black-headed-ibis", commonName: "Black-headed Ibis", nepaliName: "सेतो साँवरी", scientificName: "Threskiornis melanocephalus", order: "Pelecaniformes", family: "Threskiornithidae", displayWord: "IBIS", status: "NT", residency: "Resident", minM: 75, maxM: 350, habitat: "Shallow marshes, flooded fields, and river mudflats", diet: "Probes mud with decurved bill for frogs, snails, worms, and small fish", length: "65 to 76 cm", wingspan: "115 to 125 cm", weight: "1,300 to 1,500 g", plumage: "Pure white body with bare matte-black head, neck, and curved bill", sites: ["Koshi Tappu Wildlife Reserve", "Jagadishpur Reservoir", "Lumbini Farmland IBA"], photoKey: "birdWaderA", rightPhotoKey: "birdHeronB", callPattern: "boom", baseFreqHz: 460 },
  { slug: "grey-heron", commonName: "Grey Heron", nepaliName: "फुस्रो बकुल्ला", scientificName: "Ardea cinerea", order: "Pelecaniformes", family: "Ardeidae", displayWord: "HERON", status: "LC", residency: "Resident", minM: 75, maxM: 1400, habitat: "Wetlands, lakes, riverbanks, and flooded lowland marshes", diet: "Stands motionless at water's edge to strike fish, frogs, and aquatic creatures", length: "84 to 102 cm", wingspan: "155 to 195 cm", weight: "1,020 to 2,070 g", plumage: "Cool ash-grey wings, sinuous white neck with dark streaks, long black crest plumes", sites: ["Koshi Tappu Wildlife Reserve", "Chitwan National Park", "Jagadishpur Reservoir"], photoKey: "birdHeronB", rightPhotoKey: "birdWaderA", callPattern: "boom", baseFreqHz: 370 },
  { slug: "purple-heron", commonName: "Purple Heron", nepaliName: "ध्वाँसे बकुल्ला", scientificName: "Ardea purpurea", order: "Pelecaniformes", family: "Ardeidae", displayWord: "HERON", status: "LC", residency: "Resident", minM: 75, maxM: 900, habitat: "Dense reedbeds, marshes, and vegetated lowland lakes", diet: "Stalks stealthily through reeds for fish, frogs, and wetland snakes", length: "78 to 97 cm", wingspan: "120 to 152 cm", weight: "600 to 1,300 g", plumage: "Slender rufous-chestnut neck with bold black stripes, slate-purple wings", sites: ["Koshi Tappu Wildlife Reserve", "Jagadishpur Reservoir", "Ghodaghodi Lake Area"], photoKey: "birdHeronB", rightPhotoKey: "teraiWetland", callPattern: "boom", baseFreqHz: 410 },
  { slug: "pheasant-tailed-jacana", commonName: "Pheasant-tailed Jacana", nepaliName: "जलेवा", scientificName: "Hydrophasianus chirurgus", order: "Charadriiformes", family: "Jacanidae", displayWord: "JACANA", status: "LC", residency: "Resident", minM: 75, maxM: 1400, habitat: "Floating water-lily and lotus marshes of the Terai", diet: "Walks across floating leaves picking aquatic insects, snails, and seeds", length: "39 to 58 cm (with breeding tail)", wingspan: "60 to 68 cm", weight: "115 to 230 g", plumage: "Chocolate-brown body, white face, golden-yellow nape, elongated arched tail", sites: ["Jagadishpur Reservoir", "Ghodaghodi Lake Area", "Koshi Tappu Wildlife Reserve"], photoKey: "birdWaderA", rightPhotoKey: "teraiWetland", callPattern: "whistle", baseFreqHz: 1580 },
  { slug: "bronze-winged-jacana", commonName: "Bronze-winged Jacana", nepaliName: "लामाऔंले", scientificName: "Metopidius indicus", order: "Charadriiformes", family: "Jacanidae", displayWord: "JACANA", status: "LC", residency: "Resident", minM: 75, maxM: 400, habitat: "Vegetated lowland ponds, jheels, and slow marsh backwaters", diet: "Aquatic beetles, snails, and floating plant matter", length: "28 to 31 cm", wingspan: "52 to 56 cm", weight: "170 to 290 g", plumage: "Metallic bronze-olive wings, glossy green-black body, bold white supercilium", sites: ["Ghodaghodi Lake Area", "Chitwan National Park", "Jagadishpur Reservoir"], photoKey: "birdWaderA", rightPhotoKey: "birdGround", callPattern: "chatter", baseFreqHz: 1460 },
  { slug: "red-wattled-lapwing", commonName: "Red-wattled Lapwing", nepaliName: "हुटिट्याउँ", scientificName: "Vanellus indicus", order: "Charadriiformes", family: "Charadriidae", displayWord: "LAPWING", status: "LC", residency: "Resident", minM: 75, maxM: 1800, habitat: "Open fields, river gravel bars, and wetland margins", diet: "Ground beetles, ants, caterpillars, and freshwater molluscs", length: "32 to 35 cm", wingspan: "80 to 81 cm", weight: "110 to 230 g", plumage: "Warm bronze-brown back, black hood, crisp white cheek band, crimson facial wattle", sites: ["Kathmandu Valley", "Chitwan National Park", "Koshi Tappu Wildlife Reserve"], photoKey: "birdGround", rightPhotoKey: "birdWaderA", callPattern: "chatter", baseFreqHz: 1740 },
  { slug: "river-lapwing", commonName: "River Lapwing", nepaliName: "खोले हुटिट्याउँ", scientificName: "Vanellus duvaucelii", order: "Charadriiformes", family: "Charadriidae", displayWord: "LAPWING", status: "NT", residency: "Resident", minM: 75, maxM: 1200, habitat: "Undisturbed sand and shingle bars of large Himalayan rivers", diet: "Riverbank insects, worms, small crustaceans, and tadpoles", length: "29 to 32 cm", wingspan: "70 to 76 cm", weight: "145 to 185 g", plumage: "Black crest and face mask, pale grey breast, black belly patch, sandy-brown back", sites: ["Chitwan National Park", "Bardiya National Park", "Koshi Tappu Wildlife Reserve"], photoKey: "birdWaderA", rightPhotoKey: "birdGround", callPattern: "chatter", baseFreqHz: 1820 },
  { slug: "great-thick-knee", commonName: "Great Thick-knee", nepaliName: "ठूलो बगरबट्टाई", scientificName: "Esacus recurvirostris", order: "Charadriiformes", family: "Burhinidae", displayWord: "THICKKNEE", status: "NT", residency: "Resident", minM: 75, maxM: 350, habitat: "Open boulder and shingle islands of major Terai rivers", diet: "Crepuscular hunter of river crabs, frogs, and large sand-bar insects", length: "49 to 54 cm", wingspan: "82 to 90 cm", weight: "750 to 820 g", plumage: "Sandy-grey plumage, massive upturned black-and-yellow bill, bold dark facial mask", sites: ["Chitwan National Park", "Koshi Tappu Wildlife Reserve", "Bardiya National Park"], photoKey: "birdWaderA", rightPhotoKey: "teraiWetland", callPattern: "whistle", baseFreqHz: 1240 },
  { slug: "indian-skimmer", commonName: "Indian Skimmer", nepaliName: "पन्छीचीर", scientificName: "Rynchops albicollis", order: "Charadriiformes", family: "Laridae", displayWord: "SKIMMER", status: "EN", residency: "Winter Visitor", minM: 75, maxM: 250, habitat: "Wide, slow-flowing sandy lowland rivers", diet: "Skims low over calm water slicing the surface with its elongated lower mandible for fish", length: "40 to 43 cm", wingspan: "105 to 110 cm", weight: "280 to 350 g", plumage: "Black crown and mantle, snow-white underparts, long bright orange-red bill", sites: ["Koshi Tappu Wildlife Reserve", "Chitwan National Park", "Shuklaphanta National Park"], photoKey: "birdFlightA", rightPhotoKey: "teraiWetland", callPattern: "chatter", baseFreqHz: 1480 },
  { slug: "black-bellied-tern", commonName: "Black-bellied Tern", nepaliName: "कालोभुँडे फ्यालफ्याले", scientificName: "Sterna acuticauda", order: "Charadriiformes", family: "Laridae", displayWord: "TERN", status: "EN", residency: "Resident", minM: 75, maxM: 300, habitat: "Large sandy rivers and freshwater wetlands of the Terai", diet: "Plunge-dives gracefully for surface minnows and aquatic insects", length: "33 cm", wingspan: "76 to 82 cm", weight: "110 to 135 g", plumage: "Pearl-grey wings, jet-black breeding belly and cap, vibrant orange dagger bill", sites: ["Koshi Tappu Wildlife Reserve", "Chitwan National Park", "Shuklaphanta National Park"], photoKey: "birdFlightA", rightPhotoKey: "birdWaderA", callPattern: "whistle", baseFreqHz: 1960 },
  { slug: "snow-pigeon", commonName: "Snow Pigeon", nepaliName: "हिउँ परेवा", scientificName: "Columba leuconota", order: "Columbiformes", family: "Columbidae", displayWord: "PIGEON", status: "LC", residency: "Resident", minM: 3000, maxM: 5200, habitat: "High alpine cliffs, rocky gorges, and mountain barley fields", diet: "Alpine grass seeds, shoots, berries, and harvested mountain grain", length: "31 to 34 cm", wingspan: "62 to 68 cm", weight: "255 to 305 g", plumage: "Slaty-black head, pure white underparts and collar, three dark wing bars", sites: ["Sagarmatha National Park", "Langtang National Park", "Annapurna Conservation Area"], photoKey: "birdFlightA", rightPhotoKey: "himalayaRidge", callPattern: "boom", baseFreqHz: 490 },
  { slug: "wedge-tailed-green-pigeon", commonName: "Wedge-tailed Green Pigeon", nepaliName: "हलेसो", scientificName: "Treron sphenurus", order: "Columbiformes", family: "Columbidae", displayWord: "PIGEON", status: "LC", residency: "Resident", minM: 900, maxM: 2500, habitat: "Temperate and subtropical broadleaf hill forests", diet: "Strictly frugivorous, clambering quietly through fruiting figs and laurels", length: "33 cm", wingspan: "50 to 55 cm", weight: "190 to 230 g", plumage: "Soft moss-green plumage, golden-orange crown wash, maroon shoulder patch on males", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdParakeet", rightPhotoKey: "birdPerchB", callPattern: "melody", baseFreqHz: 940 },
  { slug: "emerald-dove", commonName: "Asian Emerald Dove", nepaliName: "तामे ढुकुर", scientificName: "Chalcophaps indica", order: "Columbiformes", family: "Columbidae", displayWord: "DOVE", status: "LC", residency: "Resident", minM: 75, maxM: 1400, habitat: "Shaded forest floors, bamboo trails, and moist woodland", diet: "Fallen seeds, wild berries, and forest-floor termites", length: "23 to 27 cm", wingspan: "42 to 46 cm", weight: "110 to 160 g", plumage: "Luminous metallic emerald-green wings, vinous-pink breast, coral-red bill", sites: ["Chitwan National Park", "Bardiya National Park", "Shivapuri Nagarjun National Park"], photoKey: "birdParakeet", rightPhotoKey: "birdPerchA", callPattern: "boom", baseFreqHz: 460 },
  { slug: "common-cuckoo", commonName: "Common Cuckoo", nepaliName: "कुक्कु कोइली", scientificName: "Cuculus canorus", order: "Cuculiformes", family: "Cuculidae", displayWord: "CUCKOO", status: "LC", residency: "Summer Visitor", minM: 900, maxM: 4000, habitat: "Open hill forests, terraced valleys, and subalpine meadows", diet: "Hairy caterpillars avoided by most other birds, plus beetles and moths", length: "32 to 34 cm", wingspan: "55 to 60 cm", weight: "105 to 130 g", plumage: "Hawk-like silhouette, cool ash-grey upperparts, finely barred white belly", sites: ["Kathmandu Valley", "Annapurna Conservation Area", "Langtang National Park"], photoKey: "birdPerchA", rightPhotoKey: "birdFlightA", callPattern: "whistle", baseFreqHz: 710 },
  { slug: "red-headed-trogon", commonName: "Red-headed Trogon", nepaliName: "रक्तशिर ट्राेगन", scientificName: "Harpactes erythrocephalus", order: "Trogoniformes", family: "Trogonidae", displayWord: "TROGON", status: "LC", residency: "Resident", minM: 250, maxM: 1800, habitat: "Quiet shaded understory of dense subtropical evergreen forests", diet: "Sallies softly from mid-story perches for stick insects, cicadas, and beetles", length: "31 to 35 cm", wingspan: "42 to 46 cm", weight: "75 to 110 g", plumage: "Male rich crimson head and underparts with white chest band and cinnamon back", sites: ["Chitwan National Park", "Mai Valley Forest Landscape IBA", "Makalu Barun National Park"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "whistle", baseFreqHz: 960 },
  { slug: "white-crested-laughingthrush", commonName: "White-crested Laughingthrush", nepaliName: "हिउँचुली तोरीगाँडा", scientificName: "Garrulax leucolophus", order: "Passeriformes", family: "Leiothrichidae", displayWord: "THRUSH", status: "LC", residency: "Resident", minM: 200, maxM: 2100, habitat: "Dense foothill forest undergrowth and shaded bamboo ravines", diet: "Noisy social flocks rummaging leaf litter for beetles, snails, and berries", length: "28 to 31 cm", wingspan: "36 to 40 cm", weight: "110 to 135 g", plumage: "Tall snowy-white crest and breast, crisp black bandit mask, warm chestnut back", sites: ["Chitwan National Park", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdPerchA", rightPhotoKey: "birdSongA", callPattern: "chatter", baseFreqHz: 1180 },
  { slug: "spotted-laughingthrush", commonName: "Spotted Laughingthrush", nepaliName: "थोप्ले तोरीगाँडा", scientificName: "Ianthocincla ocellata", order: "Passeriformes", family: "Leiothrichidae", displayWord: "THRUSH", status: "LC", residency: "Resident", minM: 2100, maxM: 3600, habitat: "Humid montane oak, rhododendron, and bamboo forests", diet: "Forest berries, acorns, beetles, and mossy-ground invertebrates", length: "30 to 33 cm", wingspan: "38 to 42 cm", weight: "115 to 135 g", plumage: "Rich chestnut plumage boldly patterned with crisp black-and-white ocelli spots", sites: ["Langtang National Park", "Phulchowki Mountain Forest IBA", "Annapurna Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "alpineForest", callPattern: "melody", baseFreqHz: 1260 },
  { slug: "red-billed-leiothrix", commonName: "Red-billed Leiothrix", nepaliName: "रातोचुच्चे लियोथ्रिक्स", scientificName: "Leiothrix lutea", order: "Passeriformes", family: "Leiothrichidae", displayWord: "LEIOTHRIX", status: "LC", residency: "Resident", minM: 1200, maxM: 2800, habitat: "Dense hill forest undergrowth and mossy streamside thickets", diet: "Small berries, forest insects, and spiders in lively flocks", length: "15 cm", wingspan: "21 to 23 cm", weight: "18 to 24 g", plumage: "Olive-green body, bright golden throat, crimson wing flash, coral-red bill", sites: ["Phulchowki Mountain Forest IBA", "Annapurna Conservation Area", "Mai Valley Forest Landscape IBA"], photoKey: "birdRobin", rightPhotoKey: "birdParakeet", callPattern: "melody", baseFreqHz: 2140 },
  { slug: "silver-eared-mesia", commonName: "Silver-eared Mesia", nepaliName: "चाँदीकाने मेसिया", scientificName: "Leiothrix argentauris", order: "Passeriformes", family: "Leiothrichidae", displayWord: "MESIA", status: "LC", residency: "Resident", minM: 300, maxM: 1800, habitat: "Eastern foothill evergreen scrub and secondary woodland", diet: "Forest insects, small fruits, and nectar in active family parties", length: "17 to 18 cm", wingspan: "23 to 25 cm", weight: "25 to 30 g", plumage: "Jet-black cap framing silver ear patch, golden-orange breast, crimson wing bar", sites: ["Mai Valley Forest Landscape IBA", "Makalu Barun National Park", "Kanchenjunga Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "melody", baseFreqHz: 2080 },
  { slug: "himalayan-cutia", commonName: "Himalayan Cutia", nepaliName: "कुटिया", scientificName: "Cutia nipalensis", order: "Passeriformes", family: "Leiothrichidae", displayWord: "CUTIA", status: "LC", residency: "Resident", minM: 1500, maxM: 2700, habitat: "Moss-draped mid-hill oak and evergreen canopies", diet: "Creeping along epiphytic moss for beetles, larvae, and small berries", length: "18 cm", wingspan: "26 to 28 cm", weight: "44 to 55 g", plumage: "Slate-blue crown, black mask, rich chestnut back, crisp black-barred white flanks", sites: ["Phulchowki Mountain Forest IBA", "Makalu Barun National Park", "Mai Valley Forest Landscape IBA"], photoKey: "birdRobin", rightPhotoKey: "birdSongA", callPattern: "whistle", baseFreqHz: 1840 },
  { slug: "black-headed-sibias", commonName: "Rufous Sibia", nepaliName: "कालोटाउके सिबिया", scientificName: "Heterophasia capistrata", order: "Passeriformes", family: "Leiothrichidae", displayWord: "SIBIA", status: "LC", residency: "Resident", minM: 1200, maxM: 3000, habitat: "Temperate oak, rhododendron, and broadleaf hill forests", diet: "Rhododendron nectar, berries, and canopy insects", length: "21 to 23 cm", wingspan: "28 to 31 cm", weight: "36 to 45 g", plumage: "Warm cinnamon-rufous body, glossy black crested cap, slate-blue wings", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "birdPerchA", callPattern: "melody", baseFreqHz: 2220 },
  { slug: "whiskered-yuhina", commonName: "Whiskered Yuhina", nepaliName: "जुँगे जुरेचरा", scientificName: "Yuhina flavicollis", order: "Passeriformes", family: "Zosteropidae", displayWord: "YUHINA", status: "LC", residency: "Resident", minM: 1400, maxM: 3000, habitat: "Montane oak and mossy broadleaf forests", diet: "Tiny forest insects, flower nectar, and small berries", length: "13 cm", wingspan: "19 to 21 cm", weight: "12 to 16 g", plumage: "Jaunty brown crest, crisp black moustachial stripe, golden-ochre neck collar", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Langtang National Park"], photoKey: "birdSongA", rightPhotoKey: "birdPerchA", callPattern: "trill", baseFreqHz: 2450 },
  { slug: "himalayan-bulbul", commonName: "Himalayan Bulbul", nepaliName: "जुल्फे जुरेली", scientificName: "Pycnonotus leucogenys", order: "Passeriformes", family: "Pycnonotidae", displayWord: "BULBUL", status: "LC", residency: "Resident", minM: 300, maxM: 2400, habitat: "Hill gardens, wooded valleys, orchards, and scrub slopes", diet: "Berries, figs, blossoms, and winged insects", length: "20 cm", wingspan: "27 to 30 cm", weight: "30 to 38 g", plumage: "Forward-curling brown crest, bright white cheek patch, lemon-yellow undertail", sites: ["Kathmandu Valley", "Annapurna Conservation Area", "Shivapuri Nagarjun National Park"], photoKey: "birdPerchA", rightPhotoKey: "birdSongA", callPattern: "melody", baseFreqHz: 1860 },
  { slug: "red-vented-bulbul", commonName: "Red-vented Bulbul", nepaliName: "जुरेली", scientificName: "Pycnonotus cafer", order: "Passeriformes", family: "Pycnonotidae", displayWord: "BULBUL", status: "LC", residency: "Resident", minM: 75, maxM: 2100, habitat: "Woodland edges, village gardens, and riverine scrub nationwide", diet: "Wild fruits, flower petals, nectar, and flying ants", length: "20 cm", wingspan: "28 to 31 cm", weight: "28 to 42 g", plumage: "Sooty-brown scaly plumage, black crested head, white rump, crimson vent", sites: ["Kathmandu Valley", "Chitwan National Park", "Lumbini Farmland IBA"], photoKey: "birdSongA", rightPhotoKey: "birdPerchA", callPattern: "melody", baseFreqHz: 1780 },
  { slug: "black-bulbul", commonName: "Black Bulbul", nepaliName: "बाख्रे जुरेली", scientificName: "Hypsipetes leucocephalus", order: "Passeriformes", family: "Pycnonotidae", displayWord: "BULBUL", status: "LC", residency: "Altitudinal Migrant", minM: 600, maxM: 2800, habitat: "High canopies of hill oak and pine forests", diet: "Wild cherries, figs, nectar, and canopy insects in noisy flocks", length: "24 to 25 cm", wingspan: "34 to 38 cm", weight: "44 to 58 g", plumage: "Slaty-black plumage with shaggy spiky crest and bright coral-red bill and feet", sites: ["Shivapuri Nagarjun National Park", "Phulchowki Mountain Forest IBA", "Annapurna Conservation Area"], photoKey: "birdPerchA", rightPhotoKey: "birdFlightA", callPattern: "chatter", baseFreqHz: 1620 },
  { slug: "greater-racket-tailed-drongo", commonName: "Greater Racket-tailed Drongo", nepaliName: "भीमराज चिबे", scientificName: "Dicrurus paradiseus", order: "Passeriformes", family: "Dicruridae", displayWord: "DRONGO", status: "LC", residency: "Resident", minM: 75, maxM: 1200, habitat: "Tall sal and riverine forests of the Terai and Siwaliks", diet: "Large flying insects, cicadas, and flower nectar; master vocal mimic", length: "35 cm (plus 30 cm tail rackets)", wingspan: "46 to 50 cm", weight: "70 to 110 g", plumage: "Iridescent blue-black with forehead crest and twin twisted tail rackets", sites: ["Chitwan National Park", "Bardiya National Park", "Parsa National Park"], photoKey: "birdFlightA", rightPhotoKey: "birdPerchA", callPattern: "melody", baseFreqHz: 1520 },
  { slug: "black-hooded-oriole", commonName: "Black-hooded Oriole", nepaliName: "कालोटाउके सुनचरी", scientificName: "Oriolus xanthornus", order: "Passeriformes", family: "Oriolidae", displayWord: "ORIOLE", status: "LC", residency: "Resident", minM: 75, maxM: 1200, habitat: "Open broadleaf woodland, sal groves, and mature village trees", diet: "Wild figs, berries, caterpillars, and tree insects", length: "25 cm", wingspan: "38 to 42 cm", weight: "50 to 70 g", plumage: "Radiant saffron-gold body contrasted by velvety jet-black hood and rosy bill", sites: ["Chitwan National Park", "Bardiya National Park", "Shuklaphanta National Park"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "melody", baseFreqHz: 1440 },
  { slug: "maroon-oriole", commonName: "Maroon Oriole", nepaliName: "रक्त सुनचरी", scientificName: "Oriolus traillii", order: "Passeriformes", family: "Oriolidae", displayWord: "ORIOLE", status: "LC", residency: "Resident", minM: 600, maxM: 2400, habitat: "Moist evergreen and broadleaf Himalayan hill forests", diet: "Forest fruits, figs, blossom nectar, and canopy beetles", length: "26 to 28 cm", wingspan: "40 to 44 cm", weight: "65 to 85 g", plumage: "Male deep burgundy-maroon body with black hood and wings, pale blue-grey bill", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "birdPerchA", callPattern: "whistle", baseFreqHz: 1360 },
  { slug: "rufous-bellied-niltava", commonName: "Rufous-bellied Niltava", nepaliName: "ठूलो निल्टाभा", scientificName: "Niltava sundara", order: "Passeriformes", family: "Muscicapidae", displayWord: "NILTAVA", status: "LC", residency: "Altitudinal Migrant", minM: 900, maxM: 3200, habitat: "Shaded forest streams and dense hill understory", diet: "Small insects caught in short sallies, plus autumn forest berries", length: "15 to 18 cm", wingspan: "24 to 26 cm", weight: "19 to 24 g", plumage: "Male deep indigo upperparts, electric turquoise crown and neck flash, fiery orange belly", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Langtang National Park"], photoKey: "birdRobin", rightPhotoKey: "birdKingfisher", callPattern: "whistle", baseFreqHz: 2180 },
  { slug: "white-throated-fantail", commonName: "White-throated Fantail", nepaliName: "नर्तकी चरा", scientificName: "Rhipidura albicollis", order: "Passeriformes", family: "Rhipiduridae", displayWord: "FANTAIL", status: "LC", residency: "Resident", minM: 150, maxM: 2600, habitat: "Shaded hill woodlands, bamboo groves, and wooded gardens", diet: "Pirouettes energetically fanning its tail to flush tiny midges and gnats", length: "17 to 19 cm", wingspan: "21 to 23 cm", weight: "9 to 13 g", plumage: "Sooty charcoal body, bright white brow and throat, wide white-tipped fan tail", sites: ["Kathmandu Valley", "Shivapuri Nagarjun National Park", "Chitwan National Park"], photoKey: "birdSongA", rightPhotoKey: "birdFlightA", callPattern: "melody", baseFreqHz: 2340 },
  { slug: "scarlet-finch", commonName: "Scarlet Finch", nepaliName: "सिन्दूरे भँगेरा", scientificName: "Carpodacus sipahi", order: "Passeriformes", family: "Fringillidae", displayWord: "FINCH", status: "LC", residency: "Altitudinal Migrant", minM: 1200, maxM: 3300, habitat: "Open hill oak forests and forest-edge clearings", diet: "Seeds, tender buds, berries, and small insects", length: "18 to 19 cm", wingspan: "28 to 31 cm", weight: "38 to 43 g", plumage: "Male blazing scarlet-crimson overall with stout ivory-yellow conical bill", sites: ["Phulchowki Mountain Forest IBA", "Annapurna Conservation Area", "Mai Valley Forest Landscape IBA"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "whistle", baseFreqHz: 1920 },
  { slug: "beautiful-rosefinch", commonName: "Himalayan Beautiful Rosefinch", nepaliName: "गुलाबी तितु", scientificName: "Carpodacus pulcherrimus", order: "Passeriformes", family: "Fringillidae", displayWord: "ROSEFINCH", status: "LC", residency: "Altitudinal Migrant", minM: 2100, maxM: 4500, habitat: "Subalpine juniper, caragana scrub, and rocky mountain slopes", diet: "Alpine grass seeds, birch catkins, and dwarf shrub buds", length: "15 cm", wingspan: "24 to 26 cm", weight: "19 to 24 g", plumage: "Male soft rose-pink face and underparts with silvery-pink brow and streaked brown back", sites: ["Sagarmatha National Park", "Langtang National Park", "Annapurna Conservation Area"], photoKey: "birdRobin", rightPhotoKey: "himalayaRidge", callPattern: "trill", baseFreqHz: 2160 },
  { slug: "yellow-billed-chough-dipper", commonName: "Brown Dipper", nepaliName: "पानीचरा", scientificName: "Cinclus pallasii", order: "Passeriformes", family: "Cinclidae", displayWord: "DIPPER", status: "LC", residency: "Resident", minM: 450, maxM: 4500, habitat: "Fast, clear, oxygenated Himalayan rivers and mountain torrents", diet: "Walks and swims underwater along rocky riverbeds for caddisfly and mayfly larvae", length: "21 to 23 cm", wingspan: "32 to 35 cm", weight: "65 to 88 g", plumage: "Uniform warm chocolate-brown plumage with plump rounded body and white eyelids", sites: ["Langtang National Park", "Annapurna Conservation Area", "Sagarmatha National Park"], photoKey: "birdSongA", rightPhotoKey: "birdPerchA", callPattern: "trill", baseFreqHz: 2040 },
  { slug: "himalayan-accentor", commonName: "Alpine Accentor", nepaliName: "हिमाली लेकचरी", scientificName: "Prunella collaris", order: "Passeriformes", family: "Prunellidae", displayWord: "ACCENTOR", status: "LC", residency: "Altitudinal Migrant", minM: 2800, maxM: 5600, habitat: "High alpine boulder fields, mountain passes, and snowline camps", diet: "Wind-blown alpine insects and tiny mountain seeds", length: "17 to 18 cm", wingspan: "28 to 32 cm", weight: "32 to 45 g", plumage: "Streaked ash-grey and brown with white-spotted black throat and rich rufous flanks", sites: ["Sagarmatha National Park", "Annapurna Conservation Area", "Langtang National Park"], photoKey: "birdSongA", rightPhotoKey: "himalayaRidge", callPattern: "trill", baseFreqHz: 2260 },
  { slug: "golden-bush-tit", commonName: "Black-throated Bushtit", nepaliName: "कालोकण्ठे चिचिल्कोटे", scientificName: "Aegithalos concinnus", order: "Passeriformes", family: "Aegithalidae", displayWord: "BUSHTIT", status: "LC", residency: "Resident", minM: 1000, maxM: 2800, habitat: "Mid-hill pine, oak, and broadleaf forest edges", diet: "Tiny aphids, spiders, and caterpillars gleaned in acrobatic flocks", length: "10.5 cm", wingspan: "15 to 17 cm", weight: "5 to 8 g", plumage: "Tiny rufous-capped gem with black mask, crisp black throat bib, and chestnut chest band", sites: ["Kathmandu Valley", "Shivapuri Nagarjun National Park", "Phulchowki Mountain Forest IBA"], photoKey: "birdRobin", rightPhotoKey: "birdSongA", callPattern: "trill", baseFreqHz: 2740 },
  { slug: "green-backed-tit", commonName: "Green-backed Tit", nepaliName: "हरियो चिचिल्कोटे", scientificName: "Parus monticolus", order: "Passeriformes", family: "Paridae", displayWord: "TIT", status: "LC", residency: "Resident", minM: 1200, maxM: 3200, habitat: "Temperate oak, pine, and valley garden woodlands", diet: "Leaf caterpillars, beetles, spiders, and winter seeds", length: "13 cm", wingspan: "21 to 23 cm", weight: "13 to 17 g", plumage: "Moss-green mantle, bright yellow belly bisected by a bold black stripe, white cheeks", sites: ["Kathmandu Valley", "Phulchowki Mountain Forest IBA", "Annapurna Conservation Area"], photoKey: "birdParakeet", rightPhotoKey: "birdSongA", callPattern: "whistle", baseFreqHz: 2380 },
  { slug: "yellow-cheeked-tit", commonName: "Himalayan Black-lored Tit", nepaliName: "पाण्डु चिचिल्कोटे", scientificName: "Machlolophus xanthogenys", order: "Passeriformes", family: "Paridae", displayWord: "TIT", status: "LC", residency: "Resident", minM: 1000, maxM: 2500, habitat: "Broadleaf hill forests and wooded ridges", diet: "Canopy insects, spiders, and small wild fruits", length: "13 to 14 cm", wingspan: "21 to 23 cm", weight: "14 to 18 g", plumage: "Jaunty black-and-yellow crest, bright yellow cheeks, bold black ventral stripe", sites: ["Phulchowki Mountain Forest IBA", "Shivapuri Nagarjun National Park", "Annapurna Conservation Area"], photoKey: "birdSongA", rightPhotoKey: "birdParakeet", callPattern: "chatter", baseFreqHz: 2290 },
  { slug: "chestnut-bellied-nuthatch", commonName: "Chestnut-bellied Nuthatch", nepaliName: "मटिया मट्टा", scientificName: "Sitta cinnamoventris", order: "Passeriformes", family: "Sittidae", displayWord: "NUTHATCH", status: "LC", residency: "Resident", minM: 150, maxM: 2000, habitat: "Sal forests and subtropical hill oak trunks", diet: "Walks head-down along vertical bark probing for insects and wedging nuts", length: "13 cm", wingspan: "22 to 24 cm", weight: "16 to 20 g", plumage: "Cool blue-grey upperparts, bold black eye-stripe, rich cinnamon-chestnut belly", sites: ["Chitwan National Park", "Shivapuri Nagarjun National Park", "Phulchowki Mountain Forest IBA"], photoKey: "birdRobin", rightPhotoKey: "birdWoodpecker", callPattern: "chatter", baseFreqHz: 2120 },
  { slug: "black-throated-jay", commonName: "Black-headed Jay", nepaliName: "काठे कौवा", scientificName: "Garrulus lanceolatus", order: "Passeriformes", family: "Corvidae", displayWord: "JAY", status: "LC", residency: "Resident", minM: 1200, maxM: 2800, habitat: "Western and central Himalayan oak and pine forests", diet: "Acorns, pine seeds, berries, and large forest insects", length: "33 cm", wingspan: "48 to 52 cm", weight: "90 to 115 g", plumage: "Soft vinous-grey body, black crested head, black-and-blue barred wing panel", sites: ["Rara National Park", "Annapurna Conservation Area", "Shivapuri Nagarjun National Park"], photoKey: "birdPerchA", rightPhotoKey: "birdSongA", callPattern: "chatter", baseFreqHz: 1120 },
  { slug: "barn-swallow", commonName: "Barn Swallow", nepaliName: "घर गौंथली", scientificName: "Hirundo rustica", order: "Passeriformes", family: "Hirundinidae", displayWord: "SWALLOW", status: "LC", residency: "Resident", minM: 75, maxM: 3200, habitat: "Open valleys, rivers, farmland, and traditional eaves", diet: "Aerial flies, midges, and winged ants taken in sweeping low flights", length: "17 to 19 cm", wingspan: "32 to 35 cm", weight: "16 to 22 g", plumage: "Metallic navy-blue back, chestnut forehead and throat, deeply forked streamer tail", sites: ["Kathmandu Valley", "Chitwan National Park", "Koshi Tappu Wildlife Reserve"], photoKey: "birdSwallow", rightPhotoKey: "birdFlightA", callPattern: "trill", baseFreqHz: 2420 },
  { slug: "white-wagtail", commonName: "White Wagtail", nepaliName: "सेतो धोबिनी", scientificName: "Motacilla alba", order: "Passeriformes", family: "Motacillidae", displayWord: "WAGTAIL", status: "LC", residency: "Winter Visitor", minM: 75, maxM: 4200, habitat: "River gravel bars, lakeshores, fields, and mountain streams", diet: "Darts swiftly along wet edges catching midges, beetles, and spiders", length: "18 cm", wingspan: "26 to 29 cm", weight: "18 to 25 g", plumage: "Crisp monochrome mosaic of black, silver-grey, and snow-white with constantly bobbing tail", sites: ["Kathmandu Valley", "Koshi Tappu Wildlife Reserve", "Annapurna Conservation Area"], photoKey: "birdSongA", rightPhotoKey: "birdWaderA", callPattern: "whistle", baseFreqHz: 2560 },
  { slug: "grey-wagtail", commonName: "Grey Wagtail", nepaliName: "फुस्रो धोबिनी", scientificName: "Motacilla cinerea", order: "Passeriformes", family: "Motacillidae", displayWord: "WAGTAIL", status: "LC", residency: "Altitudinal Migrant", minM: 75, maxM: 4000, habitat: "Fast mountain streams in summer; lowland creeks and canals in winter", diet: "Aquatic flies, stoneflies, and water beetles along rocky banks", length: "18 to 19 cm", wingspan: "25 to 27 cm", weight: "16 to 21 g", plumage: "Slate-grey mantle, radiant lemon-yellow vent and underparts, exceptionally long tail", sites: ["Annapurna Conservation Area", "Langtang National Park", "Chitwan National Park"], photoKey: "birdPerchB", rightPhotoKey: "birdSongA", callPattern: "whistle", baseFreqHz: 2620 },
  { slug: "baya-weaver", commonName: "Baya Weaver", nepaliName: "तोप चरा", scientificName: "Ploceus philippinus", order: "Passeriformes", family: "Ploceidae", displayWord: "WEAVER", status: "LC", residency: "Resident", minM: 75, maxM: 1200, habitat: "Terai grasslands, marshes, and thorny acacia trees near water", diet: "Grass seeds, grain, and monsoon insects fed to chicks", length: "15 cm", wingspan: "22 to 24 cm", weight: "18 to 28 g", plumage: "Breeding male golden-yellow crown and breast; famous for woven hanging retort nests", sites: ["Chitwan National Park", "Lumbini Farmland IBA", "Koshi Tappu Wildlife Reserve"], photoKey: "birdPerchB", rightPhotoKey: "birdRobin", callPattern: "chatter", baseFreqHz: 2180 },
  { slug: "black-throated-weaver", commonName: "Black-breasted Weaver", nepaliName: "कालोछाती तोपचरा", scientificName: "Ploceus benghalensis", order: "Passeriformes", family: "Ploceidae", displayWord: "WEAVER", status: "LC", residency: "Resident", minM: 75, maxM: 400, habitat: "Tall wet Terai reedbeds and flooded Saccharum grasslands", diet: "Sedge and grass seeds, rice grain, and marsh insects", length: "15 cm", wingspan: "22 to 24 cm", weight: "18 to 24 g", plumage: "Breeding male gleaming golden cap, crisp black breast band, white throat", sites: ["Shuklaphanta National Park", "Koshi Tappu Wildlife Reserve", "Chitwan National Park"], photoKey: "birdPerchA", rightPhotoKey: "teraiWetland", callPattern: "trill", baseFreqHz: 2240 },
  { slug: "indian-silver-bill", commonName: "Scaly-breasted Munia", nepaliName: "कोटेरो मुनिया", scientificName: "Lonchura punctulata", order: "Passeriformes", family: "Estrildidae", displayWord: "MUNIA", status: "LC", residency: "Resident", minM: 75, maxM: 1800, habitat: "Open grasslands, bamboo gardens, and terraced rice fields", diet: "Tiny grass seeds and ripening millet gleaned in tight flocks", length: "11 to 12 cm", wingspan: "17 to 19 cm", weight: "12 to 16 g", plumage: "Rich chocolate hood and back with intricately scalloped white-and-brown breast", sites: ["Kathmandu Valley", "Chitwan National Park", "Lumbini Farmland IBA"], photoKey: "birdSongA", rightPhotoKey: "birdRobin", callPattern: "whistle", baseFreqHz: 2680 },
  { slug: "eurasian-tree-sparrow", commonName: "Eurasian Tree Sparrow", nepaliName: "रुख भँगेरा", scientificName: "Passer montanus", order: "Passeriformes", family: "Passeridae", displayWord: "SPARROW", status: "LC", residency: "Resident", minM: 75, maxM: 4200, habitat: "Himalayan villages, courtyard eaves, and terraced fields", diet: "Seeds, grain, and garden insects", length: "14 cm", wingspan: "20 to 22 cm", weight: "20 to 25 g", plumage: "Warm chestnut crown, snowy cheeks with distinct black ear spot, black chin bib", sites: ["Kathmandu Valley", "Annapurna Conservation Area", "Sagarmatha National Park"], photoKey: "birdRobin", rightPhotoKey: "birdSongA", callPattern: "chatter", baseFreqHz: 2140 },
  { slug: "oriental-magpie-robin", commonName: "Oriental Magpie-Robin", nepaliName: "धोबिनी चरा", scientificName: "Copsychus saularis", order: "Passeriformes", family: "Muscicapidae", displayWord: "MAGPIEROBIN", status: "LC", residency: "Resident", minM: 75, maxM: 1800, habitat: "Gardens, village groves, and open woodland edges", diet: "Beetles, caterpillars, ants, and garden invertebrates", length: "19 to 21 cm", wingspan: "27 to 30 cm", weight: "30 to 42 g", plumage: "Glossy blue-black upperparts and throat with crisp white wing bar and belly", sites: ["Kathmandu Valley", "Chitwan National Park", "Lumbini Farmland IBA"], photoKey: "birdSongA", rightPhotoKey: "birdPerchA", callPattern: "melody", baseFreqHz: 1890 },
  { slug: "white-rumped-shama", commonName: "White-rumped Shama", nepaliName: "श्यामा", scientificName: "Copsychus malabaricus", order: "Passeriformes", family: "Muscicapidae", displayWord: "SHAMA", status: "LC", residency: "Resident", minM: 75, maxM: 1000, habitat: "Shaded undergrowth of sal and bamboo forests in the Terai", diet: "Forest-floor insects, caterpillars, and small berries", length: "23 to 28 cm", wingspan: "26 to 29 cm", weight: "28 to 34 g", plumage: "Glossy blue-black hood, fiery chestnut belly, pure white rump, long graduated tail", sites: ["Chitwan National Park", "Bardiya National Park", "Shuklaphanta National Park"], photoKey: "birdRobin", rightPhotoKey: "birdPerchB", callPattern: "melody", baseFreqHz: 1960 },
];

const STATUS_LABEL_MAP: Record<IucnStatus, string> = {
  LC: "Least Concern",
  NT: "Near Threatened",
  VU: "Vulnerable",
  EN: "Endangered",
  CR: "Critically Endangered",
  RE: "Regionally Extinct in Nepal",
};

function resolveLayoutVariant(
  num: number,
  preferred?: BirdPageComposition["layoutVariant"]
): BirdPageComposition["layoutVariant"] {
  if (preferred) return preferred;
  const cycle: BirdPageComposition["layoutVariant"][] = [
    "panoramic-bleed",
    "editorial-offset",
    "magazine-split",
  ];
  return cycle[(num - 2 + cycle.length) % cycle.length];
}

/**
 * Explicit per-slot character budgets calibrated for 12px Plus Jakarta Sans
 * (leading 1.58) inside each two-page book spread (~600×710px per page).
 * Guarantees rich, complete natural-history prose with zero overlap and zero
 * `...` truncation on laptop and desktop viewports.
 */
export const BOOK_TEXT_BUDGET = {
  editorialIntro: 280,
  detailedDescription: 380,
  fieldMarks: 230,
  dietBehaviour: 245,
  breedingSeason: 235,
  habitatSummary: 185,
  conservationNotes: 220,
} as const;

function buildBreedingSummary(residency: ResidencyStatus, minM: number): string {
  if (residency === "Winter Visitor") {
    return "Breeds across northern Palearctic and Central Asian wetlands or steppes, arriving in Nepal from October to March to winter along lowland rivers and plains.";
  }
  if (residency === "Summer Visitor") {
    return "Arrives with pre-monsoon and monsoon warmth from April to September to breed across suitable lowland grasslands or high mountain valleys.";
  }
  if (minM >= 2200) {
    return "Breeds from April to July across high montane and subalpine slopes following spring snowmelt, typically nesting in sheltered rock ledges or rhododendron scrub.";
  }
  return "Breeds from March to July across lowland and foothill woodlands or wetlands, timed with peak seasonal insect and fruiting abundance.";
}

function fitCompleteSentences(text: string, maxChars: number): string {
  const clean = text.trim();
  if (clean.length <= maxChars) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g);
  if (!sentences) return clean;
  let result = "";
  for (const s of sentences) {
    const candidate = result ? `${result} ${s.trim()}` : s.trim();
    if (candidate.length <= maxChars) {
      result = candidate;
    } else {
      break;
    }
  }
  return result || sentences[0].trim();
}

function resolveSites(siteNames: string[]): BirdSiteCoordinate[] {
  return siteNames.map(
    (name) =>
      SITE_COORDS[name] ?? {
        name,
        province: "Nepal",
        lat: 27.7,
        lon: 85.3,
      }
  );
}

function parseElevationBounds(range: string): { min: number; max: number } {
  const nums = range.replace(/,/g, "").match(/\d+/g)?.map(Number) ?? [100, 2500];
  return {
    min: nums[0] ?? 100,
    max: nums[1] ?? nums[0] ?? 2500,
  };
}

function buildFlagshipEntries(): BirdBookEntry[] {
  return BIRD_SPECIES_PROFILES.map((species, idx) => {
    const num = idx + 1;
    const enriched = FLAGSHIP_ENRICHMENT[species.slug];
    const bounds = parseElevationBounds(species.elevationRange);
    const defaultWord = species.commonName.split(" ").pop()?.toUpperCase() ?? "AVES";
    const fallbackRight =
      idx % 3 === 0
        ? PHOTO_POOL.birdHeronB
        : idx % 3 === 1
          ? PHOTO_POOL.birdPerchB
          : PHOTO_POOL.birdFlightA;

    return {
      number: num,
      catalogueCode: `NP-${String(num).padStart(3, "0")}`,
      leftPageNumber: num * 2,
      rightPageNumber: num * 2 + 1,
      slug: species.slug,
      commonName: species.commonName,
      nepaliName: species.nepaliName ?? "चरा",
      scientificName: species.scientificName,
      order: enriched?.order ?? "Passeriformes",
      family: species.family,
      displayWord: enriched?.displayWord ?? defaultWord,
      editorialIntro: fitCompleteSentences(
        enriched?.editorialIntro ?? species.summary,
        BOOK_TEXT_BUDGET.editorialIntro
      ),
      detailedDescription: fitCompleteSentences(
        enriched?.detailedDescription ?? species.summary,
        BOOK_TEXT_BUDGET.detailedDescription
      ),
      fieldMarks: fitCompleteSentences(
        enriched?.fieldMarks ??
          enriched?.physical.plumage ??
          `Distinctive ${species.family} plumage documented across Nepal's ${species.habitat.toLowerCase()}.`,
        BOOK_TEXT_BUDGET.fieldMarks
      ),
      breedingSeason: fitCompleteSentences(
        enriched?.breedingSeason ??
          buildBreedingSummary(
            enriched?.residency ?? "Resident",
            enriched?.minElevationM ?? bounds.min
          ),
        BOOK_TEXT_BUDGET.breedingSeason
      ),
      conservationNotes: fitCompleteSentences(
        species.conservationNotes,
        BOOK_TEXT_BUDGET.conservationNotes
      ),
      physical: enriched?.physical ?? {
        length: "24 to 42 cm",
        wingspan: "38 to 68 cm",
        weight: "140 to 480 g",
        plumage: `Distinctive ${species.family} field markings documented across Nepal's ${species.habitat.toLowerCase()}.`,
      },
      habitatSummary: fitCompleteSentences(
        `${species.habitat} across ${species.elevationRange}.`,
        BOOK_TEXT_BUDGET.habitatSummary
      ),
      dietBehaviour: fitCompleteSentences(
        enriched?.dietBehaviour ??
          "Forages selectively within its preferred elevation zone for insects, seeds, aquatic prey, or wild fruits.",
        BOOK_TEXT_BUDGET.dietBehaviour
      ),
      conservationStatus: species.conservationStatus,
      conservationStatusLabel: species.conservationStatusLabel,
      protectedInNepal: species.protectedInNepal,
      endemicToNepal: species.endemicToNepal,
      elevationRange: species.elevationRange,
      minElevationM: enriched?.minElevationM ?? bounds.min,
      maxElevationM: enriched?.maxElevationM ?? bounds.max,
      residency: enriched?.residency ?? "Resident",
      sites: resolveSites(species.keySites),
      callProfile: enriched?.callProfile ?? {
        description: "Clear territorial vocalisation recorded in breeding habitat",
        durationSec: 4.0,
        baseFreqHz: 1350 + (idx % 6) * 140,
        pattern: idx % 2 === 0 ? "melody" : "whistle",
      },
      composition: {
        leftHeroImage: species.image,
        leftSecondaryImage: enriched?.secondaryImage ?? PHOTO_POOL.himalayaRidge,
        leftDetailImage: enriched?.detailImage ?? species.image,
        panoramicImage:
          enriched?.panoramicImage ??
          (num % 4 === 0
            ? species.image
            : (enriched?.minElevationM ?? bounds.min) >= 1800
              ? PHOTO_POOL.himalayaRidge
              : PHOTO_POOL.teraiWetland),
        panoramicCaption: `${species.commonName} (${species.scientificName}) in ${species.keySites[0] ?? "Nepal"} habitat corridor`,
        habitatCaption: `${species.keySites[0] ?? "Nepal"} (${species.elevationRange})`,
        leftCutoutImage: enriched?.leftCutoutImage,
        leftBackCutoutImage: enriched?.leftBackCutoutImage,
        leftFlightBwCutoutImage: enriched?.leftFlightBwCutoutImage,
        leftHeroPosition: species.slug === "himalayan-monal" ? "64% 42%" : "center 35%",
        rightHeroImage: enriched?.rightHeroImage ?? fallbackRight,
        rightCutoutImage: enriched?.rightCutoutImage,
        rightHeroPosition: species.slug === "himalayan-monal" ? "64% 40%" : "center 30%",
        hasTransparentCutouts: enriched?.hasTransparentCutouts,
        layoutVariant: resolveLayoutVariant(num, enriched?.preferredLayout),
      },
      source: species.source,
    };
  });
}

function buildAdditionalEntries(startNumber: number): BirdBookEntry[] {
  return ADDITIONAL_79_SPECIES.map((seed, idx) => {
    const num = startNumber + idx;
    const elevRange = `${seed.minM.toLocaleString()} to ${seed.maxM.toLocaleString()} m`;
    return {
      number: num,
      catalogueCode: `NP-${String(num).padStart(3, "0")}`,
      leftPageNumber: num * 2,
      rightPageNumber: num * 2 + 1,
      slug: seed.slug,
      commonName: seed.commonName,
      nepaliName: seed.nepaliName,
      scientificName: seed.scientificName,
      order: seed.order,
      family: seed.family,
      displayWord: seed.displayWord,
      editorialIntro: fitCompleteSentences(
        `Inhabits Nepal's ${seed.habitat.toLowerCase()} between ${elevRange}. A distinctive representative of the ${seed.family} family, regularly recorded across ${seed.sites.slice(0, 2).join(" and ")}.`,
        BOOK_TEXT_BUDGET.editorialIntro
      ),
      detailedDescription: fitCompleteSentences(
        `Recognised in the field by its ${seed.plumage.toLowerCase()}. Documented across Nepal as a ${seed.residency.toLowerCase()}, it relies on intact ${seed.habitat.toLowerCase()} throughout ${seed.sites.join(", ")}.`,
        BOOK_TEXT_BUDGET.detailedDescription
      ),
      fieldMarks: fitCompleteSentences(
        `${seed.plumage}. Adults measure ${seed.length} with a ${seed.wingspan} wingspan.`,
        BOOK_TEXT_BUDGET.fieldMarks
      ),
      breedingSeason: fitCompleteSentences(
        buildBreedingSummary(seed.residency, seed.minM),
        BOOK_TEXT_BUDGET.breedingSeason
      ),
      conservationNotes: fitCompleteSentences(
        seed.status === "CR" || seed.status === "EN" || seed.status === "VU"
          ? `Listed as ${STATUS_LABEL_MAP[seed.status]} on the IUCN Red List. Active habitat monitoring by BCN focuses on key Nepal Important Bird Areas including ${seed.sites.slice(0, 2).join(" and ")}.`
          : `Maintains stable documented populations across Nepal's protected area network and Important Bird Areas including ${seed.sites.slice(0, 2).join(" and ")}.`,
        BOOK_TEXT_BUDGET.conservationNotes
      ),
      physical: {
        length: seed.length,
        wingspan: seed.wingspan,
        weight: seed.weight,
        plumage: seed.plumage,
      },
      habitatSummary: fitCompleteSentences(
        `${seed.habitat}, spanning elevations from ${elevRange}.`,
        BOOK_TEXT_BUDGET.habitatSummary
      ),
      dietBehaviour: fitCompleteSentences(
        `Forages primarily on ${seed.diet.charAt(0).toLowerCase()}${seed.diet.slice(1)} within its preferred ${seed.residency.toLowerCase()} range.`,
        BOOK_TEXT_BUDGET.dietBehaviour
      ),
      conservationStatus: seed.status,
      conservationStatusLabel: STATUS_LABEL_MAP[seed.status],
      protectedInNepal: false,
      elevationRange: elevRange,
      minElevationM: seed.minM,
      maxElevationM: seed.maxM,
      residency: seed.residency,
      sites: resolveSites(seed.sites),
      callProfile: {
        description: `Characteristic ${seed.family} ${seed.callPattern} documented in ${seed.sites[0]}`,
        durationSec: 4.0,
        baseFreqHz: seed.baseFreqHz,
        pattern: seed.callPattern,
      },
      composition: {
        leftHeroImage: PHOTO_POOL[seed.photoKey],
        leftSecondaryImage: seed.minM >= 1800 ? PHOTO_POOL.himalayaRidge : PHOTO_POOL.teraiWetland,
        leftDetailImage: PHOTO_POOL[seed.rightPhotoKey],
        panoramicImage:
          num % 4 === 0
            ? PHOTO_POOL[seed.photoKey]
            : seed.minM >= 1800
              ? PHOTO_POOL.himalayaRidge
              : PHOTO_POOL.teraiWetland,
        panoramicCaption: `${seed.commonName} (${seed.scientificName}) range across ${seed.sites[0]}`,
        habitatCaption: `${seed.sites[0]} (${elevRange})`,
        leftHeroPosition: "center 35%",
        rightHeroImage: PHOTO_POOL[seed.rightPhotoKey],
        rightHeroPosition: "center 30%",
        layoutVariant: resolveLayoutVariant(num),
      },
      source: "Official Checklist of Birds of Nepal (BCN 2025)",
    };
  });
}

export const BIRD_BOOK_SPECIES: BirdBookEntry[] = [
  ...buildFlagshipEntries(),
  ...buildAdditionalEntries(BIRD_SPECIES_PROFILES.length + 1),
];

export const TOTAL_BOOK_SPECIES = BIRD_BOOK_SPECIES.length; // 101 species
