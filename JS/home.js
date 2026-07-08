/* ================================================
   LUMIÈRE — Homepage JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Hero Slider ---- */
  const slides   = document.querySelectorAll('.hero-slide');
  const dots     = document.querySelectorAll('.hero-dot');
  const prevBtn  = document.querySelector('.hero-arrow.prev');
  const nextBtn  = document.querySelector('.hero-arrow.next');
  let current    = 0;
  let autoTimer;

  const goTo = (index) => {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  };

  const startAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5500);
  };

  prevBtn?.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); startAuto(); }));

  /* Swipe support */
  let touchStartX = 0;
  const heroEl = document.querySelector('.hero');
  heroEl?.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  heroEl?.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
  });

  if (slides.length) startAuto();

  /* ---- Newsletter banner form ---- */
  const bannerForm = document.getElementById('homeBannerForm');
  bannerForm?.addEventListener('submit', e => {
    e.preventDefault();
    const input = bannerForm.querySelector('input[type="email"]');
    if (input && input.value.trim()) {
      showToast('Obrigado! Receberá o seu desconto de 15% por e-mail. 🎁', 'fa-gift');
      input.value = '';
    }
  });

  /* ---- Product wishlist toggle ---- */
  document.querySelectorAll('.product-actions button[title="Favorito"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      if (icon.classList.contains('far')) {
        icon.classList.replace('far', 'fas');
        icon.style.color = '#c97b72';
        showToast('Adicionado aos favoritos!', 'fa-heart');
      } else {
        icon.classList.replace('fas', 'far');
        icon.style.color = '';
        showToast('Removido dos favoritos.', 'fa-heart-broken');
      }
    });
  });
});
