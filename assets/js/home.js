/* =============================================================
   MAGOYA — home.js
   Story-scroll (rotate + pin), signature parallax, gallery strip.
   Runs only on index.html. Reduced-motion → plain stacked layout.
   Classic script: gsap / ScrollTrigger / prefersReducedMotion come from
   main.js via the shared global scope (loaded before this file).
   ============================================================= */

if (gsap && ScrollTrigger && !prefersReducedMotion){
  gsap.registerPlugin(ScrollTrigger);

  /* ---- Story-scroll: sections rotate up and pin (brief 6.1) ---- */
  const sections = gsap.utils.toArray('[data-flow-section]');
  sections.forEach((section, i) => {
    const inner = section.querySelector('.flow-inner');
    gsap.set(section, { zIndex: i + 1 });

    if (i > 0 && inner){
      gsap.fromTo(inner,
        { rotation: 30, transformOrigin: 'bottom left' },
        {
          rotation: 0, ease: 'none',
          scrollTrigger: {
            trigger: section, start: 'top bottom', end: 'top 25%', scrub: true,
          },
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

  /* ---- Signature dishes: light parallax on images (brief 6.2) ---- */
  gsap.utils.toArray('.sig-card__media img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -8 }, {
      yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: img.closest('.sig-card'), start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  /* ---- Gallery strip: horizontal drift tied to vertical scroll (brief 6.3) ---- */
  const track = document.querySelector('.strip-track');
  if (track){
    gsap.to(track, {
      x: () => -(track.scrollWidth - track.parentElement.clientWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: '.gallery-strip', start: 'top 80%', end: 'bottom top',
        scrub: 0.6, invalidateOnRefresh: true,
      },
    });
  }

  ScrollTrigger.refresh();
}
