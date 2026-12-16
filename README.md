# Coopérative Forestière AND2 — 3D Rosemary Essential Oil Landing Page

Single-page botanical landing page for **Coopérative Forestière Féminine AND2** (*Ksar Aned, C.R Zaouiat Sidi Hamza, Morocco*) featuring a procedural **Three.js** 15ml amber glass dropper bottle driven by **GSAP ScrollTrigger** and **Lenis** smooth inertial scrolling, with **English / Français / العربية (RTL)** language switching.

## Tech Stack
- **Vite** (Vanilla HTML / CSS / ES Modules — no heavy UI framework)
- **Three.js** (Procedural `LatheGeometry` amber glass body with `MeshPhysicalMaterial`, `InstancedMesh` ribbed rubber dropper cap, `CylinderGeometry` wrap-around label, `RoomEnvironment` studio lighting + contact shadow)
- **GSAP + ScrollTrigger** (Single scrubbed timeline controlling bottle rotation, horizontal movement, scale, tilt, and section reveals)
- **Lenis** (Smooth inertial scroll synced with ScrollTrigger via `gsap.ticker`)

## Project Structure
```text
├── assets/
│   ├── bottle-front.png     # Original front reference photo (AND2 emblem)
│   ├── bottle-back.png      # Original side/ONSA reference photo
│   └── label.png            # Seamless 2048×640 wrap-around texture (front → side → back → side)
├── scripts/
│   └── build-label.mjs      # Optional script to regenerate assets/label.png from bottle photos
├── src/
│   ├── bottleScene.js       # Procedural Three.js 3D bottle, studio lights, idle float & shadow
│   ├── i18n.js              # EN / FR / العربية (RTL) copy dictionary
│   ├── main.js              # Lenis + GSAP ScrollTrigger timeline, text reveals & order controls
│   └── style.css            # Earthy forest-green, cream & amber responsive design + RTL support
├── index.html
├── vite.config.js
└── package.json
```

## How to Run Locally

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start the Vite dev server**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (default: `http://localhost:5173`).
3. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

## How to Swap `label.png`

The 3D bottle loads its wrap-around texture directly from **`/assets/label.png`** (imported in `src/bottleScene.js`).

### Option 1 — Replace `/assets/label.png` directly (Fastest)
1. Prepare a flat rectangular wrap-around label image (recommended **`2048 × 640 px`** PNG, aspect ratio `~3.2 : 1`) arranged left-to-right in 4 equal 512 px panels:
   - `0–512 px`: **Front** (AND2 logo — displayed first in Section 1)
   - `512–1024 px`: **Side** (`100% منتوج طبيعي` + rosemary sprig + ONSA `PAR.18.27.26`)
   - `1024–1536 px`: **Back** (`زيت أزير / Rosemary oil`)
   - `1536–2048 px`: **Side**
2. Overwrite `/assets/label.png` with your new file.
3. Vite automatically hot-reloads the new texture in `npm run dev`, and bundles it on `npm run build`.
4. If your new texture places the **Front** panel at `x = 0` instead of centered at `x = 256` (`u = 0.125`), adjust `labelTexture.offset.set(0.125, 0)` in `src/bottleScene.js`.

### Option 2 — Regenerate `/assets/label.png` from bottle photos
If you update `assets/bottle-front.png` or `assets/bottle-back.png` (or add a 3rd photo and plug it into Panel 2), run:
```bash
node scripts/build-label.mjs
```
*(Requires `sharp`, installable via `npm install --no-save sharp`.)*

## Customizing Copy & WhatsApp Number
- **WhatsApp phone number & bottle price**: edit `WHATSAPP_NUMBER` and `UNIT_PRICE_MAD` at the top of `src/main.js`.
- **Benefits & multilingual text**: edit `src/i18n.js` (`en`, `fr`, `ar`).
