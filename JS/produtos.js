/* ================================================
   LUMIÈRE — Produtos JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const grid     = document.getElementById('productsGrid');
  const noRes    = document.getElementById('noResults');
  const tabs     = document.querySelectorAll('.filter-tab');
  const sortSel  = document.getElementById('sortSelect');
  let   active   = 'all';

  /* ---- Filter ---- */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      active = tab.dataset.filter;
      applyFilter();
    });
  });

  function applyFilter() {
    const items   = Array.from(grid.querySelectorAll('.product-item'));
    const visible = items.filter(item => {
      const match = active === 'all' || item.dataset.category === active;
      item.classList.toggle('hidden', !match);
      return match;
    });

    if (noRes) noRes.style.display = visible.length === 0 ? 'block' : 'none';

    /* Re-sort visible after filter */
    sortItems(visible);
  }

  /* ---- Sort ---- */
  sortSel?.addEventListener('change', () => {
    const visibles = Array.from(grid.querySelectorAll('.product-item:not(.hidden)'));
    sortItems(visibles);
  });

  function sortItems(items) {
    const val = sortSel?.value || 'default';
    const sorted = [...items].sort((a, b) => {
      if (val === 'price-asc')  return +a.dataset.price - +b.dataset.price;
      if (val === 'price-desc') return +b.dataset.price - +a.dataset.price;
      if (val === 'name')       return a.dataset.name.localeCompare(b.dataset.name, 'pt');
      return 0;
    });
    sorted.forEach(el => grid.appendChild(el));
  }

  /* ---- Wishlist toggle ---- */
  document.querySelectorAll('.pi-wish').forEach(btn => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      const isActive = icon.classList.contains('fas');
      icon.classList.toggle('far', isActive);
      icon.classList.toggle('fas', !isActive);
      icon.style.color = isActive ? '' : '#c97b72';
      showToast(isActive ? 'Removido dos favoritos.' : 'Adicionado aos favoritos!', isActive ? 'fa-heart-broken' : 'fa-heart');
    });
  });
});

/* ---- Add to cart (global) ---- */
function addToCart(btn, name) {
  btn.innerHTML = '<i class="fas fa-check"></i> Adicionado!';
  btn.style.background = 'var(--primary)';
  showToast(`"${name}" adicionado ao carrinho!`, 'fa-shopping-bag');
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-shopping-bag"></i> Adicionar ao Carrinho';
    btn.style.background = '';
  }, 2000);
}
