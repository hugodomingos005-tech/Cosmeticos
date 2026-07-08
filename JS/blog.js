/* ================================================
   LUMIÈRE — Blog JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sidebar newsletter ---- */
  const swForm = document.querySelector('.sw-form');
  swForm?.addEventListener('submit', e => {
    e.preventDefault();
    const input = swForm.querySelector('input[type="email"]');
    if (input && input.value.trim()) {
      showToast('Subscrito com sucesso! Os melhores artigos vão chegar ao seu e-mail.', 'fa-check-circle');
      input.value = '';
    }
  });

  /* ---- Pagination ---- */
  document.querySelectorAll('.page-btn').forEach(btn => {
    if (btn.classList.contains('next')) return;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.page-btn:not(.next)').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});
