/* =============================================================
   MAGOYA — menu.js
   Sticky category nav scroll-spy: highlights the section in view
   and keeps the active chip scrolled into view on mobile.
   Pure IntersectionObserver — works with or without GSAP/Lenis.
   ============================================================= */

const track = document.querySelector('.menu-cats__track');
const sections = [...document.querySelectorAll('.menu-section')];
if (track && sections.length){
  const links = new Map(
    [...track.querySelectorAll('a')].map((a) => [a.getAttribute('href').slice(1), a])
  );

  let activeId = null;
  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;
    links.forEach((a) => a.classList.remove('active'));
    const link = links.get(id);
    if (!link) return;
    link.classList.add('active');
    // keep the active chip visible in the horizontal scroller (mobile)
    const tr = track.getBoundingClientRect();
    const lr = link.getBoundingClientRect();
    if (lr.left < tr.left || lr.right > tr.right){
      track.scrollTo({ left: track.scrollLeft + (lr.left - tr.left) - 24, behavior: 'smooth' });
    }
  };

  // Track which sections are intersecting; the topmost one wins.
  const visible = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
    });
    if (visible.size){
      const top = [...visible].sort((a, b) => a.offsetTop - b.offsetTop)[0];
      setActive(top.id);
    }
  }, {
    // account for fixed navbar (72px) + sticky category bar (~54px)
    rootMargin: '-130px 0px -55% 0px',
    threshold: 0,
  });
  sections.forEach((s) => io.observe(s));

  // Default to the first section before any scroll.
  setActive(sections[0].id);
}
