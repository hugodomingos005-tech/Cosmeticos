/* ================================================
   LUMIÈRE — Galeria JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Filter ---- */
  const filters = document.querySelectorAll('.gal-filter');
  const items   = document.querySelectorAll('.gal-item');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.dataset.gal;
      items.forEach(item => {
        item.classList.toggle('hidden', val !== 'all' && item.dataset.gal !== val);
      });
    });
  });

  /* ---- Lightbox ---- */
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose   = document.getElementById('lbClose');
  const lbPrev    = document.getElementById('lbPrev');
  const lbNext    = document.getElementById('lbNext');

  let openButtons = [];
  let currentIdx  = 0;

  const updateOpenButtons = () => {
    openButtons = Array.from(document.querySelectorAll('.gal-open')).filter(b => {
      return !b.closest('.gal-item').classList.contains('hidden');
    });
  };

  const openLightbox = (idx) => {
    updateOpenButtons();
    currentIdx = ((idx % openButtons.length) + openButtons.length) % openButtons.length;
    const btn  = openButtons[currentIdx];
    lbImg.src  = btn.dataset.src;
    lbImg.alt  = btn.dataset.caption || '';
    lbCaption.textContent = btn.dataset.caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 350);
  };

  document.querySelectorAll('.gal-open').forEach((btn, i) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateOpenButtons();
      const visIdx = openButtons.indexOf(btn);
      openLightbox(visIdx !== -1 ? visIdx : i);
    });
  });

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click',  () => openLightbox(currentIdx - 1));
  lbNext?.addEventListener('click',  () => openLightbox(currentIdx + 1));

  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  openLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
  });
});
