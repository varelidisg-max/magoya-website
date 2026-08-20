/* =============================================================
   MAGOYA — about.js
   Story-scroll (rotate + pin) for the About page, reusing the
   same technique as home.js. Reduced-motion → plain stacked flow.
   Classic script: gsap / ScrollTrigger / prefersReducedMotion come from
   main.js via the shared global scope (loaded before this file).
   ============================================================= */

if (gsap && ScrollTrigger && !prefersReducedMotion){
  gsap.registerPlugin(ScrollTrigger);

  const sections = gsap.utils.toArray('[data-flow-section]');
  sections.forEach((section, i) => {
    const inner = section.querySelector('.flow-inner');
    gsap.set(section, { zIndex: i + 1 });

    if (i > 0 && inner){
      gsap.fromTo(inner,
        { rotation: 30, transformOrigin: 'bottom left' },
        {
          rotation: 0, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 25%', scrub: true },
        }
      );
    }
    if (i < sections.length - 1){
      ScrollTrigger.create({
        trigger: section, start: 'bottom bottom', end: 'bottom top',
        pin: true, pinSpacing: false,
      });
    }
  });

  ScrollTrigger.refresh();
}
