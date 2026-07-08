/* ================================================
   LUMIÈRE — 404 JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Search redirect ---- */
  const searchForm = document.getElementById('errorSearchForm');
  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchForm.querySelector('input[type="search"]').value.trim();
    if (query) {
      /* Simple keyword redirect */
      const keywords = {
        skincare: 'produtos.html?cat=skincare',
        serum: 'produtos.html?cat=skincare',
        batom: 'produtos.html?cat=makeup',
        makeup: 'produtos.html?cat=makeup',
        perfume: 'produtos.html?cat=fragrance',
        sobre: 'sobre-nos.html',
        contacto: 'contactos.html',
        blog: 'blog.html',
        faq: 'faq.html',
        galeria: 'galeria.html',
      };
      const key = Object.keys(keywords).find(k => query.toLowerCase().includes(k));
      window.location.href = key ? keywords[key] : `produtos.html`;
    }
  });

  /* ---- Countdown redirect (optional UX touch) ---- */
  let count = 30;
  const ticker = document.createElement('p');
  ticker.className = 'redirect-timer';
  ticker.style.cssText = 'font-size:.8rem;color:var(--text-muted);margin-top:16px;';
  document.querySelector('.error-actions')?.after(ticker);

  const timer = setInterval(() => {
    ticker.textContent = `Será redirecionado para a página inicial em ${count} segundos.`;
    if (count-- <= 0) {
      clearInterval(timer);
      window.location.href = 'index.html';
    }
  }, 1000);
});
