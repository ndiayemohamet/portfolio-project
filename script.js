// ==========================================================
// Menu mobile
// ==========================================================
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ==========================================================
// Année dans le footer
// ==========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// ==========================================================
// Validation + envoi du formulaire de contact (PHP)
// ==========================================================
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

function showError(field, message) {
  const el = form.querySelector(`.error-msg[data-for="${field}"]`);
  if (el) el.textContent = message;
}

function clearErrors() {
  form.querySelectorAll('.error-msg').forEach(el => (el.textContent = ''));
}

function validate(data) {
  let valid = true;
  clearErrors();

  if (!data.name || data.name.trim().length < 2) {
    showError('name', 'Merci d\'entrer votre nom (2 caractères minimum).');
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showError('email', 'Merci d\'entrer une adresse email valide.');
    valid = false;
  }

  if (!data.message || data.message.trim().length < 10) {
    showError('message', 'Le message doit contenir au moins 10 caractères.');
    valid = false;
  }

  return valid;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  if (!validate(data)) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Envoi en cours...';

  try {
    const response = await fetch('php/contact.php', {
      method: 'POST',
      body: formData,
    });
    const result = await response.json();

    if (result.success) {
      statusEl.textContent = 'Message envoyé avec succès. Merci !';
      statusEl.classList.add('success');
      form.reset();
    } else {
      statusEl.textContent = result.message || 'Une erreur est survenue.';
      statusEl.classList.add('error');
    }
  } catch (err) {
    statusEl.textContent = 'Impossible d\'envoyer le message. Réessayez plus tard.';
    statusEl.classList.add('error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Envoyer';
  }
});
