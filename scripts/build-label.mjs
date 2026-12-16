/**
 * scripts/build-label.mjs
 * Extracts & cylindrically unwarps the real label artwork from
 * /assets/bottle-front.png and /assets/bottle-back.png, then stitches
 * them into ONE seamless wrap-around texture (/assets/label.png)
 * in the order: front -> side -> back -> side (2048 x 640).
 */

import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FRONT_PATH = path.join(ROOT, 'assets', 'bottle-front.png');
const BACK_PATH = path.join(ROOT, 'assets', 'bottle-back.png');
const OUT_PATH = path.join(ROOT, 'assets', 'label.png');

const PANEL_W = 512;
const LABEL_H = 640;
const FULL_W = PANEL_W * 4; // 2048

// Measured bottle cylinder geometry in the 2000x2000 studio photos
const CX = 999.5;
const R = 249.5;

function sampleBilinear(data, W, H, x, y) {
  const x0 = Math.max(0, Math.min(W - 1, Math.floor(x)));
  const y0 = Math.max(0, Math.min(H - 1, Math.floor(y)));
  const x1 = Math.min(W - 1, x0 + 1);
  const y1 = Math.min(H - 1, y0 + 1);
  const fx = x - x0;
  const fy = y - y0;

  const idx = (xx, yy) => (yy * W + xx) * 4;
  const i00 = idx(x0, y0);
  const i10 = idx(x1, y0);
  const i01 = idx(x0, y1);
  const i11 = idx(x1, y1);

  const out = [0, 0, 0, 255];
  for (let c = 0; c < 3; c++) {
    const top = data[i00 + c] * (1 - fx) + data[i10 + c] * fx;
    const bot = data[i01 + c] * (1 - fx) + data[i11 + c] * fx;
    out[c] = top * (1 - fy) + bot * fy;
  }
  return out;
}

/**
 * Inverse cylindrical un-projection: maps flat panel column u in [0,1]
 * to theta in [minDeg, maxDeg], then samples x = CX + R * sin(theta).
 * Compensates cylindrical edge darkening so the flattened label is evenly lit.
 */
async function unwrapCylinderPanel(imagePath, minDeg, maxDeg, outW, outH) {
  const { data, info } = await sharp(imagePath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const buf = Buffer.alloc(outW * outH * 4);

  const minRad = (minDeg * Math.PI) / 180;
  const maxRad = (maxDeg * Math.PI) / 180;

  for (let x = 0; x < outW; x++) {
    const u = x / (outW - 1);
    const theta = minRad + u * (maxRad - minRad);
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    const srcX = CX + R * sinT;
    const srcTop = 1102 + 2.5 * cosT;
    const srcBot = 1719 + 9.5 * cosT;

    // Smooth cylindrical shading lift toward edges
    const shadeGain = 1 / (0.86 + 0.14 * cosT);

    for (let y = 0; y < outH; y++) {
      const v = y / (outH - 1);
      const srcY = srcTop + v * (srcBot - srcTop);
      const [r, g, b] = sampleBilinear(data, W, H, srcX, srcY);

      const di = (y * outW + x) * 4;
      buf[di]     = Math.min(255, Math.round(r * shadeGain));
      buf[di + 1] = Math.min(255, Math.round(g * shadeGain));
      buf[di + 2] = Math.min(255, Math.round(b * shadeGain));
      buf[di + 3] = 255;
    }
  }

  return buf;
}

/**
 * Builds a seamless 2048 x 640 watercolor sage-green (top half) to warm cream
 * (bottom half) background matching the exact real printed paper palette.
 */
function buildSeamlessBaseBackground() {
  const full = Buffer.alloc(FULL_W * LABEL_H * 4);

  // Sampled directly from the real printed label paper & sage wash
  const sageTop   = [178, 211, 160];
  const sageMid   = [194, 220, 178];
  const creamPaper = [242, 237, 224];

  for (let y = 0; y < LABEL_H; y++) {
    for (let x = 0; x < FULL_W; x++) {
      const a = (x / FULL_W) * Math.PI * 2;
      // Organic periodic watercolor transition edge around y ≈ 290..315
      const edgeOffset =
        Math.sin(a * 4) * 18 +
        Math.cos(a * 9 + 0.7) * 10 +
        Math.sin(a * 15 - 1.1) * 5;
      const transitionY = 294 + edgeOffset;

      // Soft watercolor blend from sage green into cream
      const t = Math.max(0, Math.min(1, (y - (transitionY - 48)) / 96));
      const smoothT = t * t * (3 - 2 * t);

      // Subtle mottled watercolor texture inside the green wash
      const mottle =
        Math.sin(a * 6 + y * 0.018) * 7 +
        Math.cos(a * 13 - y * 0.025) * 5 +
        Math.sin(a * 2 + y * 0.011) * 6;
      const greenAmt = 1 - smoothT;

      const topBlend = Math.min(1, y / 280);
      const gr = sageTop[0] * (1 - topBlend) + sageMid[0] * topBlend - mottle * 0.5;
      const gg = sageTop[1] * (1 - topBlend) + sageMid[1] * topBlend + mottle * 0.45;
      const gb = sageTop[2] * (1 - topBlend) + sageMid[2] * topBlend - mottle * 0.4;

      const r = gr * greenAmt + creamPaper[0] * smoothT;
      const g = gg * greenAmt + creamPaper[1] * smoothT;
      const b = gb * greenAmt + creamPaper[2] * smoothT;

      const i = (y * FULL_W + x) * 4;
      full[i]     = Math.max(0, Math.min(255, Math.round(r)));
      full[i + 1] = Math.max(0, Math.min(255, Math.round(g)));
      full[i + 2] = Math.max(0, Math.min(255, Math.round(b)));
      full[i + 3] = 255;
    }
  }
  return full;
}

/**
 * Feather-blend an unwrapped panel (panelW x LABEL_H) centered inside a 512px slot
 * at slotStartX, leaving clean watercolor/cream margins so text is never clipped.
 */
function blendPanelCentered(fullBuf, panelBuf, panelW, slotStartX, featherPx = 22) {
  const offsetX = slotStartX + Math.round((PANEL_W - panelW) / 2);
  for (let y = 0; y < LABEL_H; y++) {
    for (let x = 0; x < panelW; x++) {
      let alpha = 1;
      if (x < featherPx) {
        const t = x / featherPx;
        alpha = t * t * (3 - 2 * t);
      } else if (x > panelW - 1 - featherPx) {
        const t = (panelW - 1 - x) / featherPx;
        alpha = t * t * (3 - 2 * t);
      }

      const si = (y * panelW + x) * 4;
      const dstX = (offsetX + x + FULL_W) % FULL_W;
      const di = (y * FULL_W + dstX) * 4;
      fullBuf[di]     = Math.round(panelBuf[si] * alpha + fullBuf[di] * (1 - alpha));
      fullBuf[di + 1] = Math.round(panelBuf[si + 1] * alpha + fullBuf[di + 1] * (1 - alpha));
      fullBuf[di + 2] = Math.round(panelBuf[si + 2] * alpha + fullBuf[di + 2] * (1 - alpha));
      fullBuf[di + 3] = 255;
    }
  }
}

/**
 * SVG overlay for Panel 2 (Back): matches the authentic Arabic
 * "زيت أزير / Rosemary oil" label visible on the edges of bottle-front & bottle-back.
 */
function buildBackArabicPanelSvg() {
  return Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="${PANEL_W}" height="${LABEL_H}" viewBox="0 0 ${PANEL_W} ${LABEL_H}">
    <defs>
      <linearGradient id="goldBar" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#B08A42" stop-opacity="0"/>
        <stop offset="20%" stop-color="#C5A059" stop-opacity="0.9"/>
        <stop offset="50%" stop-color="#DFC17F" stop-opacity="1"/>
        <stop offset="80%" stop-color="#C5A059" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#B08A42" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <!-- Top Arabic cooperative header matching the bottle edge -->
    <text x="256" y="92" text-anchor="middle" direction="rtl"
          font-family="Geeza Pro, Damascus, Arial, sans-serif" font-size="22" font-weight="700" fill="#183823">
      منتوج التعاونية الغابوية النسوية
    </text>
    <text x="256" y="126" text-anchor="middle" direction="rtl"
          font-family="Geeza Pro, Damascus, Arial, sans-serif" font-size="21" font-weight="700" fill="#183823">
      لاستغلال وتثمين الأعشاب العطرية والطبية
    </text>
    <text x="256" y="160" text-anchor="middle" direction="rtl"
          font-family="Geeza Pro, Damascus, Arial, sans-serif" font-size="20" font-weight="700" fill="#234D31">
      بقصر أند، الجماعة القروية زاوية سيدي حمزة
    </text>

    <rect x="86" y="186" width="340" height="2.4" fill="url(#goldBar)" rx="1.2"/>

    <!-- Prominent Botanical Arabic Name -->
    <text x="256" y="302" text-anchor="middle" direction="rtl"
          font-family="Geeza Pro, Damascus, Arial, sans-serif" font-size="94" font-weight="800" fill="#255A2E">
      زيت أزير
    </text>

    <!-- Rosemary oil English title -->
    <text x="256" y="392" text-anchor="middle"
          font-family="Helvetica Neue, Arial, sans-serif" font-size="52" font-weight="800" letter-spacing="-0.5" fill="#1C2920">
      Rosemary oil
    </text>

    <!-- Botanical Latin & French subtitle -->
    <text x="256" y="438" text-anchor="middle"
          font-family="Georgia, serif" font-style="italic" font-size="22" fill="#2D5A36">
      Rosmarinus officinalis • Huile Essentielle
    </text>

    <!-- Purity pill matching the front/side rounded pill motif -->
    <rect x="116" y="472" width="280" height="44" rx="22" fill="#F4F0E4" stroke="#255A2E" stroke-width="2.2"/>
    <text x="256" y="500" text-anchor="middle"
          font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="1.2" fill="#183823">
      100% PURE • NATURAL
    </text>

    <!-- Volume & ONSA registration -->
    <text x="256" y="564" text-anchor="middle"
          font-family="Helvetica Neue, Arial, sans-serif" font-size="20" font-weight="700" fill="#1C2920">
      15 ml e  •  ONSA PAR.18.27.26
    </text>
    <text x="256" y="596" text-anchor="middle"
          font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="600" letter-spacing="1.6" fill="#4A5D4F">
      DISTILLÉE À LA VAPEUR • MAROC
    </text>
  </svg>
  `);
}

async function main() {
  // Front photo: [-47°, +45°] keeps "For medicinal herbs" 100% crisp while excluding the right Arabic edge
  const frontW = 474;
  const frontPanel = await unwrapCylinderPanel(FRONT_PATH, -47, 45, frontW, LABEL_H);

  // Side photo (bottle-back.png): [-52°, +57°] captures every letter ("féminine", "des", "Hamza") with clean margin before barcode
  const sideW = 476;
  const sidePanel = await unwrapCylinderPanel(BACK_PATH, -52, 57, sideW, LABEL_H);

  const fullCanvas = buildSeamlessBaseBackground();

  // Order around bottle: front -> side -> back -> side
  blendPanelCentered(fullCanvas, frontPanel, frontW, 0, 12);
  blendPanelCentered(fullCanvas, sidePanel, sideW, PANEL_W, 20);
  // Panel 2 (1024..1536) is Back ("زيت أزير / Rosemary oil")
  blendPanelCentered(fullCanvas, sidePanel, sideW, PANEL_W * 3, 20);

  await sharp(fullCanvas, { raw: { width: FULL_W, height: LABEL_H, channels: 4 } })
    .composite([{ input: buildBackArabicPanelSvg(), left: PANEL_W * 2, top: 0 }])
    .png({ compressionLevel: 9, palette: true, quality: 94, effort: 10 })
    .toFile(OUT_PATH);

  console.log(`✓ Generated clean wrap-around texture: ${OUT_PATH} (${FULL_W}x${LABEL_H})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
