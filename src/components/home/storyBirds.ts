/**
 * Natural horizon-level 3/4 bird flight & J-curve settling choreography for the
 * Homepage Connection section.
 * Draws fluid, arched-wing documentary silhouettes (no flat belly-up overhead views),
 * with varied perspective sizes, irregular timings, and depth-layered tree occlusion.
 */

export type BirdLayer = "sky" | "canopy" | "front";

type SpeciesKind =
  | "goose"
  | "vulture"
  | "eagle"
  | "kite"
  | "crane"
  | "hornbill"
  | "monal"
  | "owl"
  | "hoopoe"
  | "swallow";

type PerchedSpecies = "monal" | "hornbill" | "owl" | "hoopoe" | "kite";

interface Point {
  x: number;
  y: number;
}

interface StoryFlyer {
  layer: BirdLayer;
  species: SpeciesKind;
  start: number;
  end: number;
  p0: Point;
  p1: Point;
  p2: Point;
  p3: Point;
  /** Visual size in px at start -> end for natural perspective depth */
  sizeStart: number;
  sizeEnd: number;
  flapSpeed: number;
  glideRatio: number;
  phase: number;
  alpha: number;
}

interface StorySettler {
  layer: BirdLayer;
  species: PerchedSpecies;
  start: number;
  land: number;
  p0: Point;
  p1: Point;
  p2: Point;
  perch: Point;
  size: number;
  facing: 1 | -1;
  flapSpeed: number;
  phase: number;
  alpha: number;
}

// 1. High-altitude Bar-headed Goose V-flock (7 birds, staggered horizon flight)
const GOOSE_FLOCK: StoryFlyer[] = [
  { dx: 0, dy: 0, dt: 0, dur: 0.36, s: 15 },
  { dx: -0.03, dy: -0.017, dt: 0.011, dur: 0.37, s: 13.8 },
  { dx: -0.026, dy: 0.021, dt: 0.018, dur: 0.36, s: 13.5 },
  { dx: -0.058, dy: -0.032, dt: 0.024, dur: 0.38, s: 12.4 },
  { dx: -0.052, dy: 0.038, dt: 0.033, dur: 0.37, s: 12.2 },
  { dx: -0.086, dy: -0.045, dt: 0.041, dur: 0.39, s: 11.2 },
  { dx: -0.079, dy: 0.052, dt: 0.049, dur: 0.38, s: 11.0 },
].map((m, i) => ({
  layer: "sky" as const,
  species: "goose" as const,
  start: 0.06 + m.dt,
  end: 0.06 + m.dt + m.dur,
  p0: { x: -0.08 + m.dx, y: 0.31 + m.dy },
  p1: { x: 0.28 + m.dx, y: 0.18 + m.dy },
  p2: { x: 0.68 + m.dx, y: 0.14 + m.dy },
  p3: { x: 1.12 + m.dx, y: 0.08 + m.dy },
  sizeStart: m.s * 0.85,
  sizeEnd: m.s * 1.15,
  flapSpeed: 6.2 + (i % 3) * 0.45,
  glideRatio: 0.18,
  phase: i * 1.25,
  alpha: 0.84 - i * 0.025,
}));

// 2. Diverse natural horizon-flight birds with irregular timings & perspective depth
const FLYERS: StoryFlyer[] = [
  // Himalayan Vulture — high thermal glide right-to-left
  {
    layer: "sky",
    species: "vulture",
    start: 0.11,
    end: 0.47,
    p0: { x: 1.09, y: 0.23 },
    p1: { x: 0.72, y: 0.13 },
    p2: { x: 0.31, y: 0.18 },
    p3: { x: -0.1, y: 0.09 },
    sizeStart: 19,
    sizeEnd: 31,
    flapSpeed: 2.8,
    glideRatio: 0.78,
    phase: 0.3,
    alpha: 0.86,
  },
  // Golden Eagle — emerges from middle of mountain ridge, climbing up-right
  {
    layer: "sky",
    species: "eagle",
    start: 0.16,
    end: 0.53,
    p0: { x: 0.48, y: 0.38 },
    p1: { x: 0.58, y: 0.25 },
    p2: { x: 0.79, y: 0.14 },
    p3: { x: 1.09, y: 0.07 },
    sizeStart: 10,
    sizeEnd: 26,
    flapSpeed: 3.4,
    glideRatio: 0.7,
    phase: 1.8,
    alpha: 0.84,
  },
  // Black Kite — emerges from mountain pass, banking diagonally up-left
  {
    layer: "sky",
    species: "kite",
    start: 0.23,
    end: 0.58,
    p0: { x: 0.53, y: 0.39 },
    p1: { x: 0.39, y: 0.27 },
    p2: { x: 0.18, y: 0.19 },
    p3: { x: -0.09, y: 0.13 },
    sizeStart: 9.5,
    sizeEnd: 22,
    flapSpeed: 4.8,
    glideRatio: 0.58,
    phase: 2.9,
    alpha: 0.82,
  },
  // Demoiselle Crane #1 — high ridge glide
  {
    layer: "sky",
    species: "crane",
    start: 0.28,
    end: 0.65,
    p0: { x: 1.08, y: 0.28 },
    p1: { x: 0.68, y: 0.22 },
    p2: { x: 0.3, y: 0.25 },
    p3: { x: -0.08, y: 0.18 },
    sizeStart: 15,
    sizeEnd: 18,
    flapSpeed: 4.4,
    glideRatio: 0.24,
    phase: 0.9,
    alpha: 0.78,
  },
  // Demoiselle Crane #2 — staggered behind crane #1
  {
    layer: "sky",
    species: "crane",
    start: 0.32,
    end: 0.69,
    p0: { x: 1.1, y: 0.31 },
    p1: { x: 0.71, y: 0.25 },
    p2: { x: 0.33, y: 0.28 },
    p3: { x: -0.08, y: 0.21 },
    sizeStart: 13,
    sizeEnd: 16,
    flapSpeed: 4.6,
    glideRatio: 0.24,
    phase: 2.4,
    alpha: 0.74,
  },
  // Eagle #2 — emerges from central ridge, climbing steeply up-left
  {
    layer: "sky",
    species: "eagle",
    start: 0.35,
    end: 0.68,
    p0: { x: 0.49, y: 0.39 },
    p1: { x: 0.42, y: 0.27 },
    p2: { x: 0.28, y: 0.16 },
    p3: { x: 0.08, y: -0.06 },
    sizeStart: 10.5,
    sizeEnd: 23,
    flapSpeed: 3.6,
    glideRatio: 0.66,
    phase: 4.1,
    alpha: 0.8,
  },
  // Great Hornbill — sweeping through the mid-canopy
  {
    layer: "canopy",
    species: "hornbill",
    start: 0.43,
    end: 0.76,
    p0: { x: -0.1, y: 0.52 },
    p1: { x: 0.26, y: 0.58 },
    p2: { x: 0.66, y: 0.48 },
    p3: { x: 1.1, y: 0.53 },
    sizeStart: 20,
    sizeEnd: 27,
    flapSpeed: 5.0,
    glideRatio: 0.24,
    phase: 0.6,
    alpha: 0.9,
  },
  // Swallow #1 — skimming above the upper forest canopy
  {
    layer: "canopy",
    species: "swallow",
    start: 0.49,
    end: 0.81,
    p0: { x: 1.08, y: 0.44 },
    p1: { x: 0.7, y: 0.5 },
    p2: { x: 0.32, y: 0.43 },
    p3: { x: -0.08, y: 0.49 },
    sizeStart: 16,
    sizeEnd: 12,
    flapSpeed: 10.6,
    glideRatio: 0.16,
    phase: 3.3,
    alpha: 0.86,
  },
  // Himalayan Monal — diving deep into the center forest valley
  {
    layer: "canopy",
    species: "monal",
    start: 0.54,
    end: 0.84,
    p0: { x: 1.06, y: 0.42 },
    p1: { x: 0.74, y: 0.51 },
    p2: { x: 0.56, y: 0.6 },
    p3: { x: 0.47, y: 0.68 },
    sizeStart: 20,
    sizeEnd: 8.5,
    flapSpeed: 8.2,
    glideRatio: 0.18,
    phase: 2.2,
    alpha: 0.88,
  },
  // Eurasian Hoopoe — gliding through the middle forest
  {
    layer: "canopy",
    species: "hoopoe",
    start: 0.57,
    end: 0.87,
    p0: { x: -0.08, y: 0.54 },
    p1: { x: 0.3, y: 0.6 },
    p2: { x: 0.68, y: 0.51 },
    p3: { x: 1.08, y: 0.56 },
    sizeStart: 17,
    sizeEnd: 14,
    flapSpeed: 9.2,
    glideRatio: 0.18,
    phase: 1.5,
    alpha: 0.86,
  },
  // Himalayan Owl — gliding closer across the lower canopy (balanced foreground size)
  {
    layer: "front",
    species: "owl",
    start: 0.61,
    end: 0.86,
    p0: { x: -0.12, y: 0.6 },
    p1: { x: 0.24, y: 0.5 },
    p2: { x: 0.66, y: 0.41 },
    p3: { x: 1.12, y: 0.33 },
    sizeStart: 22,
    sizeEnd: 30,
    flapSpeed: 4.4,
    glideRatio: 0.34,
    phase: 3.1,
    alpha: 0.88,
  },
  // Monal #2 — diving into the left-valley forest
  {
    layer: "canopy",
    species: "monal",
    start: 0.66,
    end: 0.91,
    p0: { x: -0.06, y: 0.46 },
    p1: { x: 0.2, y: 0.54 },
    p2: { x: 0.36, y: 0.62 },
    p3: { x: 0.45, y: 0.69 },
    sizeStart: 18,
    sizeEnd: 8,
    flapSpeed: 8.5,
    glideRatio: 0.18,
    phase: 0.8,
    alpha: 0.86,
  },
  // Vulture #2 — late distant ridge pass
  {
    layer: "sky",
    species: "vulture",
    start: 0.69,
    end: 0.93,
    p0: { x: -0.08, y: 0.22 },
    p1: { x: 0.32, y: 0.16 },
    p2: { x: 0.72, y: 0.2 },
    p3: { x: 1.1, y: 0.14 },
    sizeStart: 16,
    sizeEnd: 23,
    flapSpeed: 2.9,
    glideRatio: 0.76,
    phase: 1.9,
    alpha: 0.8,
  },
];

// 3. Natural J-curve upward-swoop settlers (8 birds across left, center & right branches)
const SETTLERS: StorySettler[] = [
  {
    layer: "sky",
    species: "hoopoe",
    start: 0.52,
    land: 0.715,
    p0: { x: -0.06, y: 0.46 },
    p1: { x: 0.1, y: 0.56 },
    p2: { x: 0.21, y: 0.555 },
    perch: { x: 0.255, y: 0.53 },
    size: 10.5,
    facing: 1,
    flapSpeed: 9.4,
    phase: 0.5,
    alpha: 0.82,
  },
  {
    layer: "sky",
    species: "owl",
    start: 0.58,
    land: 0.73,
    p0: { x: 1.06, y: 0.48 },
    p1: { x: 0.76, y: 0.57 },
    p2: { x: 0.58, y: 0.56 },
    perch: { x: 0.515, y: 0.53 },
    size: 11.5,
    facing: -1,
    flapSpeed: 5.0,
    phase: 1.7,
    alpha: 0.84,
  },
  {
    layer: "sky",
    species: "kite",
    start: 0.55,
    land: 0.745,
    p0: { x: 1.06, y: 0.45 },
    p1: { x: 0.92, y: 0.56 },
    p2: { x: 0.8, y: 0.555 },
    perch: { x: 0.755, y: 0.53 },
    size: 11.0,
    facing: -1,
    flapSpeed: 6.2,
    phase: 2.8,
    alpha: 0.82,
  },
  {
    layer: "canopy",
    species: "monal",
    start: 0.56,
    land: 0.755,
    p0: { x: -0.06, y: 0.45 },
    p1: { x: 0.06, y: 0.56 },
    p2: { x: 0.13, y: 0.55 },
    perch: { x: 0.17, y: 0.515 },
    size: 15.0,
    facing: 1,
    flapSpeed: 8.6,
    phase: 0.9,
    alpha: 0.9,
  },
  {
    layer: "canopy",
    species: "hoopoe",
    start: 0.62,
    land: 0.775,
    p0: { x: -0.06, y: 0.47 },
    p1: { x: 0.18, y: 0.57 },
    p2: { x: 0.33, y: 0.555 },
    perch: { x: 0.385, y: 0.525 },
    size: 13.5,
    facing: 1,
    flapSpeed: 9.6,
    phase: 2.1,
    alpha: 0.88,
  },
  {
    layer: "canopy",
    species: "hornbill",
    start: 0.6,
    land: 0.79,
    p0: { x: 1.06, y: 0.46 },
    p1: { x: 0.84, y: 0.56 },
    p2: { x: 0.68, y: 0.545 },
    perch: { x: 0.62, y: 0.515 },
    size: 16.0,
    facing: -1,
    flapSpeed: 5.2,
    phase: 1.3,
    alpha: 0.9,
  },
  {
    layer: "canopy",
    species: "owl",
    start: 0.65,
    land: 0.81,
    p0: { x: 1.06, y: 0.46 },
    p1: { x: 0.94, y: 0.56 },
    p2: { x: 0.87, y: 0.55 },
    perch: { x: 0.83, y: 0.515 },
    size: 15.0,
    facing: -1,
    flapSpeed: 4.8,
    phase: 3.2,
    alpha: 0.9,
  },
  {
    layer: "canopy",
    species: "kite",
    start: 0.67,
    land: 0.825,
    p0: { x: -0.06, y: 0.48 },
    p1: { x: 0.1, y: 0.57 },
    p2: { x: 0.18, y: 0.56 },
    perch: { x: 0.225, y: 0.54 },
    size: 13.5,
    facing: 1,
    flapSpeed: 6.4,
    phase: 0.4,
    alpha: 0.88,
  },
];

const ALL_FLYERS: StoryFlyer[] = [...GOOSE_FLOCK, ...FLYERS];

function cubicPoint(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t;
  const uu = u * u;
  const tt = t * t;
  return {
    x: uu * u * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + tt * t * p3.x,
    y: uu * u * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + tt * t * p3.y,
  };
}

function cubicTangent(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t;
  return {
    x:
      3 * u * u * (p1.x - p0.x) +
      6 * u * t * (p2.x - p1.x) +
      3 * t * t * (p3.x - p2.x),
    y:
      3 * u * u * (p1.y - p0.y) +
      6 * u * t * (p2.y - p1.y) +
      3 * t * t * (p3.y - p2.y),
  };
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Draws a natural 3/4 horizon-level flying bird silhouette with arched, organic wings
 * (gliding dihedral + smooth wrist-flexed wingbeat — never flat belly-up).
 */
function drawHorizonBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  heading: number,
  timeSec: number,
  flapSpeed: number,
  glideRatio: number,
  phase: number,
  species: SpeciesKind,
  alpha: number,
) {
  const flipX = Math.cos(heading) < 0;
  const pitch = flipX
    ? Math.atan2(Math.sin(heading), -Math.cos(heading))
    : heading;

  const rawPhase = timeSec * flapSpeed + phase;
  // Natural soaring glide pauses for raptors, steady fluid beats for geese/woodland birds
  const glideMod =
    glideRatio > 0
      ? 1 - glideRatio * Math.max(0, Math.sin(rawPhase * 0.3))
      : 1;
  // Slight upward dihedral bias when gliding
  const beat = Math.sin(rawPhase) * glideMod + (1 - glideMod) * 0.22;
  const farBeat = Math.sin(rawPhase + 0.42) * glideMod + (1 - glideMod) * 0.25;
  const bodyBob = -beat * size * 0.08;

  ctx.save();
  ctx.translate(x, y + bodyBob);
  if (flipX) ctx.scale(-1, 1);
  ctx.rotate(pitch * 0.36);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#0b131e";

  const isRaptor = species === "vulture" || species === "eagle" || species === "owl";
  const isLongNeck = species === "goose" || species === "crane";
  const span = isRaptor ? size * 1.48 : species === "swallow" || species === "kite" ? size * 1.32 : size * 1.15;
  const bodyLen = size * 0.68;
  const bodyH = isRaptor ? size * 0.19 : size * 0.15;

  // Arched wrist-flexed far wing (foreshortened behind the body for 3/4 depth)
  const farWristX = -span * 0.06;
  const farWristY = -farBeat * span * 0.34 - span * 0.06;
  const farTipX = -span * 0.44;
  const farTipY = -farBeat * span * 0.52 + (farBeat > 0 ? span * 0.04 : -span * 0.04);

  ctx.beginPath();
  ctx.moveTo(bodyLen * 0.14, -bodyH * 0.22);
  ctx.quadraticCurveTo(farWristX, farWristY, farTipX, farTipY);
  ctx.quadraticCurveTo(farWristX - span * 0.16, farWristY * 0.55 + bodyH * 0.2, -bodyLen * 0.24, 0);
  ctx.closePath();
  ctx.fill();

  // Streamlined body, head, beak & species tail
  ctx.beginPath();
  if (isLongNeck) {
    const neckX = bodyLen * (species === "crane" ? 1.24 : 1.06);
    ctx.moveTo(neckX, -bodyH * 0.28);
    ctx.quadraticCurveTo(bodyLen * 0.72, -bodyH * 0.52, bodyLen * 0.38, -bodyH * 0.8);
  } else if (species === "hornbill") {
    ctx.moveTo(bodyLen * 1.18, -bodyH * 0.04);
    ctx.quadraticCurveTo(bodyLen * 0.82, -bodyH * 1.35, bodyLen * 0.42, -bodyH * 0.88);
  } else {
    ctx.moveTo(bodyLen * 0.66, -bodyH * 0.16);
    ctx.quadraticCurveTo(bodyLen * 0.32, -bodyH * 0.96, 0, -bodyH * 0.78);
  }

  ctx.lineTo(-bodyLen * 0.62, -bodyH * 0.32);

  if (species === "swallow" || species === "kite") {
    ctx.lineTo(-bodyLen * 1.2, -bodyH * 0.58);
    ctx.lineTo(-bodyLen * 0.88, bodyH * 0.1);
    ctx.lineTo(-bodyLen * 1.16, bodyH * 0.72);
    ctx.lineTo(-bodyLen * 0.52, bodyH * 0.52);
  } else if (species === "hornbill") {
    ctx.lineTo(-bodyLen * 1.4, -bodyH * 0.22);
    ctx.lineTo(-bodyLen * 1.4, bodyH * 0.52);
    ctx.lineTo(-bodyLen * 0.52, bodyH * 0.56);
  } else if (species === "crane") {
    ctx.lineTo(-bodyLen * 1.34, bodyH * 0.14);
    ctx.lineTo(-bodyLen * 1.34, bodyH * 0.42);
    ctx.lineTo(-bodyLen * 0.52, bodyH * 0.52);
  } else if (species === "monal" || species === "eagle") {
    ctx.lineTo(-bodyLen * 1.06, -bodyH * 0.54);
    ctx.quadraticCurveTo(-bodyLen * 1.14, bodyH * 0.14, -bodyLen * 1.02, bodyH * 0.78);
    ctx.lineTo(-bodyLen * 0.48, bodyH * 0.56);
  } else {
    ctx.lineTo(-bodyLen * 0.92, bodyH * 0.38);
    ctx.lineTo(-bodyLen * 0.52, bodyH * 0.58);
  }

  ctx.quadraticCurveTo(bodyLen * 0.14, bodyH * 1.05, bodyLen * 0.66, -bodyH * 0.16);
  ctx.closePath();
  ctx.fill();

  // Arched wrist-flexed near wing (sweeping gracefully with natural primary feather curve)
  const nearWristX = -span * 0.02;
  const nearWristY = -beat * span * 0.46;
  const nearTipX = -span * 0.56;
  const nearTipY = -beat * span * 0.66 + (beat > 0 ? span * 0.08 : -span * 0.05);

  ctx.beginPath();
  ctx.moveTo(bodyLen * 0.2, 0);
  ctx.bezierCurveTo(
    bodyLen * 0.14,
    nearWristY * 0.6,
    nearWristX,
    nearWristY * 1.05,
    nearTipX,
    nearTipY,
  );
  ctx.bezierCurveTo(
    nearTipX + span * 0.08,
    nearTipY * 0.62 + bodyH * 0.5,
    nearWristX - span * 0.22,
    nearWristY * 0.45 + bodyH * 0.45,
    -bodyLen * 0.24,
    bodyH * 0.38,
  );
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a naturally sculpted anatomical perched bird with gripping legs and wing-tuck settle.
 */
function drawNaturalPerchedBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  species: PerchedSpecies,
  facing: 1 | -1,
  timeSec: number,
  phase: number,
  alpha: number,
  settleT: number,
) {
  const lookCycle = Math.sin(timeSec * 0.7 + phase * 2.1);
  const headTilt = lookCycle > 0.72 ? (lookCycle - 0.72) * 0.45 : 0;
  const landingBob = (1 - settleT) * Math.sin(settleT * Math.PI * 2.2) * 0.18;
  const breathe = Math.sin(timeSec * 1.7 + phase) * 0.5;
  const s = size * 0.58;

  ctx.save();
  ctx.translate(x, y + breathe * 0.3);
  ctx.scale(facing, 1);
  ctx.rotate(landingBob);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#0b131e";

  // 1. Slender legs gripping the branch
  ctx.strokeStyle = "#0b131e";
  ctx.lineWidth = Math.max(1, s * 0.08);
  ctx.beginPath();
  ctx.moveTo(-s * 0.08, s * 0.35);
  ctx.lineTo(-s * 0.02, s * 0.72);
  ctx.moveTo(s * 0.14, s * 0.35);
  ctx.lineTo(s * 0.18, s * 0.72);
  ctx.stroke();

  // 2. Sculpted organic body + tail silhouette
  ctx.beginPath();
  if (species === "owl") {
    ctx.moveTo(s * 0.12, -s * 0.78);
    ctx.bezierCurveTo(s * 0.55, -s * 0.5, s * 0.52, s * 0.2, s * 0.18, s * 0.5);
    ctx.lineTo(-s * 0.35, s * 1.05);
    ctx.lineTo(-s * 0.58, s * 0.92);
    ctx.bezierCurveTo(-s * 0.55, s * 0.1, -s * 0.48, -s * 0.58, s * 0.12, -s * 0.78);
  } else {
    const tailLen = species === "hornbill" ? 2.05 : species === "monal" ? 1.55 : 1.45;
    ctx.moveTo(s * 0.42, -s * 0.68);
    ctx.bezierCurveTo(s * 0.18, -s * 0.52, -s * 0.28, -s * 0.25, -s * 0.58, s * 0.18);
    ctx.lineTo(-s * tailLen, s * 0.98);
    ctx.lineTo(-s * (tailLen - 0.28), s * 1.16);
    ctx.lineTo(-s * 0.24, s * 0.48);
    ctx.bezierCurveTo(s * 0.22, s * 0.58, s * 0.62, s * 0.22, s * 0.58, -s * 0.32);
    ctx.quadraticCurveTo(s * 0.56, -s * 0.58, s * 0.42, -s * 0.68);
  }
  ctx.closePath();
  ctx.fill();

  if (settleT < 0.85) {
    const tuck = 1 - settleT / 0.85;
    ctx.beginPath();
    ctx.moveTo(s * 0.05, -s * 0.22);
    ctx.quadraticCurveTo(
      -s * (0.45 + tuck * 0.55),
      -s * (0.35 + tuck * 0.85),
      -s * (0.8 + tuck * 0.5),
      s * (0.15 - tuck * 0.35),
    );
    ctx.quadraticCurveTo(-s * 0.3, s * 0.22, s * 0.05, -s * 0.22);
    ctx.closePath();
    ctx.fill();
  }

  // 3. Head, crest & beak
  ctx.save();
  const hx = species === "owl" ? s * 0.06 : s * 0.44;
  const hy = species === "owl" ? -s * 0.72 : -s * 0.62;
  ctx.translate(hx, hy);
  ctx.rotate(-headTilt);

  ctx.beginPath();
  ctx.arc(0, 0, s * (species === "owl" ? 0.32 : 0.25), 0, Math.PI * 2);
  ctx.fill();

  if (species === "hornbill") {
    ctx.beginPath();
    ctx.moveTo(s * 0.14, -s * 0.22);
    ctx.quadraticCurveTo(s * 0.78, -s * 0.34, s * 1.02, s * 0.12);
    ctx.quadraticCurveTo(s * 0.58, s * 0.16, s * 0.15, s * 0.14);
    ctx.closePath();
    ctx.fill();
  } else if (species === "hoopoe") {
    ctx.beginPath();
    ctx.moveTo(-s * 0.05, -s * 0.2);
    ctx.lineTo(-s * 0.32, -s * 0.52);
    ctx.lineTo(-s * 0.1, -s * 0.32);
    ctx.lineTo(-s * 0.2, -s * 0.56);
    ctx.lineTo(s * 0.06, -s * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.2, -s * 0.04);
    ctx.quadraticCurveTo(s * 0.58, -s * 0.02, s * 0.82, s * 0.12);
    ctx.lineTo(s * 0.18, s * 0.1);
    ctx.closePath();
    ctx.fill();
  } else if (species === "monal") {
    ctx.beginPath();
    ctx.moveTo(-s * 0.06, -s * 0.22);
    ctx.lineTo(-s * 0.22, -s * 0.54);
    ctx.lineTo(s * 0.04, -s * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.2, -s * 0.06);
    ctx.lineTo(s * 0.52, s * 0.04);
    ctx.lineTo(s * 0.18, s * 0.12);
    ctx.closePath();
    ctx.fill();
  } else if (species === "owl") {
    ctx.beginPath();
    ctx.moveTo(-s * 0.2, -s * 0.22);
    ctx.lineTo(-s * 0.32, -s * 0.46);
    ctx.lineTo(-s * 0.06, -s * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.24, -s * 0.04);
    ctx.lineTo(s * 0.42, s * 0.08);
    ctx.lineTo(s * 0.22, s * 0.12);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(s * 0.2, -s * 0.06);
    ctx.lineTo(s * 0.48, s * 0.06);
    ctx.lineTo(s * 0.18, s * 0.12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

const FLYERS_BY_LAYER: Record<BirdLayer, readonly StoryFlyer[]> = {
  sky: ALL_FLYERS.filter((b) => b.layer === "sky"),
  canopy: ALL_FLYERS.filter((b) => b.layer === "canopy"),
  front: ALL_FLYERS.filter((b) => b.layer === "front"),
};

const SETTLERS_BY_LAYER: Record<BirdLayer, readonly StorySettler[]> = {
  sky: SETTLERS.filter((b) => b.layer === "sky"),
  canopy: SETTLERS.filter((b) => b.layer === "canopy"),
  front: SETTLERS.filter((b) => b.layer === "front"),
};

const canvasCtxCache = new WeakMap<HTMLCanvasElement, CanvasRenderingContext2D>();
const canvasDirtyState = new WeakMap<HTMLCanvasElement, boolean>();
const canvasDensityCache = new WeakMap<HTMLCanvasElement, number>();

function getBirdDensity(compact = false): number {
  return Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
}

export function resizeBirdCanvas(canvas: HTMLCanvasElement, compact = false) {
  const density = getBirdDensity(compact);
  const nextW = Math.round(window.innerWidth * density);
  const nextH = Math.round(window.innerHeight * density);
  canvasDensityCache.set(canvas, density);
  if (canvas.width === nextW && canvas.height === nextH) return;
  canvas.width = nextW;
  canvas.height = nextH;
  canvasDirtyState.set(canvas, false);
}

/**
 * Renders birds belonging to a specific depth layer ("sky", "canopy", or "front").
 */
export function renderStoryBirdsLayer(
  canvas: HTMLCanvasElement,
  layer: BirdLayer,
  progress: number,
  timeSec: number,
) {
  let ctx = canvasCtxCache.get(canvas);
  if (!ctx) {
    const acquired = canvas.getContext("2d");
    if (!acquired) return;
    canvasCtxCache.set(canvas, acquired);
    ctx = acquired;
  }

  const darknessFade =
    progress > 0.88 ? Math.max(0, 1 - (progress - 0.88) / 0.1) : 1;

  const flyers = FLYERS_BY_LAYER[layer];
  const settlers = SETTLERS_BY_LAYER[layer];

  let hasActive = false;
  if (darknessFade > 0.01) {
    for (let i = 0; i < flyers.length; i++) {
      if (progress >= flyers[i].start && progress <= flyers[i].end) {
        hasActive = true;
        break;
      }
    }
    if (!hasActive) {
      for (let i = 0; i < settlers.length; i++) {
        if (progress >= settlers[i].start) {
          hasActive = true;
          break;
        }
      }
    }
  }

  if (!hasActive) {
    if (canvasDirtyState.get(canvas)) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvasDirtyState.set(canvas, false);
    }
    return;
  }

  const density = canvasDensityCache.get(canvas) ?? getBirdDensity();
  const w = canvas.width / density;
  const h = canvas.height / density;

  ctx.save();
  ctx.setTransform(density, 0, 0, density, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const viewportScale = Math.max(0.76, Math.min(1.18, w / 1280));

  for (let i = 0; i < flyers.length; i++) {
    const b = flyers[i];
    if (progress < b.start || progress > b.end) continue;

    const t = (progress - b.start) / (b.end - b.start);
    const pos = cubicPoint(b.p0, b.p1, b.p2, b.p3, t);
    const tan = cubicTangent(b.p0, b.p1, b.p2, b.p3, t);
    const heading = Math.atan2(tan.y * h, tan.x * w);
    const size = (b.sizeStart + (b.sizeEnd - b.sizeStart) * t) * viewportScale;
    const edgeFade = Math.min(1, t / 0.1, (1 - t) / 0.1);

    drawHorizonBird(
      ctx,
      pos.x * w,
      pos.y * h,
      size,
      heading,
      timeSec,
      b.flapSpeed,
      b.glideRatio,
      b.phase,
      b.species,
      b.alpha * edgeFade * darknessFade,
    );
  }

  for (let i = 0; i < settlers.length; i++) {
    const b = settlers[i];
    if (progress < b.start) continue;

    if (progress >= b.land) {
      const settleT = Math.min(1, (progress - b.land) / 0.03);
      drawNaturalPerchedBird(
        ctx,
        b.perch.x * w,
        b.perch.y * h,
        b.size * viewportScale,
        b.species,
        b.facing,
        timeSec,
        b.phase,
        b.alpha * darknessFade,
        settleT,
      );
      continue;
    }

    const linearT = (progress - b.start) / (b.land - b.start);
    const easedT = easeOutCubic(linearT);
    const pos = cubicPoint(b.p0, b.p1, b.p2, b.perch, easedT);
    const tan = cubicTangent(b.p0, b.p1, b.p2, b.perch, Math.min(0.99, easedT));
    const heading = Math.atan2(tan.y * h, tan.x * w);
    const enterFade = Math.min(1, linearT / 0.1);
    const brakeSpeed = linearT > 0.75 ? b.flapSpeed * 1.35 : b.flapSpeed;

    drawHorizonBird(
      ctx,
      pos.x * w,
      pos.y * h,
      b.size * viewportScale,
      heading,
      timeSec,
      brakeSpeed,
      0.12,
      b.phase,
      b.species,
      b.alpha * enterFade * darknessFade,
    );
  }

  ctx.restore();
  canvasDirtyState.set(canvas, true);
}
