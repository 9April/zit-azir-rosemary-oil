/**
 * src/main.js
 * Wires together:
 *  - Three.js procedural 3D amber bottle scene (src/bottleScene.js)
 *  - Lenis smooth inertial scrolling synced with GSAP ScrollTrigger
 *  - Single scrubbed GSAP timeline rotating/translating/scaling/tilting the bottle
 *    across About Us (Front) -> Ingredients (Side/Back, opposite side) -> Contact (Finish rotation + slight zoom)
 *  - ScrollTrigger text fade/slide reveals
 *  - EN / FR / العربية (RTL) language switcher with dynamic bottle mirroring
 *  - Interactive quantity & WhatsApp / direct inquiry order actions
 */

import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initBottleScene } from './bottleScene.js';
import { TRANSLATIONS } from './i18n.js';

gsap.registerPlugin(ScrollTrigger);

// Replace with Coopérative AND2's live WhatsApp Business phone number
const WHATSAPP_NUMBER = '212600000000';
const UNIT_PRICE_MAD = 120;

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersReducedMotion = reducedMotionQuery.matches;

let currentLang = 'ar';
let orderQty = 1;
let bottleTimeline = null;

/* ============================================================================
   1. INITIALIZE 3D BOTTLE CANVAS
   ============================================================================ */
const canvas = document.getElementById('bottle-canvas');
const bottleApp = initBottleScene(canvas, { reducedMotion: prefersReducedMotion });
const { bottleGroup } = bottleApp;

/* ============================================================================
   2. LENIS SMOOTH INERTIAL SCROLLING SYNCED WITH GSAP SCROLLTRIGGER
   ============================================================================ */
let lenis = null;

if (!prefersReducedMotion) {
  lenis = new Lenis({
    duration: 1.18,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4
  });

  // Keep GSAP ScrollTrigger 100% in sync with Lenis virtual scroll position
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// Smooth anchor links for header navigation & CTAs
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    e.preventDefault();

    if (lenis) {
      lenis.scrollTo(targetEl, { offset: 0, duration: 1.25 });
    } else {
      targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });
});

/* ============================================================================
   3. SINGLE GSAP TIMELINE SCRUBBED BY SCROLLTRIGGER
   - Desktop LTR:
       Section 1 (About Us)   : bottle RIGHT (+X), FRONT label (rotY = 0)
       Section 2 (Ingredients): bottle slides LEFT (-X), rotates ~180° (shows SIDE/BACK)
       Section 3 (Contact)    : bottle glides RIGHT (+X), finishes rotation (~360° / 345°), slight zoom in
   - Desktop RTL (Arabic): X positions automatically mirror so bottle stays opposite text!
   - Mobile (<= 900px): bottle stays centered (x = 0), scaled smaller in upper stage, same rotation logic!
   - Reduced Motion: shortened rotation range, no tilt overshoot
   ============================================================================ */
function buildBottleScrollTimeline() {
  if (bottleTimeline) {
    if (bottleTimeline.scrollTrigger) bottleTimeline.scrollTrigger.kill();
    bottleTimeline.kill();
    bottleTimeline = null;
  }

  const isMobile = window.innerWidth <= 900;
  const isRtl = document.documentElement.dir === 'rtl';
  const sideSign = isRtl ? -1 : 1; // LTR starts bottle on +X (right); RTL starts on -X (left)

  // Responsive horizontal & vertical placement
  const desktopOffsetX = Math.min(1.62, Math.max(1.18, window.innerWidth / 880));
  const xSec1 = isMobile ? 0 : desktopOffsetX * sideSign;
  const xSec2 = isMobile ? 0 : -desktopOffsetX * sideSign;
  const xSec3 = isMobile ? 0 : desktopOffsetX * 0.92 * sideSign;

  const yBase = isMobile ? 0.88 : 0.04;
  const baseScale = isMobile ? 0.68 : 1.02;
  const zoomScale = isMobile ? 0.78 : 1.17;

  // Rotation angles (radians):
  // 0 = Front (AND2 logo)
  // -Math.PI * 0.85 (~-153°) showcases the Side (100% Natural + Rosemary + ONSA) turning seamlessly into the Back (زيت أزير / Rosemary oil)
  // -Math.PI * 1.92 (~-346°) completes a full revolution with a refined 3/4 front finish
  const rotSec1 = 0;
  const rotSec2 = prefersReducedMotion ? -Math.PI * 0.65 : -Math.PI * 0.88;
  const rotSec3 = prefersReducedMotion ? -Math.PI * 1.15 : -Math.PI * 1.94;

  const tilt1 = prefersReducedMotion ? 0 : -0.05 * sideSign;
  const tilt2 = prefersReducedMotion ? 0 : 0.075 * sideSign;
  const tilt3 = prefersReducedMotion ? 0 : -0.035 * sideSign;

  // Set initial resting pose (Section 1 — About Us)
  gsap.set(bottleGroup.position, { x: xSec1, y: yBase, z: 0 });
  gsap.set(bottleGroup.rotation, { x: 0, y: rotSec1, z: tilt1 });
  gsap.set(bottleGroup.scale, { x: baseScale, y: baseScale, z: baseScale });

  const mainTrack = document.getElementById('scroll-track');

  // ONE master scrubbed timeline across the whole page
  bottleTimeline = gsap.timeline({
    defaults: { ease: 'power2.inOut', duration: 1 },
    scrollTrigger: {
      trigger: mainTrack,
      start: 'top top',
      end: 'bottom bottom',
      scrub: prefersReducedMotion ? 0.35 : 1,
      invalidateOnRefresh: true
    }
  });

  // Phase 1 -> 2 (About Us -> Ingredients):
  // Rotate smoothly (~160°-180° showing Side ONSA/rosemary & Back Arabic label) and slide to opposite side
  bottleTimeline
    .to(bottleGroup.rotation, { y: rotSec2, z: tilt2 }, 0)
    .to(bottleGroup.position, { x: xSec2, y: isMobile ? 0.84 : -0.02 }, 0)
    .to(bottleGroup.scale, { x: baseScale * 1.04, y: baseScale * 1.04, z: baseScale * 1.04 }, 0);

  // Phase 2 -> 3 (Ingredients -> Contact / Order):
  // Finish rotation toward 360°, glide back opposite the Order panel, and gently zoom in
  bottleTimeline
    .to(bottleGroup.rotation, { y: rotSec3, z: tilt3 }, 1)
    .to(bottleGroup.position, { x: xSec3, y: isMobile ? 0.78 : -0.04 }, 1)
    .to(bottleGroup.scale, { x: zoomScale, y: zoomScale, z: zoomScale }, 1);
}

/* ============================================================================
   4. SCROLLTRIGGER TEXT REVEALS & ACTIVE NAV HIGHLIGHTING
   ============================================================================ */
function initTextAnimations() {
  const revealBlocks = gsap.utils.toArray('.reveal-block');

  revealBlocks.forEach((block) => {
    if (prefersReducedMotion) {
      gsap.set(block, { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      block,
      { opacity: 0, y: 34 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: block,
          start: 'top 84%',
          end: 'top 52%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Highlight active navigation link per section
  const sections = ['about', 'ingredients', 'contact'];
  const navLinks = document.querySelectorAll('.nav-links a');

  sections.forEach((id) => {
    const secEl = document.getElementById(id);
    if (!secEl) return;

    ScrollTrigger.create({
      trigger: secEl,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: ({ isActive }) => {
        if (!isActive) return;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  });

  // Subtle header surface backdrop once user starts scrolling
  const header = document.getElementById('site-header');
  ScrollTrigger.create({
    start: 'top -40',
    onUpdate: (self) => {
      header?.classList.toggle('is-scrolled', self.scroll() > 36);
    }
  });
}

/* ============================================================================
   5. MULTILINGUAL TOGGLE (EN / FR / العربية RTL)
   ============================================================================ */
function applyLanguage(langCode) {
  const dict = TRANSLATIONS[langCode] || TRANSLATIONS.en;
  currentLang = langCode;

  document.documentElement.lang = dict.lang;
  document.documentElement.dir = dict.dir;
  document.title = dict.title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === langCode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Rebuild ScrollTrigger bottle X-mirroring cleanly when switching LTR <-> RTL
  buildBottleScrollTimeline();
  ScrollTrigger.refresh();
  updateOrderSummary();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.lang);
  });
});

/* ============================================================================
   6. INTERACTIVE ORDER QUANTITY, WHATSAPP CTA & INQUIRY FORM
   ============================================================================ */
const qtyDisplay = document.getElementById('order-qty-value');
const priceDisplay = document.getElementById('order-price-total');
const whatsappBtn = document.getElementById('whatsapp-order-btn');
const toggleFormBtn = document.getElementById('toggle-inquiry-btn');
const inquiryForm = document.getElementById('inquiry-form');
const formFeedback = document.getElementById('form-feedback');

function updateOrderSummary() {
  const total = orderQty * UNIT_PRICE_MAD;
  if (qtyDisplay) qtyDisplay.textContent = String(orderQty);

  if (priceDisplay) {
    priceDisplay.textContent =
      currentLang === 'ar' ? `${total} درهم` : `${total} MAD`;
  }

  if (whatsappBtn) {
    const name = document.getElementById('input-name')?.value.trim() || '';
    const city = document.getElementById('input-city')?.value.trim() || '';
    const lines = [
      'Salam / Hello Coopérative Forestière AND2,',
      'I would like to order 100% Pure Rosemary Essential Oil (15ml, ONSA PAR.18.27.26):',
      `- Quantity: ${orderQty}`,
      `- Estimated Total: ${total} MAD`
    ];
    if (name) lines.push(`- Name: ${name}`);
    if (city) lines.push(`- City: ${city}`);
    whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }
}

document.getElementById('qty-dec')?.addEventListener('click', () => {
  orderQty = Math.max(1, orderQty - 1);
  updateOrderSummary();
});

document.getElementById('qty-inc')?.addEventListener('click', () => {
  orderQty = Math.min(20, orderQty + 1);
  updateOrderSummary();
});

toggleFormBtn?.addEventListener('click', () => {
  if (!inquiryForm) return;
  const willOpen = inquiryForm.hasAttribute('hidden');
  if (willOpen) {
    inquiryForm.removeAttribute('hidden');
  } else {
    inquiryForm.setAttribute('hidden', '');
  }
  ScrollTrigger.refresh();
});

['input-name', 'input-city'].forEach((id) => {
  document.getElementById(id)?.addEventListener('input', updateOrderSummary);
});

inquiryForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const name = document.getElementById('input-name')?.value.trim();
  const phone = document.getElementById('input-phone')?.value.trim();
  const city = document.getElementById('input-city')?.value.trim();

  if (!name || !phone || !city) {
    if (formFeedback) {
      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback is-error';
      formFeedback.textContent = dict.formError;
    }
    return;
  }

  updateOrderSummary();
  if (formFeedback) {
    formFeedback.hidden = false;
    formFeedback.className = 'form-feedback is-success';
    formFeedback.textContent = dict.formSuccess;
  }
});

/* ============================================================================
   7. BOOTSTRAP & RESPONSIVE RESIZE DEBOUNCE
   ============================================================================ */
initTextAnimations();
applyLanguage('ar');

let resizeTimer = 0;
window.addEventListener(
  'resize',
  () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      buildBottleScrollTimeline();
      ScrollTrigger.refresh();
    }, 160);
  },
  { passive: true }
);
