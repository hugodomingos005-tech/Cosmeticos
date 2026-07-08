/* ================================================
   LUMIÈRE — Newsletter JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form    = document.getElementById('newsletterForm');
  const submit  = document.getElementById('nlSubmit');
  const success = document.getElementById('nlSuccess');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome      = document.getElementById('nlNome');
    const email     = document.getElementById('nlEmail');
    const consent   = document.getElementById('nlConsentimento');
    let valid = true;

    /* Validate */
    if (!nome.value.trim() || nome.value.trim().length < 2) {
      nome.style.borderColor = 'var(--rose)';
      showToast('Por favor introduza o seu nome.', 'fa-exclamation-circle');
      valid = false;
    } else { nome.style.borderColor = ''; }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.style.borderColor = 'var(--rose)';
      showToast('Por favor introduza um e-mail válido.', 'fa-exclamation-circle');
      valid = false;
    } else { email.style.borderColor = ''; }

    if (!consent.checked) {
      showToast('Por favor aceite os termos para continuar.', 'fa-exclamation-circle');
      valid = false;
    }

    if (!valid) return;

    /* Simulate API call */
    submit.disabled = true;
    submit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>A processar...</span>';

    setTimeout(() => {
      /* Show success */
      document.querySelector('.newsletter-form-section').style.display = 'none';
      if (success) success.style.display = 'block';
      window.scrollTo({ top: success.offsetTop - 80, behavior: 'smooth' });
    }, 1800);
  });
});
