export type BirdSpeciesId =
  | "vulture"
  | "owl"
  | "swan"
  | "pelican"
  | "eagle"
  | "goose"
  | "hornbill"
  | "monal"
  | "kite"
  | "hoopoe"
  | "crane";

export type CameraPOV = "side" | "bottom" | "top" | "diagonal";

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface BirdFlight {
  id: string;
  species: BirdSpeciesId;
  pov: CameraPOV;
  p0: Vec3;
  p1: Vec3;
  p2: Vec3;
  p3: Vec3;
  delay: number;
  duration: number;
  wingPhaseOffset: number;
  bankStart: number;
  bankEnd: number;
  flipX?: boolean; // For side-POV birds flying right-to-left
}

interface SpeciesProfile {
  size: number;
  wingspan: number;
  wingChord: number;
  bodyLength: number;
  bodyWidth: number;
  neckLength: number;
  beakLength: number;
  tailLength: number;
  tailWidth: number;
  tailStyle: "wedge" | "fan" | "fork" | "paddle" | "rounded" | "legs";
  wingTipStyle: "slotted" | "pointed" | "rounded" | "scythe";
  headStyle: "raptor" | "owl" | "swan" | "pelican" | "hornbill" | "crest" | "hoopoe" | "crane";
  flapSpeed: number;
  flapAmp: number;
  glideBias: number;
  bodyBob: number;
}

const SPECIES_PROFILES: Record<BirdSpeciesId, SpeciesProfile> = {
  vulture: {
    size: 1.95,
    wingspan: 146,
    wingChord: 38,
    bodyLength: 48,
    bodyWidth: 16,
    neckLength: 10,
    beakLength: 10,
    tailLength: 26,
    tailWidth: 20,
    tailStyle: "wedge",
    wingTipStyle: "slotted",
    headStyle: "raptor",
    flapSpeed: 3.0,
    flapAmp: 20,
    glideBias: 0.6,
    bodyBob: 2,
  },
  pelican: {
    size: 1.85,
    wingspan: 144,
    wingChord: 34,
    bodyLength: 50,
    bodyWidth: 16,
    neckLength: 22,
    beakLength: 28,
    tailLength: 18,
    tailWidth: 16,
    tailStyle: "rounded",
    wingTipStyle: "slotted",
    headStyle: "pelican",
    flapSpeed: 4.5,
    flapAmp: 34,
    glideBias: 0.25,
    bodyBob: 4,
  },
  swan: {
    size: 1.75,
    wingspan: 136,
    wingChord: 29,
    bodyLength: 48,
    bodyWidth: 16,
    neckLength: 44,
    beakLength: 13,
    tailLength: 16,
    tailWidth: 12,
    tailStyle: "wedge",
    wingTipStyle: "pointed",
    headStyle: "swan",
    flapSpeed: 5.2,
    flapAmp: 40,
    glideBias: 0.1,
    bodyBob: 4.5,
  },
  eagle: {
    size: 1.7,
    wingspan: 134,
    wingChord: 33,
    bodyLength: 46,
    bodyWidth: 15,
    neckLength: 12,
    beakLength: 11,
    tailLength: 32,
    tailWidth: 26,
    tailStyle: "fan",
    wingTipStyle: "slotted",
    headStyle: "raptor",
    flapSpeed: 4.4,
    flapAmp: 32,
    glideBias: 0.4,
    bodyBob: 3.5,
  },
  owl: {
    size: 1.55,
    wingspan: 124,
    wingChord: 36,
    bodyLength: 44,
    bodyWidth: 18,
    neckLength: 4,
    beakLength: 5,
    tailLength: 24,
    tailWidth: 22,
    tailStyle: "rounded",
    wingTipStyle: "rounded",
    headStyle: "owl",
    flapSpeed: 4.8,
    flapAmp: 36,
    glideBias: 0.2,
    bodyBob: 4.5,
  },
  hornbill: {
    size: 1.45,
    wingspan: 118,
    wingChord: 34,
    bodyLength: 44,
    bodyWidth: 15,
    neckLength: 16,
    beakLength: 32,
    tailLength: 48,
    tailWidth: 16,
    tailStyle: "paddle",
    wingTipStyle: "slotted",
    headStyle: "hornbill",
    flapSpeed: 5.4,
    flapAmp: 40,
    glideBias: 0.15,
    bodyBob: 5,
  },
  crane: {
    size: 1.45,
    wingspan: 122,
    wingChord: 28,
    bodyLength: 42,
    bodyWidth: 12,
    neckLength: 42,
    beakLength: 18,
    tailLength: 42,
    tailWidth: 10,
    tailStyle: "legs",
    wingTipStyle: "slotted",
    headStyle: "crane",
    flapSpeed: 4.6,
    flapAmp: 42,
    glideBias: 0.1,
    bodyBob: 5.5,
  },
  goose: {
    size: 1.05,
    wingspan: 104,
    wingChord: 23,
    bodyLength: 38,
    bodyWidth: 12,
    neckLength: 28,
    beakLength: 10,
    tailLength: 15,
    tailWidth: 12,
    tailStyle: "wedge",
    wingTipStyle: "pointed",
    headStyle: "swan",
    flapSpeed: 7.4,
    flapAmp: 38,
    glideBias: 0.05,
    bodyBob: 4,
  },
  monal: {
    size: 1.15,
    wingspan: 96,
    wingChord: 30,
    bodyLength: 42,
    bodyWidth: 16,
    neckLength: 10,
    beakLength: 10,
    tailLength: 30,
    tailWidth: 24,
    tailStyle: "fan",
    wingTipStyle: "rounded",
    headStyle: "crest",
    flapSpeed: 8.8,
    flapAmp: 36,
    glideBias: 0.15,
    bodyBob: 4,
  },
  kite: {
    size: 1.05,
    wingspan: 112,
    wingChord: 24,
    bodyLength: 38,
    bodyWidth: 11,
    neckLength: 10,
    beakLength: 9,
    tailLength: 34,
    tailWidth: 18,
    tailStyle: "fork",
    wingTipStyle: "scythe",
    headStyle: "raptor",
    flapSpeed: 5.4,
    flapAmp: 30,
    glideBias: 0.45,
    bodyBob: 3,
  },
  hoopoe: {
    size: 0.78,
    wingspan: 84,
    wingChord: 26,
    bodyLength: 32,
    bodyWidth: 11,
    neckLength: 9,
    beakLength: 24,
    tailLength: 24,
    tailWidth: 14,
    tailStyle: "rounded",
    wingTipStyle: "rounded",
    headStyle: "hoopoe",
    flapSpeed: 9.6,
    flapAmp: 36,
    glideBias: 0.1,
    bodyBob: 8,
  },
};

// 16 flying birds (10 distinct species + 7-bird Bar-headed Goose V-flock; + 1 Hovering Hummingbird = 17 birds total!)
// Multi-POV choreography:
// - Early wave (0.0s - 2.3s): Rich mix of Bottom-POV, Side-POV, Top-POV, Diagonal-POV & 7-bird V-flock.
// - Hummingbird active window (1.95s - 4.35s): Only 3 clean passing birds sweep past the periphery so the
//   Hummingbird's zip-stop-hover dance stays clearly visible and unobstructed!
export const BIRD_FLIGHTS: readonly BirdFlight[] = [
  // 1. VULTURE (BOTTOM POV — watching from ground as massive vulture soars overhead OUT of screen)
  {
    id: "vulture",
    species: "vulture",
    pov: "bottom",
    p0: { x: -240, y: 180, z: 1850 },
    p1: { x: -40, y: 40, z: 1050 },
    p2: { x: 220, y: -140, z: 420 },
    p3: { x: 540, y: -420, z: 65 },
    delay: 0.0,
    duration: 1.45,
    wingPhaseOffset: 0.2,
    bankStart: -0.18,
    bankEnd: 0.22,
  },

  // 2. GREAT HORNBILL (SIDE POV — classic side-profile flight left-to-right across upper third)
  {
    id: "hornbill",
    species: "hornbill",
    pov: "side",
    p0: { x: -720, y: -240, z: 540 },
    p1: { x: -220, y: -190, z: 520 },
    p2: { x: 280, y: -150, z: 560 },
    p3: { x: 820, y: -120, z: 620 },
    delay: 0.08,
    duration: 1.3,
    wingPhaseOffset: 0.5,
    bankStart: 0,
    bankEnd: 0,
  },

  // 3–9. 7-BIRD BAR-HEADED GOOSE FLOCK (TOP POV — watching from above as 7 geese fly INTO the upper-left horizon)
  ...[
    { idx: 1, dx: 0, dy: 0, dz: 0, dt: 0.0 },
    { idx: 2, dx: -110, dy: 42, dz: 85, dt: 0.03 },
    { idx: 3, dx: 110, dy: 46, dz: 95, dt: 0.04 },
    { idx: 4, dx: -220, dy: 86, dz: 175, dt: 0.07 },
    { idx: 5, dx: 220, dy: 92, dz: 185, dt: 0.08 },
    { idx: 6, dx: -330, dy: 130, dz: 265, dt: 0.11 },
    { idx: 7, dx: 330, dy: 136, dz: 280, dt: 0.12 },
  ].map<BirdFlight>((m) => ({
    id: `flock-goose-${m.idx}`,
    species: "goose",
    pov: "top",
    p0: { x: 260 + m.dx * 0.55, y: 440 + m.dy * 0.55, z: 180 + m.dz * 0.35 },
    p1: { x: 80 + m.dx * 0.8, y: 120 + m.dy * 0.8, z: 640 + m.dz * 0.7 },
    p2: { x: -180 + m.dx, y: -140 + m.dy, z: 1420 + m.dz },
    p3: { x: -480 + m.dx * 1.1, y: -340 + m.dy * 1.1, z: 2450 + m.dz },
    delay: 0.2 + m.dt,
    duration: 1.35,
    wingPhaseOffset: m.idx * 0.85,
    bankStart: -0.08,
    bankEnd: -0.18,
  })),

  // 10. DEMOISELLE CRANE (SIDE POV — graceful side-view right-to-left across lower sky)
  {
    id: "crane",
    species: "crane",
    pov: "side",
    flipX: true,
    p0: { x: 860, y: 240, z: 620 },
    p1: { x: 280, y: 180, z: 540 },
    p2: { x: -280, y: 140, z: 580 },
    p3: { x: -880, y: 190, z: 660 },
    delay: 0.36,
    duration: 1.35,
    wingPhaseOffset: 1.4,
    bankStart: 0,
    bankEnd: 0,
  },

  // 11. DALMATIAN PELICAN (DIAGONAL POV — sweeping diagonally from top-right INTO lower-left depth)
  {
    id: "pelican",
    species: "pelican",
    pov: "diagonal",
    p0: { x: 460, y: -340, z: 160 },
    p1: { x: 160, y: -80, z: 660 },
    p2: { x: -180, y: 120, z: 1480 },
    p3: { x: -500, y: 260, z: 2450 },
    delay: 0.52,
    duration: 1.3,
    wingPhaseOffset: 0.9,
    bankStart: -0.42,
    bankEnd: -0.22,
  },

  // 12. GREAT HIMALAYAN OWL (BOTTOM POV — watching from underneath as owl glides OUT toward bottom-left)
  {
    id: "owl",
    species: "owl",
    pov: "bottom",
    p0: { x: 180, y: -160, z: 1950 },
    p1: { x: 40, y: -20, z: 1120 },
    p2: { x: -200, y: 160, z: 460 },
    p3: { x: -520, y: 420, z: 60 },
    delay: 0.68,
    duration: 1.3,
    wingPhaseOffset: 1.7,
    bankStart: 0.16,
    bankEnd: -0.24,
  },

  // 13. HIMALAYAN MONAL (SIDE POV — brisk diagonal side flight bottom-left to upper-right)
  {
    id: "monal",
    species: "monal",
    pov: "side",
    p0: { x: -780, y: 310, z: 580 },
    p1: { x: -200, y: 120, z: 480 },
    p2: { x: 320, y: -80, z: 540 },
    p3: { x: 880, y: -280, z: 680 },
    delay: 0.85,
    duration: 1.2,
    wingPhaseOffset: 0.3,
    bankStart: 0,
    bankEnd: 0,
  },

  // --- PASSING BIRDS DURING HUMMINGBIRD DANCE (only 3 clean passes so hummingbird stays clear!) ---

  // 14. WHOOPER SWAN (BOTTOM POV — passes cleanly across upper-left sky without covering center)
  {
    id: "swan",
    species: "swan",
    pov: "bottom",
    p0: { x: -420, y: 520, z: 980 },
    p1: { x: -340, y: 80, z: 760 },
    p2: { x: -240, y: -260, z: 520 },
    p3: { x: -120, y: -620, z: 180 },
    delay: 1.1,
    duration: 1.25,
    wingPhaseOffset: 2.0,
    bankStart: -0.1,
    bankEnd: 0.12,
  },

  // 15. BLACK KITE (DIAGONAL POV — glides cleanly across right edge into depth without blocking center)
  {
    id: "kite",
    species: "kite",
    pov: "diagonal",
    p0: { x: 560, y: -320, z: 240 },
    p1: { x: 420, y: 40, z: 680 },
    p2: { x: 280, y: 280, z: 1380 },
    p3: { x: 140, y: 480, z: 2250 },
    delay: 1.32,
    duration: 1.2,
    wingPhaseOffset: 1.1,
    bankStart: 0.38,
    bankEnd: 0.18,
  },

  // 16. EURASIAN HOOPOE (SIDE POV — small bounding pass along bottom edge, right-to-left)
  {
    id: "hoopoe",
    species: "hoopoe",
    pov: "side",
    flipX: true,
    p0: { x: 760, y: 310, z: 520 },
    p1: { x: 240, y: 280, z: 500 },
    p2: { x: -260, y: 310, z: 540 },
    p3: { x: -800, y: 270, z: 620 },
    delay: 1.5,
    duration: 1.15,
    wingPhaseOffset: 0.7,
    bankStart: 0,
    bankEnd: 0,
  },
];

export function evalCubicBezier3D(
  p0: Vec3,
  p1: Vec3,
  p2: Vec3,
  p3: Vec3,
  t: number
): Vec3 {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
    z: uuu * p0.z + 3 * uu * t * p1.z + 3 * u * tt * p2.z + ttt * p3.z,
  };
}

export function evalCubicBezierTangent3D(
  p0: Vec3,
  p1: Vec3,
  p2: Vec3,
  p3: Vec3,
  t: number
): Vec3 {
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
    z:
      3 * u * u * (p1.z - p0.z) +
      6 * u * t * (p2.z - p1.z) +
      3 * t * t * (p3.z - p2.z),
  };
}

/**
 * Dispatches to the appropriate camera-POV silhouette renderer:
 * - "side": true side-profile flight (horizontal/diagonal bird with sweeping near+far wings)
 * - "bottom": looking UP from ground (wide soaring wings, slight dihedral, slow majesty)
 * - "top": looking DOWN from above (swept diving wings receding into depth)
 * - "diagonal": 3/4 angled banking perspective (asymmetric near/far wing foreshortening)
 */
export function drawBirdByPOV(
  ctx: CanvasRenderingContext2D,
  flight: BirdFlight,
  sx: number,
  sy: number,
  scale: number,
  headingRad: number,
  bankRad: number,
  timeSec: number,
  alpha: number
) {
  const p = SPECIES_PROFILES[flight.species];
  if (scale <= 0.015 || alpha <= 0.01) return;

  if (flight.pov === "side") {
    drawSidePOVBird(ctx, p, sx, sy, scale, headingRad, timeSec, flight.wingPhaseOffset, alpha, Boolean(flight.flipX));
  } else {
    drawSpreadPOVBird(ctx, p, flight.pov, sx, sy, scale, headingRad, bankRad, timeSec, flight.wingPhaseOffset, alpha);
  }
}

/**
 * TRUE SIDE-PROFILE POV RENDERER
 * Draws a sculpted side-view bird (Hornbill, Crane, Monal, Hoopoe) with fluid sweeping
 * near & far wings beating above and below the torso.
 */
function drawSidePOVBird(
  ctx: CanvasRenderingContext2D,
  p: SpeciesProfile,
  sx: number,
  sy: number,
  scale: number,
  headingRad: number,
  timeSec: number,
  phaseOffset: number,
  alpha: number,
  flipX: boolean
) {
  const phase = timeSec * p.flapSpeed + phaseOffset;
  const nearBeat = Math.sin(phase);
  const farBeat = Math.sin(phase + 0.55);
  const bodyLift = -nearBeat * p.bodyBob;

  // Keep side-view birds right-side-up whether flying left-to-right or right-to-left
  const pitchRad = flipX
    ? Math.atan2(Math.sin(headingRad), -Math.cos(headingRad))
    : headingRad;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(sx, sy + bodyLift * scale);
  if (flipX) {
    ctx.scale(-1, 1);
  }
  ctx.rotate(pitchRad * 0.65);
  ctx.scale(scale * p.size, scale * p.size);

  // 1. Far wing (fluid sweeping Bezier wing)
  drawSideWing(ctx, p, farBeat, -4, -3, 0.88);

  // 2. Sculpted side-profile body, head, beak & tail
  const bLen = p.bodyLength * 0.55;
  const bH = p.bodyWidth * 0.52;
  const headX = bLen + p.neckLength * 0.72;
  const headY = -bH * 0.35;

  ctx.beginPath();
  // Head & species-specific beak (facing +X)
  if (p.headStyle === "hornbill") {
    ctx.moveTo(headX + p.beakLength, headY + 3);
    ctx.quadraticCurveTo(headX + p.beakLength * 0.4, headY - 12, headX - 2, headY - 10);
    ctx.quadraticCurveTo(headX - 8, headY - 8, bLen * 0.6, -bH * 0.9);
  } else if (p.headStyle === "hoopoe") {
    // Crown crest + long slender curved bill
    ctx.moveTo(headX + p.beakLength, headY + 4);
    ctx.lineTo(headX + 3, headY - 2);
    ctx.lineTo(headX - 2, headY - 13);
    ctx.lineTo(headX - 7, headY - 7);
    ctx.lineTo(headX - 11, headY - 11);
    ctx.quadraticCurveTo(bLen * 0.4, -bH, 0, -bH * 0.85);
  } else if (p.headStyle === "crane") {
    // Long outstretched slender neck & pointed bill
    ctx.moveTo(headX + p.beakLength, headY + 1);
    ctx.lineTo(headX + 2, headY - 4);
    ctx.quadraticCurveTo(bLen + p.neckLength * 0.3, headY - 3, bLen * 0.5, -bH * 0.8);
  } else {
    // Monal / pheasant crest & stout head
    ctx.moveTo(headX + p.beakLength, headY + 2);
    ctx.quadraticCurveTo(headX + 2, headY - 6, headX - 4, headY - 6);
    ctx.lineTo(headX - 8, headY - 13);
    ctx.lineTo(headX - 4, headY - 4);
    ctx.quadraticCurveTo(bLen * 0.5, -bH, 0, -bH * 0.9);
  }

  // Dorsal back to tail
  ctx.quadraticCurveTo(-bLen * 0.6, -bH * 0.8, -bLen, -bH * 0.3);

  // Species tail
  if (p.tailStyle === "paddle") {
    ctx.lineTo(-bLen - p.tailLength, -bH * 0.4);
    ctx.quadraticCurveTo(-bLen - p.tailLength - 5, bH * 0.3, -bLen - p.tailLength, bH * 0.9);
    ctx.lineTo(-bLen, bH * 0.5);
  } else if (p.tailStyle === "legs") {
    // Crane trailing legs
    ctx.lineTo(-bLen - p.tailLength, bH * 0.1);
    ctx.lineTo(-bLen - p.tailLength, bH * 0.35);
    ctx.lineTo(-bLen - p.tailLength * 0.4, bH * 0.35);
    ctx.lineTo(-bLen - p.tailLength * 0.92, bH * 0.72);
    ctx.lineTo(-bLen - p.tailLength * 0.92, bH * 0.92);
    ctx.lineTo(-bLen, bH * 0.55);
  } else {
    // Fan / rounded tail
    ctx.lineTo(-bLen - p.tailLength, -bH * 0.5);
    ctx.quadraticCurveTo(-bLen - p.tailLength - 4, bH * 0.4, -bLen - p.tailLength + 4, bH * 1.15);
    ctx.lineTo(-bLen, bH * 0.65);
  }

  // Belly back to throat & beak
  ctx.bezierCurveTo(-bLen * 0.3, bH * 1.15, bLen * 0.45, bH * 1.1, headX - 2, headY + 5);
  ctx.lineTo(headX + p.beakLength, headY + 3);
  ctx.closePath();
  ctx.fill();

  // 3. Near wing (sweeps in front of torso)
  drawSideWing(ctx, p, nearBeat, 2, 1, 1.0);

  ctx.restore();
}

function drawSideWing(
  ctx: CanvasRenderingContext2D,
  p: SpeciesProfile,
  beat: number,
  offsetX: number,
  offsetY: number,
  sizeMult: number
) {
  const wingLen = p.wingspan * 0.72 * sizeMult;
  const chord = p.wingChord * 0.78 * sizeMult;
  // Beat swings smoothly from high upstroke (-wingLen) through horizontal to deep downstroke (+wingLen*0.85)
  const tipY = -beat * wingLen;
  const elbowY = tipY * 0.55;
  const tipX = -wingLen * 0.46 - Math.abs(beat) * 10;
  const elbowX = -wingLen * 0.14;

  ctx.beginPath();
  ctx.moveTo(offsetX + chord * 0.45, offsetY);
  // Leading edge: shoulder -> elbow -> wingtip
  ctx.bezierCurveTo(
    offsetX + chord * 0.25,
    offsetY + elbowY * 0.6,
    offsetX + elbowX + chord * 0.35,
    offsetY + elbowY,
    offsetX + tipX,
    offsetY + tipY
  );
  // Wingtip curve back along trailing edge to shoulder
  ctx.bezierCurveTo(
    offsetX + tipX - chord * 0.35,
    offsetY + tipY * 0.82,
    offsetX + elbowX - chord * 0.55,
    offsetY + elbowY * 0.72,
    offsetX - chord * 0.55,
    offsetY + 2
  );
  ctx.closePath();
  ctx.fill();
}

/**
 * BOTTOM / TOP / DIAGONAL WIDE-WINGSPAN POV RENDERER
 * Distinct perspective cues per POV:
 * - "bottom": soaring dihedral, slight upward sweep, wide broad silhouettes
 * - "top": swept-back diving wing profile receding into depth
 * - "diagonal": strong 3/4 asymmetric near-wing vs far-wing banking foreshortening
 */
function drawSpreadPOVBird(
  ctx: CanvasRenderingContext2D,
  p: SpeciesProfile,
  pov: Exclude<CameraPOV, "side">,
  sx: number,
  sy: number,
  scale: number,
  headingRad: number,
  bankRad: number,
  timeSec: number,
  phaseOffset: number,
  alpha: number
) {
  const rawPhase = timeSec * p.flapSpeed + phaseOffset;
  const glideMod =
    p.glideBias > 0
      ? 1 - p.glideBias * 0.65 * Math.max(0, Math.sin(rawPhase * 0.35))
      : 1;
  const amp = p.flapAmp * glideMod;

  const wInner = Math.sin(rawPhase) * amp;
  const wOuter = Math.sin(rawPhase - 0.85) * amp * 1.4;
  const spanForeshorten = 0.82 + 0.18 * Math.cos(rawPhase);
  const bodyLift = -Math.sin(rawPhase) * p.bodyBob;

  // POV-specific 3D foreshortening & sweep
  const sweepBack = pov === "top" ? 16 : pov === "bottom" ? -4 : 6;
  const diagAsym = pov === "diagonal" ? 0.38 : Math.sin(bankRad) * 0.22;
  const leftScale = 1 - diagAsym;
  const rightScale = 1 + diagAsym;
  const squashY = pov === "diagonal" ? 0.84 : pov === "top" ? 0.9 : 1.0;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(sx, sy);
  ctx.rotate(headingRad + Math.PI * 0.5);
  ctx.scale(scale * p.size, scale * p.size * squashY);
  ctx.translate(0, bodyLift);

  const halfBody = p.bodyWidth * 0.5;
  const headY = -(p.bodyLength * 0.45 + p.neckLength);
  const tailBaseY = p.bodyLength * 0.45;
  const tailEndY = tailBaseY + p.tailLength;

  ctx.beginPath();

  // Head & neck
  if (p.headStyle === "pelican") {
    ctx.moveTo(0, headY - p.beakLength);
    ctx.bezierCurveTo(4, headY - p.beakLength * 0.4, 7, headY - 4, 6, headY + 4);
    ctx.quadraticCurveTo(6, -p.bodyLength * 0.3, halfBody, -p.bodyLength * 0.22);
  } else if (p.headStyle === "owl") {
    ctx.moveTo(0, headY - 4);
    ctx.lineTo(8, headY - 7);
    ctx.lineTo(10, headY + 2);
    ctx.quadraticCurveTo(13, -p.bodyLength * 0.3, halfBody, -p.bodyLength * 0.18);
  } else if (p.headStyle === "swan") {
    ctx.moveTo(0, headY - p.beakLength);
    ctx.quadraticCurveTo(4, headY - 2, 4, headY + 6);
    ctx.bezierCurveTo(4, headY + p.neckLength * 0.55, 6, -p.bodyLength * 0.32, halfBody, -p.bodyLength * 0.2);
  } else {
    ctx.moveTo(0, headY - p.beakLength);
    ctx.quadraticCurveTo(6, headY - 2, 6, headY + 6);
    ctx.quadraticCurveTo(8, -p.bodyLength * 0.3, halfBody, -p.bodyLength * 0.22);
  }

  // Right wing
  drawSpreadWing(ctx, 1, p, halfBody, wInner, wOuter + sweepBack, spanForeshorten * rightScale);

  // Tail
  ctx.quadraticCurveTo(halfBody * 0.95, tailBaseY * 0.6, halfBody * 0.55, tailBaseY);
  if (p.tailStyle === "fork") {
    ctx.lineTo(p.tailWidth * 0.65, tailEndY);
    ctx.lineTo(0, tailEndY - p.tailLength * 0.38);
    ctx.lineTo(-p.tailWidth * 0.65, tailEndY);
  } else if (p.tailStyle === "fan") {
    ctx.lineTo(p.tailWidth * 0.72, tailEndY - 3);
    ctx.quadraticCurveTo(0, tailEndY + 8, -p.tailWidth * 0.72, tailEndY - 3);
  } else if (p.tailStyle === "rounded") {
    ctx.quadraticCurveTo(p.tailWidth * 0.6, tailEndY, 0, tailEndY + 3);
    ctx.quadraticCurveTo(-p.tailWidth * 0.6, tailEndY, -halfBody * 0.55, tailBaseY);
  } else {
    ctx.lineTo(p.tailWidth * 0.5, tailEndY - 4);
    ctx.lineTo(0, tailEndY + 4);
    ctx.lineTo(-p.tailWidth * 0.5, tailEndY - 4);
  }
  if (p.tailStyle !== "rounded") {
    ctx.lineTo(-halfBody * 0.55, tailBaseY);
  }
  ctx.quadraticCurveTo(-halfBody * 0.95, tailBaseY * 0.6, -halfBody, p.wingChord * 0.42);

  // Left wing
  drawSpreadWing(ctx, -1, p, halfBody, wInner, wOuter + sweepBack, spanForeshorten * leftScale);

  // Left neck back to head
  if (p.headStyle === "owl") {
    ctx.quadraticCurveTo(-13, -p.bodyLength * 0.3, -10, headY + 2);
    ctx.lineTo(-8, headY - 7);
    ctx.lineTo(0, headY - 4);
  } else if (p.headStyle === "swan") {
    ctx.bezierCurveTo(-6, -p.bodyLength * 0.32, -4, headY + p.neckLength * 0.55, -4, headY + 6);
    ctx.quadraticCurveTo(-4, headY - 2, 0, headY - p.beakLength);
  } else {
    ctx.quadraticCurveTo(-8, -p.bodyLength * 0.3, -6, headY + 6);
    ctx.quadraticCurveTo(-6, headY - 2, 0, headY - p.beakLength);
  }

  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSpreadWing(
  ctx: CanvasRenderingContext2D,
  dir: 1 | -1,
  p: SpeciesProfile,
  halfBody: number,
  wInner: number,
  wOuter: number,
  spanScale: number
) {
  const span = p.wingspan * spanScale;
  const chord = p.wingChord;
  const wristX = dir * (halfBody + span * 0.52);
  const wristLeadY = -chord * 0.48 + wInner;
  const wristTrailY = chord * 0.42 + wInner * 0.72;
  const tipX = dir * (halfBody + span);
  const tipY = -chord * 0.14 + wOuter;

  if (dir === 1) {
    ctx.bezierCurveTo(
      halfBody + span * 0.22,
      -chord * 0.56 + wInner * 0.5,
      wristX - span * 0.08,
      wristLeadY - 4,
      wristX,
      wristLeadY
    );

    if (p.wingTipStyle === "slotted") {
      ctx.quadraticCurveTo(wristX + span * 0.25, wristLeadY + (tipY - wristLeadY) * 0.4, tipX, tipY - 6);
      ctx.lineTo(tipX - span * 0.12, tipY + 1);
      ctx.lineTo(tipX + 2, tipY + 6);
      ctx.lineTo(tipX - span * 0.13, tipY + 11);
      ctx.lineTo(tipX - span * 0.04, tipY + 17);
      ctx.lineTo(tipX - span * 0.16, tipY + 20);
      ctx.lineTo(tipX - span * 0.11, tipY + 26);
    } else if (p.wingTipStyle === "rounded") {
      ctx.bezierCurveTo(wristX + span * 0.34, wristLeadY + (tipY - wristLeadY) * 0.3, tipX + 4, tipY, tipX - span * 0.04, tipY + chord * 0.55);
    } else if (p.wingTipStyle === "scythe") {
      ctx.bezierCurveTo(wristX + span * 0.26, wristLeadY + (tipY - wristLeadY) * 0.35, tipX, tipY + 4, tipX - span * 0.06, tipY + 18);
    } else {
      ctx.quadraticCurveTo(wristX + span * 0.28, wristLeadY + (tipY - wristLeadY) * 0.45, tipX, tipY + 8);
    }

    ctx.bezierCurveTo(wristX + span * 0.2, wristTrailY + (tipY - wristTrailY) * 0.35, wristX + span * 0.05, wristTrailY + 4, wristX, wristTrailY);
    ctx.bezierCurveTo(halfBody + span * 0.28, wristTrailY + 5, halfBody + span * 0.12, chord * 0.48, halfBody, chord * 0.42);
  } else {
    ctx.bezierCurveTo(-halfBody - span * 0.12, chord * 0.48, -halfBody - span * 0.28, wristTrailY + 5, wristX, wristTrailY);

    if (p.wingTipStyle === "slotted") {
      ctx.bezierCurveTo(wristX - span * 0.05, wristTrailY + 4, wristX - span * 0.2, wristTrailY + (tipY - wristTrailY) * 0.35, tipX + span * 0.11, tipY + 26);
      ctx.lineTo(tipX + span * 0.16, tipY + 20);
      ctx.lineTo(tipX + span * 0.04, tipY + 17);
      ctx.lineTo(tipX + span * 0.13, tipY + 11);
      ctx.lineTo(tipX - 2, tipY + 6);
      ctx.lineTo(tipX + span * 0.12, tipY + 1);
      ctx.lineTo(tipX, tipY - 6);
      ctx.quadraticCurveTo(wristX - span * 0.25, wristLeadY + (tipY - wristLeadY) * 0.4, wristX, wristLeadY);
    } else if (p.wingTipStyle === "rounded") {
      ctx.bezierCurveTo(wristX - span * 0.18, wristTrailY + (tipY - wristTrailY) * 0.35, tipX - 4, tipY + chord * 0.55, tipX + span * 0.04, tipY + chord * 0.55);
      ctx.bezierCurveTo(tipX - 4, tipY, wristX - span * 0.34, wristLeadY + (tipY - wristLeadY) * 0.3, wristX, wristLeadY);
    } else if (p.wingTipStyle === "scythe") {
      ctx.bezierCurveTo(wristX - span * 0.18, wristTrailY + (tipY - wristTrailY) * 0.35, tipX + span * 0.06, tipY + 18, tipX + span * 0.06, tipY + 18);
      ctx.bezierCurveTo(tipX, tipY + 4, wristX - span * 0.26, wristLeadY + (tipY - wristLeadY) * 0.35, wristX, wristLeadY);
    } else {
      ctx.bezierCurveTo(wristX - span * 0.18, wristTrailY + (tipY - wristTrailY) * 0.35, tipX, tipY + 8, tipX, tipY + 8);
      ctx.quadraticCurveTo(wristX - span * 0.28, wristLeadY + (tipY - wristLeadY) * 0.45, wristX, wristLeadY);
    }

    ctx.bezierCurveTo(wristX + span * 0.08, wristLeadY - 4, -halfBody - span * 0.22, -chord * 0.56 + wInner * 0.5, -halfBody, -p.bodyLength * 0.22);
  }
}

/**
 * Draws the Hovering Hummingbird with rapid shimmering figure-8 wingbeats.
 * Supports facing left or right (facingDir = 1 or -1) during its dart-stop-dart dance,
 * and its solid upright torso covers local (0, 0) cleanly for a pure center-out zoom.
 */
export function drawHoveringHummingbird(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  scale: number,
  timeSec: number,
  hoverBobY: number,
  tiltRad: number,
  facingDir: 1 | -1,
  alpha: number
) {
  if (scale <= 0.01 || alpha <= 0.01) return;

  const wingPhase = timeSec * 42;
  const nearSweep = Math.sin(wingPhase);
  const farSweep = Math.sin(wingPhase + 1.35);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(sx, sy + hoverBobY * Math.min(scale, 3));
  ctx.scale(facingDir, 1);
  ctx.rotate(tiltRad);
  ctx.scale(scale, scale);

  // Far hovering wing (slender, tapered tip)
  ctx.save();
  ctx.translate(-2, -13);
  ctx.rotate(-0.28 + farSweep * 0.58);
  ctx.scale(1, 0.24 + Math.abs(Math.cos(wingPhase + 1.35)) * 0.76);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-22, -14, -52, -25, -82, -26);
  ctx.lineTo(-78, -20);
  ctx.bezierCurveTo(-55, -8, -32, 3, -6, 11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Slim-natural upright hummingbird torso, sleek crown, proportional needle bill & vertical tail
  ctx.beginPath();
  // Crown (sleek, small head)
  ctx.moveTo(8, -31);
  ctx.bezierCurveTo(14, -36, 22, -35, 26, -30);
  // Proportional horizontal needle bill
  ctx.lineTo(58, -29.5);
  ctx.lineTo(26, -26.5);
  // Slightly fuller chest -> tapered belly
  ctx.bezierCurveTo(25, -17, 22, -6, 19, 6);
  ctx.bezierCurveTo(15, 16, 9, 23, 2, 28);
  // Vertical tail (slightly shorter with a subtle triangular flare)
  ctx.lineTo(6, 55);
  ctx.bezierCurveTo(3, 59, -3, 59, -6, 55);
  ctx.lineTo(-11, 57);
  ctx.bezierCurveTo(-16, 57, -20, 54, -19, 49);
  ctx.lineTo(-14, 28);
  // Smooth, hump-free lower back -> shoulder -> nape (slightly fuller)
  ctx.bezierCurveTo(-16, 15, -14, 2, -9, -10);
  ctx.bezierCurveTo(-4, -19, 2, -27, 8, -31);
  ctx.closePath();
  ctx.fill();

  // Near hovering wing (long, slender blade with crisper tapered tip)
  ctx.save();
  ctx.translate(-5, -8);
  ctx.rotate(-0.14 + nearSweep * 0.68);
  ctx.scale(1, 0.22 + Math.abs(Math.cos(wingPhase)) * 0.78);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-26, -14, -58, -23, -90, -22);
  ctx.lineTo(-85, -16);
  ctx.bezierCurveTo(-59, -3, -34, 9, -8, 15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}
