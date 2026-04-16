'use strict';

// Sticky header
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navList   = document.getElementById('navList');
navToggle.addEventListener('click', () => {
  navList.classList.toggle('open');
});
navList.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => navList.classList.remove('open'));
});

// Contact form
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    [form.name, form.email, form.message].forEach(el => {
      if (!el.value.trim()) el.style.borderColor = '#ef4444';
    });
    return;
  }

  [form.name, form.email, form.message].forEach(el => el.style.borderColor = '');
  form.reset();
  formSuccess.classList.add('show');
  setTimeout(() => formSuccess.classList.remove('show'), 5000);
});
form.querySelectorAll('input, textarea').forEach(el => {
  el.addEventListener('input', () => { el.style.borderColor = ''; });
});

// Scroll-reveal animation
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.product-card, .why__point, .why__card, .contact__info-card, .stat'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Inject reveal CSS
const style = document.createElement('style');
style.textContent = `
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity .55s ease, transform .55s ease; }
  .revealed { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
