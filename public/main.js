// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const navEl = document.querySelector('nav');
if (toggle && navEl) {
  toggle.addEventListener('click', () => {
    const open = navEl.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  navEl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navEl.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Footer year
document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

// Contact form
const form = document.getElementById('contactForm');
if (form) {
  const note = document.getElementById('formNote');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    note.textContent = '';
    note.className = 'form-note';

    const data = Object.fromEntries(new FormData(form).entries());
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const result = await res.json();
      if (result.ok) {
        form.reset();
        note.textContent = "Thanks! We've received your request and will be in touch within one business day.";
        note.classList.add('success');
      } else {
        note.textContent = result.error || 'Something went wrong. Please try again or call us directly.';
        note.classList.add('error');
      }
    } catch (err) {
      clearTimeout(timeoutId);
      note.textContent = err.name === 'AbortError'
        ? "That's taking longer than expected. Please try again, or call/email us directly."
        : 'Something went wrong. Please try again or call us directly.';
      note.classList.add('error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send request';
    }
  });
}
