/**
 * GPU-safe 2D canvas renderer for the `.clearing` Volt-style 5x3 hero-to-grid zoom-out.
 * Keeps the backing surface strictly at 1x viewport size (never creating a 5x DOM texture
 * that triggers browser compositor tile eviction / flickering).
 */

const COLS = 7;
const ROWS = 7;
const HERO_INDEX = 24; // row 3 (middle), col 3 (center)
const GAP_PX = 3;

// Existing unique story photos (loss.webp stays dead-center; fire.webp placed near center)
const POOL: readonly string[] = [
  "/images/story/fire.webp",
  ...Array.from({ length: 24 }, (_, i) => i + 1)
    .filter((n) => n !== 7)
    .map((n) => `/images/story/grid-${n}.webp`),
];

const TILE_SRCS: readonly string[] = Array.from({ length: COLS * ROWS }, (_, i) => {
  if (i === HERO_INDEX) return "/images/story/loss.webp";
  if (i === 16) return "/images/story/fire.webp";
  return POOL[(i * 7 + 3) % POOL.length];
});

export interface ClearingGridRenderer {
  resize: () => void;
  render: (zoom: number) => void;
  destroy: () => void;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;

  const targetRatio = dw / dh;
  const imgRatio = iw / ih;
  let sx = 0;
  let sy = 0;
  let sw = iw;
  let sh = ih;

  if (imgRatio > targetRatio) {
    sw = ih * targetRatio;
    sx = (iw - sw) * 0.5;
  } else {
    sh = iw / targetRatio;
    sy = (ih - sh) * 0.5;
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

export function createClearingGridRenderer(
  canvas: HTMLCanvasElement,
): ClearingGridRenderer {
  const ctx = canvas.getContext("2d");
  let lastZoom = 5.05;
  let destroyed = false;

  const images: (HTMLImageElement | null)[] = TILE_SRCS.map((src) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (!destroyed) render(lastZoom);
    };
    img.src = src;
    return img;
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    render(lastZoom);
  };

  const render = (zoom: number) => {
    lastZoom = zoom;
    if (!ctx || destroyed) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    if (!w || !h) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    // Zoom from viewport center so the center tile fills 100% at zoom=5.05 and settles into 5x3 at zoom=1
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(zoom, zoom);
    ctx.translate(-w * 0.5, -h * 0.5);

    const tileW = (w - GAP_PX * (COLS + 1)) / COLS;
    const tileH = (h - GAP_PX * (ROWS + 1)) / ROWS;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const dx = GAP_PX + c * (tileW + GAP_PX);
        const dy = GAP_PX + r * (tileH + GAP_PX);
        const img = images[idx];

        if (img && img.complete && img.naturalWidth > 0) {
          drawImageCover(ctx, img, dx, dy, tileW, tileH);
        } else {
          ctx.fillStyle = "#0c0e11";
          ctx.fillRect(dx, dy, tileW, tileH);
        }
      }
    }

    ctx.restore();
  };

  const destroy = () => {
    destroyed = true;
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      if (img) img.onload = null;
      images[i] = null;
    }
  };

  resize();
  return { resize, render, destroy };
}
