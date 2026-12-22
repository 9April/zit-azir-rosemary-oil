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
const UNIT_PRICE_DH = 149;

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

  const mainTrack = document.getElementById('scroll-track');
  if (!mainTrack) return;

  const isMobile = window.innerWidth <= 900;
  const isRtl = document.documentElement.dir === 'rtl';
  // LTR: text starts left, so bottle's "opposite" start lane is +X (right).
  // RTL: text starts right, so bottle's "opposite" start lane is -X (left).
  const opp = isRtl ? -1 : 1;

  const desktopOffsetX = Math.min(1.66, Math.max(1.22, window.innerWidth / 860));
  const laneA = isMobile ? 0 : desktopOffsetX * opp;       // opposite start-column sections
  const laneB = isMobile ? 0 : -desktopOffsetX * opp;      // opposite flipped-column sections

  // On mobile: Hero bottle sits framed cleanly inside the top 43vh hero window (y ≈ +0.76),
  // then smoothly settles to exact viewport center (y ≈ 0.04) so it appears dead-center inside
  // each open transparent 48vh Bottle Window between solid cream content sheets!
  const yHero = isMobile ? 0.76 : 0.04;
  const yMid  = isMobile ? 0.04 : 0.00;
  const heroScale = isMobile ? 0.58 : 1.02;
  const baseScale = isMobile ? 0.64 : 1.02;
  const zoomScale = isMobile ? 0.72 : 1.16;

  const tiltA = prefersReducedMotion ? 0 : (isMobile ? -0.035 : -0.055 * opp);
  const tiltB = prefersReducedMotion ? 0 : (isMobile ?  0.040 :  0.065 * opp);

  const rotScale = prefersReducedMotion ? 0.45 : 1;
  const waypoints = [
    { id: 'about',       x: laneA,        y: yHero,        rotY:  0,                         rotZ: tiltA,        scale: heroScale },
    { id: 'reassurance', x: laneA,        y: yMid + 0.16,  rotY: -0.18 * Math.PI * rotScale, rotZ: tiltA * 0.7,  scale: baseScale },
    { id: 'benefits',    x: laneB,        y: yMid,         rotY: -0.92 * Math.PI * rotScale, rotZ: tiltB,        scale: baseScale * 1.02 },
    { id: 'quality',     x: laneA,        y: yMid,         rotY: -1.50 * Math.PI * rotScale, rotZ: tiltA,        scale: baseScale * 1.02 },
    { id: 'usage',       x: laneB,        y: yMid,         rotY: -1.78 * Math.PI * rotScale, rotZ: tiltB * 1.1,  scale: baseScale * 1.03 },
    { id: 'story',       x: laneA,        y: yMid,         rotY: -2.00 * Math.PI * rotScale, rotZ: tiltA,        scale: baseScale * 1.02 },
    { id: 'reviews',     x: laneB,        y: yMid,         rotY: -2.92 * Math.PI * rotScale, rotZ: tiltB,        scale: baseScale },
    { id: 'order',       x: laneA * 0.94, y: yMid,         rotY: -3.96 * Math.PI * rotScale, rotZ: tiltA * 0.6,  scale: zoomScale },
    { id: 'faq',         x: laneB,        y: yMid,         rotY: -4.42 * Math.PI * rotScale, rotZ: tiltB * 0.5,  scale: baseScale * 0.96 }
  ];

  // Measure each section's exact scroll progress (0..1) relative to #scroll-track:
  // - Desktop: center of the section so bottle glides cleanly into each opposite .bottle-spacer lane
  // - Mobile:  center of the section's open .bottle-spacer window so the bottle hits its exact
  //            rotation & scale right when that transparent window is centered on screen!
  const vh = window.innerHeight;
  const trackRectTop = mainTrack.getBoundingClientRect().top + window.scrollY;
  const maxScroll = Math.max(1, mainTrack.offsetHeight - vh);

  const measured = waypoints
    .map((wp, idx) => {
      const el = document.getElementById(wp.id);
      if (!el) return null;
      if (idx === 0) return { ...wp, p: 0 };

      const spacer = isMobile ? el.querySelector('.bottle-spacer') : null;
      const targetEl = spacer && spacer.offsetHeight > 0 ? spacer : el;
      const rect = targetEl.getBoundingClientRect();
      const absTop = rect.top + window.scrollY;
      const centerScrollY = (absTop - trackRectTop) + rect.height * 0.5 - vh * 0.5;
      const p = Math.max(0.02, Math.min(1, centerScrollY / maxScroll));
      return { ...wp, p };
    })
    .filter(Boolean);

  if (measured.length < 2) return;

  // Guarantee strictly increasing progress timestamps
  for (let i = 1; i < measured.length; i++) {
    if (measured[i].p <= measured[i - 1].p + 0.015) {
      measured[i].p = Math.min(1, measured[i - 1].p + 0.015);
    }
  }
  measured[measured.length - 1].p = 1;

  // Set exact Hero resting pose
  const first = measured[0];
  gsap.set(bottleGroup.position, { x: first.x, y: first.y, z: 0 });
  gsap.set(bottleGroup.rotation, { x: 0, y: first.rotY, z: first.rotZ });
  gsap.set(bottleGroup.scale, { x: first.scale, y: first.scale, z: first.scale });

  // ONE unified scrubbed GSAP timeline (total duration = 1.0 -> exact 1:1 scroll progress map!)
  bottleTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: mainTrack,
      start: 'top top',
      end: 'bottom bottom',
      scrub: prefersReducedMotion ? 0.35 : 0.9,
      invalidateOnRefresh: true
    }
  });

  // Add smooth segment tweens between exact measured section centers
  for (let i = 1; i < measured.length; i++) {
    const prev = measured[i - 1];
    const curr = measured[i];
    const segDur = Math.max(0.01, curr.p - prev.p);

    bottleTimeline.to(
      bottleGroup.position,
      { x: curr.x, y: curr.y, duration: segDur, ease: 'power2.inOut' },
      prev.p
    );
    bottleTimeline.to(
      bottleGroup.rotation,
      { y: curr.rotY, z: curr.rotZ, duration: segDur, ease: 'power2.inOut' },
      prev.p
    );
    bottleTimeline.to(
      bottleGroup.scale,
      { x: curr.scale, y: curr.scale, z: curr.scale, duration: segDur, ease: 'power2.inOut' },
      prev.p
    );
  }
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

  // Highlight active navigation link per section group
  const navTargets = [
    { ids: ['about', 'reassurance'], href: '#about' },
    { ids: ['benefits', 'quality', 'usage', 'story'], href: '#benefits' },
    { ids: ['reviews', 'order', 'faq'], href: '#order' }
  ];
  const navLinks = document.querySelectorAll('.nav-links a');

  navTargets.forEach(({ ids, href }) => {
    ids.forEach((id) => {
      const secEl = document.getElementById(id);
      if (!secEl) return;

      ScrollTrigger.create({
        trigger: secEl,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: ({ isActive }) => {
          if (!isActive) return;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === href);
          });
        }
      });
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
  const total = orderQty * UNIT_PRICE_DH;
  const totalMl = orderQty * 15;
  if (qtyDisplay) qtyDisplay.textContent = String(orderQty);

  if (priceDisplay) {
    priceDisplay.textContent =
      currentLang === 'ar' ? `${total} درهم - ${totalMl} مل` : `${total} DH — ${totalMl} ml`;
  }

  if (whatsappBtn) {
    const name = document.getElementById('input-name')?.value.trim() || '';
    const city = document.getElementById('input-city')?.value.trim() || '';
    const lines = [
      'Salam / Hello Coopérative Forestière AND2,',
      'I would like to order 100% Pure Rosemary Essential Oil (15ml, ONSA PAR.18.27.26):',
      `- Quantity: ${orderQty} (${totalMl} ml)`,
      `- Total (Delivery Included): ${total} DH`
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
   7. BOOTSTRAP, FAQ RESIZE SYNC & RESPONSIVE RESIZE DEBOUNCE
   ============================================================================ */
initTextAnimations();
applyLanguage('ar');

// Re-sync exact section offsets if user opens/closes any FAQ accordion item
document.querySelectorAll('.faq-item').forEach((item) => {
  item.addEventListener('toggle', () => {
    requestAnimationFrame(() => {
      buildBottleScrollTimeline();
      ScrollTrigger.refresh();
    });
  });
});

// Re-sync once Google Fonts finish loading (exact heading heights)
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    buildBottleScrollTimeline();
    ScrollTrigger.refresh();
  });
}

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
