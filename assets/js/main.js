/* =============================================================
   MAGOYA — global init (runs on every page)
   Lenis smooth scroll + GSAP wiring + navbar + mobile menu +
   scroll reveals. Respects prefers-reduced-motion.
   Loaded as a classic deferred script so it also works from file://:
     <script defer src="assets/js/main.js"></script>
   Depends on GSAP, ScrollTrigger and Lenis loaded (locally) before it.
   Top-level bindings below are shared with the per-page scripts through
   the global lexical environment (no ES modules → no file:// CORS).
   ============================================================= */

const prefersReducedMotion =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const gsap = window.gsap || null;
const ScrollTrigger = window.ScrollTrigger || null;

/* ---------- Lenis + GSAP ticker ---------- */
let lenis = null;

function initSmoothScroll(){
  if (prefersReducedMotion) return;                 // no Lenis, no pin, no rotation
  if (!window.Lenis || !gsap) return;

  lenis = new window.Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  if (ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
  }
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Navbar ---------- */
function initNavbar(){
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const isHome = navbar.dataset.transparent === 'true';
  const setSolid = () => {
    if (!isHome) return;                            // interior pages are always solid
    navbar.classList.toggle('navbar--solid', window.scrollY > 40);
  };
  if (isHome){
    setSolid();
    window.addEventListener('scroll', setSolid, { passive:true });
  } else {
    navbar.classList.add('navbar--solid');
  }

  /* Mobile menu toggle */
  const burger = navbar.querySelector('.navbar__burger');
  const menu = document.querySelector('.mobile-menu');
  if (burger && menu){
    const links = menu.querySelectorAll('li');
    const setStagger = (open) => {
      links.forEach((li, i) => {
        li.style.transitionDelay = open ? `${i * 50}ms` : '0ms';
      });
    };
    const toggle = (force) => {
      const open = force ?? !menu.classList.contains('open');
      menu.classList.toggle('open', open);
      navbar.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      setStagger(open);
      if (lenis){ open ? lenis.stop() : lenis.start(); }
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => toggle());
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
    // close when resizing up to desktop
    window.matchMedia('(min-width:1024px)').addEventListener('change', (e) => { if (e.matches) toggle(false); });
  }
}

/* ---------- Anchor smooth scroll (delegate to Lenis) ---------- */
function initAnchors(){
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const cs = getComputedStyle(target);
      const sm = parseFloat(cs.scrollMarginTop) || 80;
      if (lenis) lenis.scrollTo(target, { offset: -sm });
      else target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block:'start' });
    });
  });
}

/* ---------- Scroll reveals (.reveal → .is-visible) ---------- */
function initReveals(){
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (prefersReducedMotion){
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting){
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add('is-visible');
        io.unobserve(el);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ---------- Lucide icons ---------- */
function initIcons(){
  if (window.lucide && typeof window.lucide.createIcons === 'function'){
    window.lucide.createIcons();
  }
}

/* ---------- Boot ---------- */
function boot(){
  initSmoothScroll();
  initNavbar();
  initAnchors();
  initReveals();
  initIcons();
  // Let page-specific modules refresh once everything is measured.
  if (ScrollTrigger && !prefersReducedMotion){
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }
}

if (document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
