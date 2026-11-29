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
      // Netlify Forms: post the form, URL-encoded, to the site root
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        form.reset();
        note.textContent = "Thanks! We've received your request and will be in touch within one business day.";
        note.classList.add('success');
      } else {
        note.textContent = 'Something went wrong. Please try again or call us directly.';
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

// ---------- Animations ----------
document.documentElement.classList.add('js');

// Scroll reveal: fade sections up as they come into view
const revealTargets = document.querySelectorAll(
  '.section-head, .service-card, .step, .suburbs, .faq details, .price-card, .why-item, .why-visual, ' +
  '.contact-info, .contact-form, .split-section > *, .stat-card, .cta-band .container, .footer-top'
);
revealTargets.forEach(el => {
  // stagger items that sit side by side in a grid
  const siblings = Array.from(el.parentElement.children);
  const i = siblings.indexOf(el);
  el.style.transitionDelay = `${Math.min(i, 4) * 0.1}s`;
  el.classList.add('reveal');
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('visible');
        io.unobserve(el);
        // once revealed, hand control back to the normal hover effects
        setTimeout(() => {
          el.classList.remove('reveal', 'visible');
          el.style.transitionDelay = '';
        }, 1300);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// Header shadow after scrolling
const headerEl = document.querySelector('header');
const onScroll = () => headerEl && headerEl.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile quick-action bar appears after scrolling past the hero
const mobileBar = document.querySelector('.mobile-bar');
const heroEl = document.querySelector('.hero');
if (mobileBar && heroEl) {
  const toggleBar = () => mobileBar.classList.toggle('show', window.scrollY > heroEl.offsetHeight * 0.6);
  window.addEventListener('scroll', toggleBar, { passive: true });
  toggleBar();
}
