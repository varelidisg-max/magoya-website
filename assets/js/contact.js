/* =============================================================
   MAGOYA — contact.js
   Progressive enhancement for the contact form. HTML5 validation
   does the heavy lifting; this only guards against submitting to a
   placeholder Formspree endpoint. Degrades cleanly without JS.
   ============================================================= */
const form = document.getElementById('contact-form');

if (form){
  const note = form.querySelector('.form__note');
  const notConnected = /XXXX/.test(form.getAttribute('action') || '');

  form.addEventListener('submit', (e) => {
    // Let the browser run native validation first.
    if (!form.checkValidity()) return;
    if (notConnected){
      e.preventDefault();
      if (note){
        note.textContent = 'Thanks! This form isn’t connected yet — please call us at (845) 469-7874 and we’ll take care of you.';
        note.classList.add('amber');
      }
    }
  });
}
