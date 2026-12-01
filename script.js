// script.js

// ---------- Theme toggle ----------
(function () {
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  if (stored) {
    root.setAttribute('data-theme', stored);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();

// ---------- Mobile nav toggle ----------
(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('open');
  });

  // Close menu on link click
  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ---------- Year in footer ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Back to top ----------
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Contact form validation ----------
(function () {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const successMsg = document.getElementById('formSuccess');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Name
    if (!nameInput.value.trim()) {
      nameError.textContent = 'Name is required.';
      valid = false;
    } else {
      nameError.textContent = '';
    }

    // Email
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Email is required.';
      valid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      valid = false;
    } else {
      emailError.textContent = '';
    }

    // Message
    if (!messageInput.value.trim()) {
      messageError.textContent = 'Message is required.';
      valid = false;
    } else {
      messageError.textContent = '';
    }

    if (valid) {
      successMsg.hidden = false;
      form.reset();
      setTimeout(() => {
        successMsg.hidden = true;
      }, 5000);
    }
  });

  // Real‑time validation feedback
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) nameError.textContent = '';
  });
  emailInput.addEventListener('input', () => {
    if (emailInput.value.trim() && validateEmail(emailInput.value.trim())) {
      emailError.textContent = '';
    }
  });
  messageInput.addEventListener('input', () => {
    if (messageInput.value.trim()) messageError.textContent = '';
  });
})();