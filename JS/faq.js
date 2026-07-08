/* ================================================
   LUMIÈRE — FAQ JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Category switching ---- */
  const catBtns  = document.querySelectorAll('.faq-cat-btn');
  const groups   = document.querySelectorAll('.faq-group');

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      groups.forEach(g => {
        g.classList.toggle('active', g.dataset.cat === cat);
      });
    });
  });

  /* ---- Accordion ---- */
  document.querySelectorAll('.accordion-head').forEach(head => {
    head.addEventListener('click', () => {
      const accordion = head.closest('.accordion');
      const body      = accordion.querySelector('.accordion-body');
      const isOpen    = accordion.classList.contains('open');

      /* Close siblings */
      const siblings = accordion.closest('.faq-group').querySelectorAll('.accordion');
      siblings.forEach(a => {
        a.classList.remove('open');
        a.querySelector('.accordion-body').classList.remove('open');
      });

      if (!isOpen) {
        accordion.classList.add('open');
        body.classList.add('open');
      }
    });
  });

  /* ---- FAQ Search ---- */
  const searchInput = document.getElementById('faqSearch');
  searchInput?.addEventListener('input', debounce(() => {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
      /* Reset to first category */
      catBtns[0]?.click();
      return;
    }
    /* Show all groups and filter */
    groups.forEach(g => g.classList.remove('active'));
    catBtns.forEach(b => b.classList.remove('active'));

    let anyMatch = false;
    groups.forEach(g => {
      const accordions = g.querySelectorAll('.accordion');
      let groupHasMatch = false;
      accordions.forEach(acc => {
        const text = acc.textContent.toLowerCase();
        const match = text.includes(query);
        acc.style.display = match ? '' : 'none';
        if (match) groupHasMatch = true;
      });
      if (groupHasMatch) {
        g.classList.add('active');
        anyMatch = true;
      }
    });
    if (!anyMatch) {
      groups[0]?.classList.add('active');
      groups[0]?.querySelectorAll('.accordion').forEach(a => { a.style.display = ''; });
    }
  }, 300));

  function debounce(fn, d) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), d); }; }
});
