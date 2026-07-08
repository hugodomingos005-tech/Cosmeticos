/* ================================================
   LUMIÈRE — Contactos JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form   = document.getElementById('contactForm');
  const submit = document.getElementById('contactSubmit');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    /* ---- Validate each required field ---- */
    const validate = (id, errId, checkFn) => {
      const field = document.getElementById(id);
      const err   = document.getElementById(errId);
      const ok    = field && checkFn(field.value.trim());
      field?.classList.toggle('error', !ok);
      err?.classList.toggle('show', !ok);
      if (!ok) valid = false;
    };

    validate('nome',     'nomeErr',     v => v.length >= 2);
    validate('email',    'emailErr',    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    validate('assunto',  'assuntoErr',  v => v !== '');
    validate('mensagem', 'mensagemErr', v => v.length >= 10);

    const privacidade = document.getElementById('privacidade');
    if (!privacidade?.checked) {
      valid = false;
      showToast('Por favor aceite a Política de Privacidade para continuar.', 'fa-exclamation-circle');
    }

    if (!valid) return;

    /* ---- Simulate submission ---- */
    submit.disabled = true;
    submit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> A enviar...';

    setTimeout(() => {
      form.reset();
      submit.disabled = false;
      submit.innerHTML = '<span>Mensagem Enviada!</span><i class="fas fa-check"></i>';
      submit.style.background = '#4caf50';
      showToast('Mensagem enviada com sucesso! Responderemos em 24h.', 'fa-check-circle');

      setTimeout(() => {
        submit.innerHTML = '<span>Enviar Mensagem</span><i class="fas fa-paper-plane"></i>';
        submit.style.background = '';
      }, 3500);
    }, 1800);
  });

  /* Clear errors on input */
  form?.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
      const errId = field.id + 'Err';
      document.getElementById(errId)?.classList.remove('show');
    });
  });
});
