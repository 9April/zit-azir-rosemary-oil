/**
 * src/bottleScene.js
 * Photorealistic procedural 15ml Moroccan Rosemary Essential Oil dropper bottle in Three.js.
 *
 * Upgrades:
 *  1. PMREMGenerator + RoomEnvironment enhanced with studio softboxes & dark negative-fill
 *     flags for authentic dark-amber glass edge silhouettes + ACESFilmicToneMapping.
 *  2. Beer-Lambert volume-absorption amber glass (MeshPhysicalMaterial, transmission 0.96,
 *     attenuationColor 0x5c2204, ior 1.52, clearcoat 1.0, DoubleSide) on a thick-base
 *     (~0.18 units) hollow-walled LatheGeometry silhouette with rounded glass neck collar.
 *  3. Visible internal translucent glass pipette tube + deep amber essential oil volume
 *     (color 0x3b1502, transmission 0.75, ior 1.47, roughness 0.05) up to the shoulder line.
 *  4. Semi-gloss hard plastic collar (roughness 0.25, 0x141414) with 64 fine vertical ribs,
 *     distinct from the taller waist-tapered matte rubber bulb (roughness 0.55, 0x1c1c1e).
 *  5. Satin/matte wrap-around paper label (/assets/label.png, roughness 0.65, metalness 0.02)
 *     aligned strictly to the straight cylindrical bottle wall.
 *  6. Zero point lights — soft RectAreaLight softboxes + directional lights + grounded
 *     radial contact shadow plane (depthWrite: false) on a transparent canvas.
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import labelUrl from '../assets/label.png';

/**
 * Generates a studio PMREM environment map built from Three.js RoomEnvironment
 * augmented with vertical studio strip softboxes and dark negative-fill side flags
 * so glass edges pick up realistic dark-amber silhouettes instead of washed-out gray.
 */
function createStudioEnvironment(renderer) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const envScene = new RoomEnvironment();

  // Dark matte negative-fill flags on left & right flanks for crisp dark glass edge rims
  const negFillMat = new THREE.MeshBasicMaterial({ color: 0x050302, side: THREE.DoubleSide });
  const leftFlag = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 11), negFillMat);
  leftFlag.position.set(-5.2, 0.5, 1.2);
  leftFlag.rotation.y = Math.PI * 0.44;
  envScene.add(leftFlag);

  const rightFlag = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 11), negFillMat);
  rightFlag.position.set(5.2, 0.5, 1.2);
  rightFlag.rotation.y = -Math.PI * 0.44;
  envScene.add(rightFlag);

  // Soft vertical studio strip-box highlights reflected cleanly down the glass shoulder & base
  const keyStripMat = new THREE.MeshBasicMaterial({ color: 0xfff6e9, side: THREE.DoubleSide });
  const keyStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 7.5), keyStripMat);
  keyStrip.position.set(-2.9, 1.4, 4.6);
  keyStrip.lookAt(0, 0, 0);
  envScene.add(keyStrip);

  const rimStripMat = new THREE.MeshBasicMaterial({ color: 0xffd7a3, side: THREE.DoubleSide });
  const rimStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 6.8), rimStripMat);
  rimStrip.position.set(3.2, 1.2, -4.0);
  rimStrip.lookAt(0, 0, 0);
  envScene.add(rimStrip);

  const envRT = pmremGenerator.fromScene(envScene, 0.035);
  pmremGenerator.dispose();
  envScene.dispose();

  return envRT;
}

/**
 * Generates a soft, grounded radial contact shadow texture (depthWrite: false)
 * with a tight ambient-occlusion core directly under the glass base rim plus
 * a faint warm amber caustic glow.
 */
function createContactShadowTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;

  // Tight grounded core shadow + gradual studio penumbra falloff
  const coreGrad = ctx.createRadialGradient(cx, cx, 4, cx, cx, cx * 0.96);
  coreGrad.addColorStop(0.0,  'rgba(18, 16, 12, 0.56)');
  coreGrad.addColorStop(0.28, 'rgba(22, 18, 13, 0.36)');
  coreGrad.addColorStop(0.55, 'rgba(32, 22, 14, 0.14)');
  coreGrad.addColorStop(0.80, 'rgba(84, 40, 12, 0.04)');
  coreGrad.addColorStop(1.0,  'rgba(18, 16, 12, 0.00)');
  ctx.fillStyle = coreGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle warm refracted amber caustic offset slightly toward the fill side
  const causticGrad = ctx.createRadialGradient(cx + 14, cx + 6, 2, cx + 14, cx + 6, cx * 0.52);
  causticGrad.addColorStop(0.0, 'rgba(176, 86, 22, 0.22)');
  causticGrad.addColorStop(0.6, 'rgba(140, 62, 14, 0.08)');
  causticGrad.addColorStop(1.0, 'rgba(140, 62, 14, 0.00)');
  ctx.fillStyle = causticGrad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds the procedural 15ml amber glass bottle assembly.
 * Returns { root, bottleGroup, floatRig, contactShadow, baseFloatY, baseHalfHeight }
 * keeping the exact transform interface consumed by GSAP ScrollTrigger in src/main.js.
 */
function createBottleAssembly(renderer) {
  const root = new THREE.Group();

  // `bottleGroup` is controlled exclusively by GSAP ScrollTrigger (position, rotation, scale)
  // `floatRig` layers the subtle idle sin-wave float & pointer micro-parallax non-destructively
  const bottleGroup = new THREE.Group();
  const floatRig = new THREE.Group();
  bottleGroup.add(floatRig);
  root.add(bottleGroup);

  /* =========================================================================
     1. THICK-BASE AMBER GLASS BODY (LatheGeometry + Beer-Lambert Absorption)
     Slimmed radial profile (0.82x) matching the tall, slender 15ml bottle silhouette.
     Outer wall straight cylinder: y = -1.20 to y = +0.18 (r = 0.5576)
     Solid refractive glass base thickness: ~0.18 units (-1.36 outer to -1.18 inner)
     ========================================================================= */
  const R_SCALE = 0.82;
  const BODY_RADIUS = 0.680 * R_SCALE; // 0.5576 (diameter 1.1152; slender ~3.24:1 H/D)

  const glassPoints = [
    // Outer bottom punt & ground contact rim
    new THREE.Vector2(0.000 * R_SCALE, -1.335),
    new THREE.Vector2(0.360 * R_SCALE, -1.342),
    new THREE.Vector2(0.555 * R_SCALE, -1.360), // outer base contact ring
    new THREE.Vector2(0.625 * R_SCALE, -1.348),
    new THREE.Vector2(0.662 * R_SCALE, -1.305), // bottom bevel heel
    new THREE.Vector2(0.678 * R_SCALE, -1.245),
    new THREE.Vector2(BODY_RADIUS,     -1.200), // straight cylindrical wall start

    // Strictly straight cylindrical wall (label zone)
    new THREE.Vector2(BODY_RADIUS,      0.180), // straight cylindrical wall end

    // Smooth pharmaceutical bottle shoulder
    new THREE.Vector2(0.674 * R_SCALE,  0.255),
    new THREE.Vector2(0.646 * R_SCALE,  0.340),
    new THREE.Vector2(0.585 * R_SCALE,  0.430),
    new THREE.Vector2(0.490 * R_SCALE,  0.515),
    new THREE.Vector2(0.395 * R_SCALE,  0.578),
    new THREE.Vector2(0.352 * R_SCALE,  0.618), // neck base

    // Rounded glass neck collar directly beneath the dropper cap
    new THREE.Vector2(0.348 * R_SCALE,  0.655),
    new THREE.Vector2(0.388 * R_SCALE,  0.682),
    new THREE.Vector2(0.402 * R_SCALE,  0.712), // collar bead peak
    new THREE.Vector2(0.390 * R_SCALE,  0.742),
    new THREE.Vector2(0.354 * R_SCALE,  0.766),
    new THREE.Vector2(0.346 * R_SCALE,  0.805), // upper neck rim inside cap

    // Inner glass wall (forming real wall thickness & ~0.18-unit thick refractive base)
    new THREE.Vector2(0.285 * R_SCALE,  0.805),
    new THREE.Vector2(0.292 * R_SCALE,  0.615),
    new THREE.Vector2(0.440 * R_SCALE,  0.485),
    new THREE.Vector2(0.585 * R_SCALE,  0.340),
    new THREE.Vector2(0.620 * R_SCALE,  0.180),
    new THREE.Vector2(0.620 * R_SCALE, -1.110),
    new THREE.Vector2(0.595 * R_SCALE, -1.162),
    new THREE.Vector2(0.500 * R_SCALE, -1.180), // inner floor (~0.18 units above outer -1.360)
    new THREE.Vector2(0.220 * R_SCALE, -1.175),
    new THREE.Vector2(0.000 * R_SCALE, -1.168)
  ];

  const glassGeo = new THREE.LatheGeometry(glassPoints, 96);
  glassGeo.computeVertexNormals();

  const amberGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    attenuationColor: new THREE.Color(0x5c2204),
    attenuationDistance: 0.45,
    transmission: 0.96,
    ior: 1.52,
    thickness: 0.35,
    roughness: 0.06,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.25,
    side: THREE.DoubleSide
  });

  const glassMesh = new THREE.Mesh(glassGeo, amberGlassMat);
  glassMesh.renderOrder = 3;
  floatRig.add(glassMesh);

  /* =========================================================================
     2. INNER ESSENTIAL OIL VOLUME & VISIBLE INTERNAL GLASS PIPETTE TUBE
     ========================================================================= */
  // Oil volume fills from inner glass floor (-1.17) cleanly up to the shoulder line (+0.34)
  // with a subtle concave liquid meniscus at the top surface
  const oilPoints = [
    new THREE.Vector2(0.000 * R_SCALE, -1.164),
    new THREE.Vector2(0.575 * R_SCALE, -1.158),
    new THREE.Vector2(0.608 * R_SCALE, -1.105),
    new THREE.Vector2(0.608 * R_SCALE,  0.180),
    new THREE.Vector2(0.595 * R_SCALE,  0.275),
    new THREE.Vector2(0.562 * R_SCALE,  0.348), // capillary meniscus wall rise
    new THREE.Vector2(0.495 * R_SCALE,  0.336),
    new THREE.Vector2(0.000 * R_SCALE,  0.332)  // liquid top center at shoulder line
  ];
  const oilGeo = new THREE.LatheGeometry(oilPoints, 64);
  oilGeo.computeVertexNormals();

  const oilMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x3b1502),
    attenuationColor: new THREE.Color(0x280c01),
    attenuationDistance: 0.55,
    transmission: 0.75,
    ior: 1.47,
    thickness: 0.85,
    roughness: 0.05,
    metalness: 0.0,
    clearcoat: 0.6,
    clearcoatRoughness: 0.08,
    envMapIntensity: 0.95
  });

  const oilMesh = new THREE.Mesh(oilGeo, oilMat);
  oilMesh.renderOrder = 1;
  floatRig.add(oilMesh);

  // Subtle glossy surface highlight on the oil meniscus inside the amber shoulder
  const meniscusRingGeo = new THREE.RingGeometry(0.11 * R_SCALE, 0.555 * R_SCALE, 64);
  const meniscusRingMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x6e2a06),
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const meniscusRing = new THREE.Mesh(meniscusRingGeo, meniscusRingMat);
  meniscusRing.rotation.x = -Math.PI / 2;
  meniscusRing.position.y = 0.336;
  meniscusRing.renderOrder = 2;
  floatRig.add(meniscusRing);

  // Internal vertical translucent glass pipette tube extending from inside cap through neck & shoulder
  const pipetteGroup = new THREE.Group();

  // Outer pipette glass wall (alpha-blended specular glass so it reads cleanly inside the transmissive amber shoulder)
  const pipetteTubeGeo = new THREE.CylinderGeometry(0.072 * R_SCALE, 0.068 * R_SCALE, 1.96, 32, 1, true);
  const pipetteGlassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xf6d3a0),
    roughness: 0.06,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    envMapIntensity: 1.85,
    side: THREE.DoubleSide
  });
  const pipetteTube = new THREE.Mesh(pipetteTubeGeo, pipetteGlassMat);
  pipetteTube.position.y = -0.02; // spans from y = -1.00 up to y = +0.96 inside the cap
  pipetteTube.renderOrder = 2;
  pipetteGroup.add(pipetteTube);

  // Inner bore line of the glass pipette (creates realistic double-wall glass refraction edge)
  const pipetteInnerGeo = new THREE.CylinderGeometry(0.046 * R_SCALE, 0.044 * R_SCALE, 1.92, 24, 1, true);
  const pipetteInnerMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x2a1003),
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const pipetteInner = new THREE.Mesh(pipetteInnerGeo, pipetteInnerMat);
  pipetteInner.position.y = -0.02;
  pipetteInner.renderOrder = 2;
  pipetteGroup.add(pipetteInner);

  // Tapered pipette glass dropper tip at bottom
  const pipetteTipGeo = new THREE.CylinderGeometry(0.068 * R_SCALE, 0.032 * R_SCALE, 0.14, 24, 1, true);
  const pipetteTip = new THREE.Mesh(pipetteTipGeo, pipetteGlassMat);
  pipetteTip.position.y = -1.07;
  pipetteTip.renderOrder = 2;
  pipetteGroup.add(pipetteTip);

  // Subtle internal pipette collar ring inside the bottle neck
  const pipetteCollarGeo = new THREE.CylinderGeometry(0.115 * R_SCALE, 0.082 * R_SCALE, 0.14, 28);
  const pipetteCollar = new THREE.Mesh(pipetteCollarGeo, pipetteGlassMat);
  pipetteCollar.position.y = 0.72;
  pipetteCollar.renderOrder = 2;
  pipetteGroup.add(pipetteCollar);

  floatRig.add(pipetteGroup);

  /* =========================================================================
     3. WRAP-AROUND LABEL (Satin/Matte Paper Strictly on Straight Cylinder Wall)
     Radius = BODY_RADIUS + 0.004 (0.5616) -> zero z-fighting, zero gap.
     Circumference = 3.529; height = 1.28 -> front AND2 circular emblem maps at
     99.7% true 1:1 circular aspect ratio (zero horizontal squishing).
     ========================================================================= */
  const LABEL_RADIUS = BODY_RADIUS + 0.004;
  const labelGeo = new THREE.CylinderGeometry(LABEL_RADIUS, LABEL_RADIUS, 1.28, 96, 1, true);

  const textureLoader = new THREE.TextureLoader();
  const labelTexture = textureLoader.load(labelUrl);
  labelTexture.colorSpace = THREE.SRGBColorSpace;
  labelTexture.wrapS = THREE.RepeatWrapping;
  labelTexture.wrapT = THREE.ClampToEdgeWrapping;
  labelTexture.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  // Offset u by +0.125 so Panel 0 (Front AND2 logo, centered at u=0.125 in label.png)
  // aligns dead-center along +Z (facing the camera) when bottleGroup.rotation.y === 0.
  labelTexture.offset.set(0.125, 0);

  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTexture,
    roughness: 0.65,
    metalness: 0.02,
    envMapIntensity: 0.55,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });

  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = -0.51;
  labelMesh.renderOrder = 4;
  floatRig.add(labelMesh);

  /* =========================================================================
     4. SEMI-GLOSS RIBBED HARD PLASTIC COLLAR (~64 FINE RIBS) +
        TALLER WAIST-TAPERED MATTE DARK RUBBER DROPPER BULB
     ========================================================================= */
  const capGroup = new THREE.Group();

  // Semi-gloss hard plastic material for the threaded collar (roughness 0.25, color 0x141414)
  const collarPlasticMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x141414),
    roughness: 0.25,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.05
  });

  // Main collar shell (y = 0.775 to y = 1.335), scaled proportionally to slimmed neck
  const capBodyGeo = new THREE.CylinderGeometry(0.410 * R_SCALE, 0.420 * R_SCALE, 0.56, 72);
  const capBodyMesh = new THREE.Mesh(capBodyGeo, collarPlasticMat);
  capBodyMesh.position.y = 1.055;
  capGroup.add(capBodyMesh);

  // Clean bottom skirt rim resting neatly above the rounded glass neck collar
  const capBottomRimGeo = new THREE.TorusGeometry(0.418 * R_SCALE, 0.014 * R_SCALE, 14, 72);
  const capBottomRim = new THREE.Mesh(capBottomRimGeo, collarPlasticMat);
  capBottomRim.rotation.x = Math.PI / 2;
  capBottomRim.position.y = 0.780;
  capGroup.add(capBottomRim);

  // Stepped top shoulder bevel of the hard plastic cap
  const capTopBevelGeo = new THREE.CylinderGeometry(0.328 * R_SCALE, 0.410 * R_SCALE, 0.055, 72);
  const capTopBevel = new THREE.Mesh(capTopBevelGeo, collarPlasticMat);
  capTopBevel.position.y = 1.362;
  capGroup.add(capTopBevel);

  // Subtle recessed ring separating plastic cap top from the rubber bulb seat
  const capSeatGeo = new THREE.TorusGeometry(0.328 * R_SCALE, 0.011 * R_SCALE, 12, 64);
  const capSeat = new THREE.Mesh(capSeatGeo, collarPlasticMat);
  capSeat.rotation.x = Math.PI / 2;
  capSeat.position.y = 1.388;
  capGroup.add(capSeat);

  // 64 fine, densely spaced vertical ribs (single InstancedMesh draw call)
  const ribCount = 64;
  const ribGeo = new THREE.CylinderGeometry(0.0085 * R_SCALE, 0.0092 * R_SCALE, 0.515, 6);
  const ribMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x161617),
    roughness: 0.25,
    metalness: 0.05,
    clearcoat: 0.35,
    clearcoatRoughness: 0.20,
    envMapIntensity: 1.15
  });
  const ribsMesh = new THREE.InstancedMesh(ribGeo, ribMat, ribCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < ribCount; i++) {
    const theta = (i / ribCount) * Math.PI * 2;
    const rad = 0.417 * R_SCALE;
    dummy.position.set(Math.sin(theta) * rad, 1.055, Math.cos(theta) * rad);
    dummy.rotation.set(0, theta, 0);
    dummy.updateMatrix();
    ribsMesh.setMatrixAt(i, dummy.matrix);
  }
  ribsMesh.instanceMatrix.needsUpdate = true;
  capGroup.add(ribsMesh);

  // Taller waist-tapered matte dark rubber dropper bulb (roughness 0.55, color 0x1c1c1e)
  const bulbPoints = [
    new THREE.Vector2(0.300 * R_SCALE, 1.375), // flared base seated in plastic collar
    new THREE.Vector2(0.292 * R_SCALE, 1.415),
    new THREE.Vector2(0.258 * R_SCALE, 1.485), // smooth inward waist taper
    new THREE.Vector2(0.232 * R_SCALE, 1.565), // slim waist contour
    new THREE.Vector2(0.226 * R_SCALE, 1.660),
    new THREE.Vector2(0.232 * R_SCALE, 1.775), // subtle ergonomic swell toward upper bulb
    new THREE.Vector2(0.236 * R_SCALE, 1.900),
    new THREE.Vector2(0.228 * R_SCALE, 2.015),
    new THREE.Vector2(0.200 * R_SCALE, 2.115), // dome start
    new THREE.Vector2(0.148 * R_SCALE, 2.192),
    new THREE.Vector2(0.080 * R_SCALE, 2.238),
    new THREE.Vector2(0.000 * R_SCALE, 2.252)  // smooth rounded apex
  ];
  const bulbGeo = new THREE.LatheGeometry(bulbPoints, 72);
  bulbGeo.computeVertexNormals();

  const rubberBulbMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1c1c1e),
    roughness: 0.55,
    metalness: 0.02,
    envMapIntensity: 0.55
  });
  const bulbMesh = new THREE.Mesh(bulbGeo, rubberBulbMat);
  capGroup.add(bulbMesh);

  floatRig.add(capGroup);

  // Center the complete bottle assembly vertically around y = 0
  // Outer bottom is at -1.360, top bulb apex is at +2.252 -> midpoint ≈ +0.446
  const baseFloatY = -0.42;
  const baseBottomLocalY = -1.360;
  floatRig.position.y = baseFloatY;

  /* =========================================================================
     5. GROUNDED SOFT RADIAL CONTACT SHADOW PLANE (depthWrite: false)
     Width scaled to match the slimmer bottle base radius.
     ========================================================================= */
  const shadowTex = createContactShadowTexture();
  const shadowSize = 2.25 * R_SCALE; // 1.845 matching slimmer base diameter
  const shadowGeo = new THREE.PlaneGeometry(shadowSize, shadowSize);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.92
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = baseFloatY + baseBottomLocalY - 0.015;
  contactShadow.renderOrder = 0;
  root.add(contactShadow);

  return {
    root,
    bottleGroup,
    floatRig,
    contactShadow,
    baseFloatY,
    shadowOffsetY: baseFloatY + baseBottomLocalY - 0.015
  };
}

/**
 * Initializes the full Three.js WebGL scene inside `canvas` with PMREM studio
 * reflections, RectAreaLight softboxes (no harsh point lights), transparent
 * background, resize handling, and idle float animation.
 */
export function initBottleScene(canvas, { reducedMotion = false } = {}) {
  RectAreaLightUniformsLib.init();

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    32,
    window.innerWidth / window.innerHeight,
    0.1,
    50
  );
  camera.position.set(0, 0.14, 8.35);
  camera.lookAt(0, -0.04, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0); // Transparent canvas over page background

  // Studio PMREM environment map (RoomEnvironment + softbox strips + negative-fill side contrast)
  const envRT = createStudioEnvironment(renderer);
  scene.environment = envRT.texture;

  /* =========================================================================
     SOFT STUDIO LIGHTING (Directional + RectAreaLight Softboxes — Zero PointLights)
     ========================================================================= */
  const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0x263429, 0.65);
  scene.add(hemiLight);

  // Soft studio key directional light (front-left elevated) — models cap ribs & satin label
  const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.45);
  keyLight.position.set(-4.6, 5.8, 5.8);
  scene.add(keyLight);

  // Gentle cool-cream fill directional light (opposite side, kept restrained for contrast)
  const fillLight = new THREE.DirectionalLight(0xf3f6f0, 0.62);
  fillLight.position.set(5.4, 2.2, 4.2);
  scene.add(fillLight);

  // Warm amber back-rim directional light — ignites translucent glass shoulders & internal pipette
  const rimLight = new THREE.DirectionalLight(0xffb563, 1.85);
  rimLight.position.set(2.2, 3.0, -5.6);
  scene.add(rimLight);

  // Tall vertical studio strip softbox (front-left) — crisp elongated glass reflection without dot artifacts
  const leftSoftbox = new THREE.RectAreaLight(0xfff8ef, 3.2, 2.2, 6.2);
  leftSoftbox.position.set(-4.2, 0.8, 4.8);
  leftSoftbox.lookAt(0, 0, 0);
  scene.add(leftSoftbox);

  // Warm golden back-right strip softbox — illuminates glass liquid depth & dark-amber edge transition
  const rightRimSoftbox = new THREE.RectAreaLight(0xffc988, 2.4, 1.8, 5.8);
  rightRimSoftbox.position.set(4.0, 0.6, -3.8);
  rightRimSoftbox.lookAt(0, 0, 0);
  scene.add(rightRimSoftbox);

  const assembly = createBottleAssembly(renderer);
  scene.add(assembly.root);

  // Track subtle pointer parallax (disabled when prefers-reduced-motion is active)
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const onPointerMove = (e) => {
    if (reducedMotion) return;
    pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  // Resize handler keeping aspect & pixelRatio capped at 2
  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', handleResize, { passive: true });

  // 60fps render loop (idle sin-wave float layered cleanly over GSAP ScrollTrigger state)
  const clock = new THREE.Clock();
  let animFrameId = 0;

  const render = () => {
    animFrameId = requestAnimationFrame(render);
    const elapsed = clock.getElapsedTime();

    // Smooth pointer parallax lerp
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    // Gentle idle vertical float (disabled under prefers-reduced-motion)
    const floatOffset = reducedMotion ? 0 : Math.sin(elapsed * 1.45) * 0.052;
    assembly.floatRig.position.y = assembly.baseFloatY + floatOffset;

    // Subtle pointer tilt layered on floatRig (leaving bottleGroup 100% owned by GSAP)
    if (!reducedMotion) {
      assembly.floatRig.rotation.x = pointer.y * 0.04;
      assembly.floatRig.rotation.y = pointer.x * 0.06;
    }

    // Grounded contact shadow tracks bottleGroup X, Y, and scale & breathes softly with float
    const s = assembly.bottleGroup.scale.x;
    assembly.contactShadow.position.x = assembly.bottleGroup.position.x;
    assembly.contactShadow.position.y =
      assembly.bottleGroup.position.y + assembly.shadowOffsetY * assembly.bottleGroup.scale.y;
    const shadowScale = s * (1 - floatOffset * 1.35);
    assembly.contactShadow.scale.set(shadowScale, shadowScale, 1);
    assembly.contactShadow.material.opacity = Math.max(0.68, Math.min(0.95, 0.90 - floatOffset * 1.6));

    renderer.render(scene, camera);
  };
  render();

  return {
    scene,
    camera,
    renderer,
    bottleGroup: assembly.bottleGroup,
    dispose() {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      envRT.dispose();
      renderer.dispose();
    }
  };
}
