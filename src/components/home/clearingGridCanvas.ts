/**
 * GPU-safe 2D canvas renderer for the `.clearing` Volt-style 7x7 hero-to-grid zoom-out.
 * Keeps the backing surface strictly at 1x viewport size (never creating a 5x DOM texture
 * that triggers browser compositor tile eviction / flickering).
 */

const COLS = 11;
const ROWS = 11;
const HERO_INDEX = 60; // row 5 (middle), col 5 (center)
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
  if (i === 48) return "/images/story/fire.webp";
  return POOL[(i * 7 + 3) % POOL.length];
});

export interface ClearingGridRenderer {
  prefetch: () => void;
  resize: () => void;
  render: (zoom: number) => void;
  destroy: () => void;
}

const UNIQUE_SRCS: readonly string[] = [
  "/images/story/loss.webp",
  ...Array.from(new Set(TILE_SRCS)).filter((s) => s !== "/images/story/loss.webp"),
];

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
  phone: boolean,
): ClearingGridRenderer {
  const ctx = canvas.getContext("2d", { alpha: false });
  const mosaicCanvas = document.createElement("canvas");
  const mosaicCtx = mosaicCanvas.getContext("2d", { alpha: false });

  let lastZoom = 11.05;
  let lastRenderedZoom = Number.NaN;
  let destroyed = false;
  let prefetched = false;
  let mosaicDirty = true;
  let rafId: number | null = null;
  let currentDpr = 1;
  let viewW = 0;
  let viewH = 0;

  const imageBySrc = new Map<string, HTMLImageElement>();
  const tileImages: (HTMLImageElement | undefined)[] = new Array(TILE_SRCS.length);

  const scheduleRender = () => {
    if (destroyed || rafId !== null) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      if (!destroyed) render(lastZoom, true);
    });
  };

  const prefetch = () => {
    if (prefetched || destroyed) return;
    prefetched = true;

    for (const src of UNIQUE_SRCS) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        mosaicDirty = true;
        scheduleRender();
      };
      img.src = src;
      imageBySrc.set(src, img);
    }

    for (let i = 0; i < TILE_SRCS.length; i++) {
      tileImages[i] = imageBySrc.get(TILE_SRCS[i]);
    }
  };

  const getGeometry = () => {
    const side = Math.max(viewW, viewH);
    const square = (side - GAP_PX * (COLS - 1)) / COLS;
    const tileW = phone ? square : (viewW - GAP_PX * (COLS + 1)) / COLS;
    const tileH = phone ? square : (viewH - GAP_PX * (ROWS + 1)) / ROWS;
    const mosaicW = phone ? side + GAP_PX * 2 : viewW;
    const mosaicH = phone ? side + GAP_PX * 2 : viewH;
    return { side, tileW, tileH, mosaicW, mosaicH };
  };

  const bakeMosaic = (
    tileW: number,
    tileH: number,
    mosaicW: number,
    mosaicH: number,
  ) => {
    if (!mosaicCtx || mosaicW <= 0 || mosaicH <= 0) return;
    const targetW = Math.round(mosaicW * currentDpr);
    const targetH = Math.round(mosaicH * currentDpr);
    if (mosaicCanvas.width !== targetW || mosaicCanvas.height !== targetH) {
      mosaicCanvas.width = targetW;
      mosaicCanvas.height = targetH;
    }

    mosaicCtx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
    mosaicCtx.fillStyle = "#000";
    mosaicCtx.fillRect(0, 0, mosaicW, mosaicH);

    for (let r = 0; r < ROWS; r++) {
      const dy = GAP_PX + r * (tileH + GAP_PX);
      const rowOffset = r * COLS;
      for (let c = 0; c < COLS; c++) {
        const dx = GAP_PX + c * (tileW + GAP_PX);
        const img = tileImages[rowOffset + c];
        if (img && img.complete && img.naturalWidth > 0) {
          drawImageCover(mosaicCtx, img, dx, dy, tileW, tileH);
        } else {
          mosaicCtx.fillStyle = "#0c0e11";
          mosaicCtx.fillRect(dx, dy, tileW, tileH);
        }
      }
    }
    mosaicDirty = false;
  };

  const resize = () => {
    currentDpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2);
    const nextW = phone ? canvas.clientWidth || window.innerWidth : window.innerWidth;
    const nextH = phone ? canvas.clientHeight || window.innerHeight : window.innerHeight;
    const pixelW = Math.round(nextW * currentDpr);
    const pixelH = Math.round(nextH * currentDpr);

    if (canvas.width === pixelW && canvas.height === pixelH && viewW === nextW && viewH === nextH) {
      return;
    }

    viewW = nextW;
    viewH = nextH;
    canvas.width = pixelW;
    canvas.height = pixelH;
    mosaicDirty = true;
    if (prefetched) render(lastZoom, true);
  };

  const render = (zoom: number, force = false) => {
    lastZoom = zoom;
    if (!ctx || destroyed) return;
    if (!prefetched) prefetch();
    if (!force && zoom === lastRenderedZoom) return;
    if (!viewW || !viewH) return;

    const { side, tileW, tileH, mosaicW, mosaicH } = getGeometry();
    if (tileW <= 0 || tileH <= 0) return;

    const openingScale = Math.max(viewW / tileW, viewH / tileH);
    const scale = phone
      ? 1 + ((zoom - 1) / (11.05 - 1)) * (openingScale - 1)
      : zoom;
    const tx = phone ? -side / 2 - GAP_PX : -viewW / 2;
    const ty = phone ? -side / 2 - GAP_PX : -viewH / 2;

    ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, viewW, viewH);

    ctx.save();
    ctx.translate(viewW * 0.5, viewH * 0.5);
    ctx.scale(scale, scale);
    ctx.translate(tx, ty);

    // When zoomed out, blit the pre-baked 11x11 mosaic in a single draw call.
    // When zoomed in, frustum-cull and draw only the 1–16 visible tiles from crisp source images.
    if (scale <= 2.2 && mosaicCtx) {
      if (mosaicDirty) {
        bakeMosaic(tileW, tileH, mosaicW, mosaicH);
      }
      ctx.drawImage(mosaicCanvas, 0, 0, mosaicW, mosaicH);
    } else {
      const halfW = (viewW * 0.5) / scale;
      const halfH = (viewH * 0.5) / scale;
      const visLeft = -halfW - tx;
      const visRight = halfW - tx;
      const visTop = -halfH - ty;
      const visBottom = halfH - ty;
      const stepX = tileW + GAP_PX;
      const stepY = tileH + GAP_PX;

      const cMin = Math.max(0, Math.floor((visLeft - GAP_PX) / stepX));
      const cMax = Math.min(COLS - 1, Math.floor((visRight - GAP_PX) / stepX));
      const rMin = Math.max(0, Math.floor((visTop - GAP_PX) / stepY));
      const rMax = Math.min(ROWS - 1, Math.floor((visBottom - GAP_PX) / stepY));

      for (let r = rMin; r <= rMax; r++) {
        const dy = GAP_PX + r * stepY;
        const rowOffset = r * COLS;
        for (let c = cMin; c <= cMax; c++) {
          const dx = GAP_PX + c * stepX;
          const img = tileImages[rowOffset + c];
          if (img && img.complete && img.naturalWidth > 0) {
            drawImageCover(ctx, img, dx, dy, tileW, tileH);
          } else {
            ctx.fillStyle = "#0c0e11";
            ctx.fillRect(dx, dy, tileW, tileH);
          }
        }
      }
    }

    ctx.restore();
    lastRenderedZoom = zoom;
  };

  const destroy = () => {
    destroyed = true;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    for (const img of imageBySrc.values()) {
      img.onload = null;
    }
    imageBySrc.clear();
    tileImages.length = 0;
    mosaicCanvas.width = 0;
    mosaicCanvas.height = 0;
  };

  resize();
  return { prefetch, resize, render, destroy };
}
