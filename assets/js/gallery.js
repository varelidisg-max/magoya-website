/* =============================================================
   MAGOYA — gallery.js
   Accessible, dependency-free lightbox (no GSAP/Lenis required).
   Keyboard: Esc closes, ←/→ navigate, Tab is trapped inside.
   Focus moves to Close on open and returns to the opener on close.
   Classic script: `lenis` / `prefersReducedMotion` come from main.js via
   the shared global scope (loaded before this file).
   ============================================================= */

const box = document.getElementById('lightbox');
const items = [...document.querySelectorAll('.gallery-item')];

if (box && items.length){
  const imgEl = box.querySelector('.lightbox__img');
  const counterEl = box.querySelector('.lightbox__counter');
  const labelEl = box.querySelector('.lightbox__label');
  const btnClose = box.querySelector('.lightbox__close');
  const btnPrev = box.querySelector('.lightbox__prev');
  const btnNext = box.querySelector('.lightbox__next');

  // Each thumb carries the full-size src + label (alt of its own image).
  const slides = items.map((btn) => {
    const thumb = btn.querySelector('img');
    return { full: btn.dataset.full || thumb.src, label: thumb.alt || '' };
  });

  let index = 0;
  let opener = null;

  // Background landmarks hidden from AT while the dialog is open.
  const bgRegions = [
    document.getElementById('content'),
    document.querySelector('.navbar'),
    document.querySelector('.footer'),
  ].filter(Boolean);

  const render = () => {
    const s = slides[index];
    imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = 'assets/img/poster.jpg'; };
    imgEl.src = s.full;
    imgEl.alt = s.label;
    labelEl.textContent = s.label;
    counterEl.textContent = `${index + 1} / ${slides.length}`;
  };

  const open = (i, trigger) => {
    index = i; opener = trigger || null;
    render();
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    bgRegions.forEach((el) => el.setAttribute('inert', ''));
    if (lenis) lenis.stop();
    btnClose.focus();
  };

  const close = () => {
    box.hidden = true;
    document.body.style.overflow = '';
    bgRegions.forEach((el) => el.removeAttribute('inert'));
    if (lenis) lenis.start();
    if (opener && typeof opener.focus === 'function') opener.focus();
    opener = null;
  };

  const go = (dir) => {
    index = (index + dir + slides.length) % slides.length;
    render();
  };

  items.forEach((btn, i) => btn.addEventListener('click', () => open(i, btn)));
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => go(-1));
  btnNext.addEventListener('click', () => go(1));

  // Backdrop click (anywhere that isn't the figure or a control) closes.
  box.addEventListener('click', (e) => {
    if (!e.target.closest('.lightbox__figure, .lightbox__close, .lightbox__nav')) close();
  });

  // Keyboard handling only while open.
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape'){ e.stopPropagation(); close(); }
    else if (e.key === 'ArrowRight'){ go(1); }
    else if (e.key === 'ArrowLeft'){ go(-1); }
    else if (e.key === 'Tab'){
      // Trap focus among the three controls (Prev · Next · Close).
      const focusables = [btnPrev, btnNext, btnClose];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
      else if (!focusables.includes(document.activeElement)){ e.preventDefault(); first.focus(); }
    }
  });

  void prefersReducedMotion; // motion is handled in CSS via media query
}
